/**
 * Repositório do A&F: regras de negócio por cima da persistência.
 *
 * Toda a escrita passa por aqui, para que:
 *   - a numeração seja atribuída apenas na emissão e nunca reutilizada;
 *   - cada operação relevante fique registada na auditoria;
 *   - a cadeia de integridade dos documentos seja mantida.
 */
import { APP } from '../app-config.js';
import {
  TAXAS_PREDEFINIDAS,
  taxaPadraoPorRegime,
  calcularTotais,
  calcularRetencao,
} from '../core/taxes.js';
import {
  anoDe,
  contadorDepoisDeEmitir,
  formatarNumeroDocumento,
  proximaSequencia,
  normalizarCodigoSerie,
} from '../core/numbering.js';
import { HASH_VERSAO, calcularHashDocumento, verificarCadeia } from '../core/integrity.js';
import { adicionarDias, agoraIso, hojeIso, novoId } from '../core/format.js';
import { formatarKz } from '../core/money.js';
import {
  TIPOS_DOCUMENTO,
  ehTipoLigado,
  metaTipo,
  primeiroErro,
  validarCliente,
  validarDocumento,
  validarEmpresa,
  validarProduto,
} from '../core/validation.js';
import { CHAVE_ACTUAL, CHAVE_ANTERIOR } from './persistencia.js';

export const ESTADO = {
  RASCUNHO: 'rascunho',
  EMITIDA: 'emitida',
  ANULADA: 'anulada',
};

export const ESQUEMA = APP.esquemaDados;

export function configuracaoInicial() {
  return {
    esquema: ESQUEMA,
    onboardingConcluido: false,
    empresa: {
      nome: '',
      nif: '',
      endereco: '',
      municipio: '',
      provincia: 'Luanda',
      telefone: '',
      email: '',
      website: '',
      actividade: '',
      regimeIva: 'geral',
    },
    faturacao: {
      seriePredefinidaId: 'serie-ft',
      taxas: TAXAS_PREDEFINIDAS.map((t) => ({ ...t })),
      taxaPredefinidaBp: 1400,
      retencaoBp: 0,
      diasVencimento: 30,
      condicoesPagamento: 'Transferência bancária',
      localPrestacao: '',
      observacoesPredefinidas: '',
    },
    series: [
      { id: 'serie-ft', tipo: 'factura', codigo: 'FT', rotulo: 'Factura', largura: 4, ativa: true },
      { id: 'serie-nc', tipo: 'nota-credito', codigo: 'NC', rotulo: 'Nota de crédito', largura: 4, ativa: true },
      { id: 'serie-rc', tipo: 'recibo', codigo: 'RC', rotulo: 'Recibo', largura: 4, ativa: true },
      { id: 'serie-or', tipo: 'orcamento', codigo: 'OR', rotulo: 'Orçamento', largura: 4, ativa: true },
    ],
    software: {
      nome: APP.nome,
      versao: APP.versao,
      modo: APP.modo,
      validacaoAgt: null,
    },
    seguranca: {
      ultimaCopiaEm: null,
      ultimaVerificacaoEm: null,
    },
    demonstracao: false,
  };
}

function novoDados() {
  return {
    esquema: ESQUEMA,
    configuracao: configuracaoInicial(),
    clientes: [],
    produtos: [],
    faturas: [],
    contadores: {},
    auditoria: [],
    meta: {
      criadoEm: agoraIso(),
      revisao: 0,
      ultimoHash: null,
    },
  };
}

function clonar(valor) {
  if (typeof structuredClone === 'function') return structuredClone(valor);
  return JSON.parse(JSON.stringify(valor));
}

function normalizarTexto(valor) {
  return String(valor ?? '').trim();
}

export class Repositorio {
  constructor(persistencia) {
    this.persistencia = persistencia;
    this.dados = novoDados();
    this.ultimoGravado = null;
    this.ouvintes = new Set();
  }

  /* ---------------------------------------------------------------- ciclo de vida */

  async iniciar() {
    const guardado = await this.persistencia.ler(CHAVE_ACTUAL);
    if (guardado && typeof guardado === 'object') {
      this.dados = this.migrar(guardado);
      this.ultimoGravado = clonar(guardado);
    } else {
      this.dados = novoDados();
      await this.persistir({ silencioso: true });
    }
    return this;
  }

  migrar(guardado) {
    const base = novoDados();
    const dados = { ...base, ...guardado };
    dados.configuracao = {
      ...base.configuracao,
      ...(guardado.configuracao || {}),
      empresa: { ...base.configuracao.empresa, ...(guardado.configuracao?.empresa || {}) },
      faturacao: { ...base.configuracao.faturacao, ...(guardado.configuracao?.faturacao || {}) },
      software: { ...base.configuracao.software, ...(guardado.configuracao?.software || {}), versao: APP.versao, modo: APP.modo },
    };
    dados.meta = { ...base.meta, ...(guardado.meta || {}) };
    dados.contadores = guardado.contadores || {};
    dados.configuracao.series = (dados.configuracao.series || base.configuracao.series).map((serie) => ({
      ...serie,
      tipo: serie.tipo || 'factura',
      ativa: serie.ativa !== false,
    }));
    if (!dados.configuracao.series.some((serie) => serie.tipo === 'nota-credito')) {
      dados.configuracao.series.push({ id: 'serie-nc', tipo: 'nota-credito', codigo: 'NC', rotulo: 'Nota de crédito', largura: 4, ativa: true });
    }
    if (!dados.configuracao.series.some((serie) => serie.tipo === 'recibo')) {
      dados.configuracao.series.push({ id: 'serie-rc', tipo: 'recibo', codigo: 'RC', rotulo: 'Recibo', largura: 4, ativa: true });
    }
    if (!dados.configuracao.series.some((serie) => serie.tipo === 'orcamento')) {
      dados.configuracao.series.push({ id: 'serie-or', tipo: 'orcamento', codigo: 'OR', rotulo: 'Orçamento', largura: 4, ativa: true });
    }
    // v4: retenção na fonte (configuração e documentos antigos ficam a 0).
    if (dados.configuracao.faturacao) {
      dados.configuracao.faturacao.retencaoBp = Math.max(0, Math.round(Number(dados.configuracao.faturacao.retencaoBp) || 0));
    }
    for (const chave of ['clientes', 'produtos', 'faturas', 'auditoria']) {
      dados[chave] = Array.isArray(guardado[chave]) ? guardado[chave] : [];
    }
    for (const documento of dados.faturas) {
      if (!Number.isFinite(Number(documento.retencaoBp))) documento.retencaoBp = 0;
      if (!Number.isFinite(Number(documento.retencao))) documento.retencao = 0;
    }
    dados.esquema = ESQUEMA;
    return dados;
  }

  subscrever(ouvinte) {
    this.ouvintes.add(ouvinte);
    return () => this.ouvintes.delete(ouvinte);
  }

  notificar(evento = {}) {
    for (const ouvinte of this.ouvintes) {
      try {
        ouvinte(evento);
      } catch (erro) {
        console.error('[A&F] ouvinte do repositório falhou', erro);
      }
    }
  }

  async persistir({ silencioso = false, evento = null } = {}) {
    this.dados.meta.revisao = (this.dados.meta.revisao || 0) + 1;
    this.dados.meta.actualizadoEm = agoraIso();
    if (this.ultimoGravado) {
      await this.persistencia.gravar(CHAVE_ANTERIOR, this.ultimoGravado);
    }
    const instantaneo = clonar(this.dados);
    await this.persistencia.gravar(CHAVE_ACTUAL, instantaneo);
    this.ultimoGravado = instantaneo;
    if (!silencioso) this.notificar(evento || {});
  }

  /* ------------------------------------------------------------------- auditoria */

  registar(tipo, entidade, entidadeId, resumo, extra = {}) {
    this.dados.auditoria.unshift({
      id: novoId(),
      em: agoraIso(),
      tipo,
      entidade,
      entidadeId,
      resumo,
      ...extra,
    });
    if (this.dados.auditoria.length > 2000) this.dados.auditoria.length = 2000;
  }

  /* ---------------------------------------------------------------- configuração */

  get configuracao() {
    return this.dados.configuracao;
  }

  get empresa() {
    return this.dados.configuracao.empresa;
  }

  get modo() {
    return this.dados.configuracao.software?.modo || APP.modo;
  }

  async guardarEmpresa(dadosEmpresa, { concluirOnboarding = false, regimeAnterior = null } = {}) {
    const empresa = {
      ...this.empresa,
      ...dadosEmpresa,
      nome: normalizarTexto(dadosEmpresa.nome),
      nif: normalizarTexto(dadosEmpresa.nif).replace(/[\s.-]/g, ''),
      endereco: normalizarTexto(dadosEmpresa.endereco),
      municipio: normalizarTexto(dadosEmpresa.municipio),
      email: normalizarTexto(dadosEmpresa.email),
      telefone: normalizarTexto(dadosEmpresa.telefone),
    };
    const problemas = validarEmpresa(empresa);
    const erro = primeiroErro(problemas);
    if (erro) return { ok: false, problemas };

    const regimeMudou = dadosEmpresa.regimeIva && dadosEmpresa.regimeIva !== regimeAnterior;
    if (regimeMudou) {
      this.dados.configuracao.faturacao.taxaPredefinidaBp = taxaPadraoPorRegime(dadosEmpresa.regimeIva);
    }

    this.dados.configuracao.empresa = empresa;
    if (concluirOnboarding) this.dados.configuracao.onboardingConcluido = true;
    if (!this.dados.configuracao.faturacao.localPrestacao && empresa.municipio) {
      this.dados.configuracao.faturacao.localPrestacao = `${empresa.municipio}${empresa.provincia ? ` — ${empresa.provincia}` : ''}`;
    }
    this.registar('empresa.actualizar', 'empresa', 'empresa', `Dados da empresa actualizados (${empresa.nome}).`);
    await this.persistir({ evento: { tipo: 'configuracao' } });
    return { ok: true, problemas, empresa };
  }

  async guardarFaturacao(parcial) {
    this.dados.configuracao.faturacao = { ...this.dados.configuracao.faturacao, ...parcial };
    this.registar('configuracao.actualizar', 'configuracao', 'faturacao', 'Definições de facturação actualizadas.');
    await this.persistir({ evento: { tipo: 'configuracao' } });
    return this.dados.configuracao.faturacao;
  }

  async guardarSerie(serie) {
    const tiposValidos = TIPOS_DOCUMENTO.map((t) => t.id);
    const tipo = tiposValidos.includes(serie.tipo) ? serie.tipo : 'factura';
    const codigo = normalizarCodigoSerie(serie.codigo) || metaTipo(tipo).codigoPredefinido;
    const existente = this.dados.configuracao.series.find((s) => s.id === serie.id);
    if (existente) {
      const conflito = this.dados.configuracao.series.some(
        (s) => s.id !== serie.id && s.codigo === codigo,
      );
      if (conflito) return { ok: false, mensagem: 'Já existe uma série com esse código.' };
      if (serie.tipo && serie.tipo !== existente.tipo) {
        return { ok: false, mensagem: 'O tipo de documento de uma série existente não pode ser alterado.' };
      }
      // O código de uma série com documentos emitidos não pode mudar (altera os números já impressos).
      const temDocumentos = this.dados.faturas.some((f) => f.serieId === serie.id && f.estado !== ESTADO.RASCUNHO);
      if (temDocumentos && existente.codigo !== codigo) {
        return { ok: false, mensagem: 'Esta série já tem documentos emitidos: o código não pode ser alterado. Crie uma nova série.' };
      }
      Object.assign(existente, {
        codigo,
        rotulo: normalizarTexto(serie.rotulo) || 'Factura',
        largura: Math.min(8, Math.max(3, Number(serie.largura) || 4)),
        ativa: serie.ativa !== false,
      });
      this.registar('serie.actualizar', 'serie', serie.id, `Série ${codigo} actualizada.`);
      await this.persistir({ evento: { tipo: 'configuracao' } });
      return { ok: true, serie: existente };
    }
    if (this.dados.configuracao.series.some((s) => s.codigo === codigo)) {
      return { ok: false, mensagem: 'Já existe uma série com esse código. Escolha outro (ex.: NC2).' };
    }
    const novaSerie = {
      id: serie.id || novoId(),
      tipo,
      codigo,
      rotulo: normalizarTexto(serie.rotulo) || 'Factura',
      largura: Math.min(8, Math.max(3, Number(serie.largura) || 4)),
      ativa: true,
    };
    this.dados.configuracao.series.push(novaSerie);
    this.registar('serie.criar', 'serie', novaSerie.id, `Série ${codigo} criada.`);
    await this.persistir({ evento: { tipo: 'configuracao' } });
    return { ok: true, serie: novaSerie };
  }

  serie(serieId) {
    return this.dados.configuracao.series.find((s) => s.id === serieId)
      || this.dados.configuracao.series.find((s) => s.ativa)
      || this.dados.configuracao.series[0];
  }

  /** Série adequada ao tipo de documento (uma factura nunca usa a série de NC). */
  serieParaTipo(serieId, tipo = 'factura') {
    const candidata = serieId ? this.dados.configuracao.series.find((s) => s.id === serieId) : null;
    if (candidata && candidata.tipo === tipo) return candidata;
    return this.dados.configuracao.series.find((s) => s.ativa && s.tipo === tipo)
      || this.dados.configuracao.series.find((s) => s.tipo === tipo)
      || this.serie(serieId);
  }

  seriesDoTipo(tipo) {
    return this.dados.configuracao.series.filter((serie) => serie.tipo === tipo && serie.ativa !== false);
  }

  /** Pré-visualização do próximo número de uma série numa data. */
  preverNumero(serieId, dataIso = hojeIso()) {
    const serie = this.serie(serieId);
    const ano = anoDe(dataIso);
    const contador = this.dados.contadores[serie.id];
    const sequencia = proximaSequencia(contador, ano);
    return {
      serie,
      ano,
      sequencia,
      numero: formatarNumeroDocumento({ codigo: serie.codigo, ano, sequencia, largura: serie.largura }),
    };
  }

  /* ----------------------------------------------------------------- demonstração */

  get emDemonstracao() {
    return this.dados.configuracao.demonstracao === true;
  }

  /**
   * Apaga tudo. A empresa pode ser mantida, para quem só quer recomeçar a
   * parte operacional sem repetir a configuração inicial.
   */
  async reiniciar({ manterEmpresa = false } = {}) {
    const manter = manterEmpresa && this.configuracao.onboardingConcluido;
    const empresa = manter ? clonar(this.empresa) : null;
    const faturacao = manter ? clonar(this.configuracao.faturacao) : null;
    this.dados = novoDados();
    if (manter) {
      this.dados.configuracao.empresa = empresa;
      this.dados.configuracao.faturacao = faturacao;
      this.dados.configuracao.onboardingConcluido = true;
    }
    this.registar(
      'dados.reiniciar',
      'sistema',
      'estado',
      manterEmpresa ? 'Documentos e cadastros apagados; empresa mantida.' : 'Todos os dados foram apagados.',
    );
    await this.persistir({ evento: { tipo: 'configuracao' } });
    return { ok: true };
  }

  /**
   * Estado de exemplo, para experimentar a aplicação sem dados reais:
   * empresa fictícia, clientes, artigos, facturas (uma anulada, uma em
   * rascunho) e uma nota de crédito parcial.
   */
  async carregarDemonstracao() {
    // Guardar o estado real antes de tudo: as operações seguintes escrevem
    // várias vezes no slot "anterior" e apagariam esta rede de segurança.
    const antesDaDemonstracao = this.ultimoGravado ? clonar(this.ultimoGravado) : null;
    await this.reiniciar();
    const hoje = hojeIso();
    const [ano, mes] = hoje.split('-').map(Number);
    const data = (mesesAtras, dia) => {
      let m = mes - mesesAtras;
      let a = ano;
      while (m < 1) {
        m += 12;
        a -= 1;
      }
      return `${a}-${String(m).padStart(2, '0')}-${String(Math.min(dia, 28)).padStart(2, '0')}`;
    };
    const local = 'Luanda — Angola';

    await this.guardarEmpresa({
      nome: 'Kianda Serviços, Lda. (exemplo)',
      nif: '5417123456',
      endereco: 'Rua da Missão, n.º 12, 3.º andar',
      municipio: 'Luanda',
      provincia: 'Luanda',
      telefone: '+244 923 111 222',
      email: 'geral@kianda.ao',
      website: 'kianda.ao',
      actividade: 'Consultoria e formação',
      regimeIva: 'geral',
    }, { concluirOnboarding: true });
    await this.guardarFaturacao({
      localPrestacao: local,
      condicoesPagamento: 'Transferência bancária',
      diasVencimento: 30,
    });

    const clientes = [
      { nome: 'Kianda Logística, Lda.', nif: '5417000123', endereco: 'Rua Rainha Ginga, n.º 45', municipio: 'Luanda', telefone: '+244 923 000 111', email: 'financeiro@kianda-log.ao' },
      { nome: 'Benguela Fresh, Lda.', nif: '5417000999', endereco: 'Av. Marginal, n.º 8', municipio: 'Lobito', telefone: '+244 923 000 222', email: 'contas@benguelafresh.ao' },
      { nome: 'Ngola Tech, Lda.', nif: '5417000777', endereco: 'Talatona, Via S8', municipio: 'Belas', telefone: '+244 923 000 333', email: 'geral@ngolatech.ao' },
      { nome: 'Maria Domingos', nif: '004123456LA041', endereco: 'Bairro Morro Bento, casa 14', municipio: 'Luanda' },
    ];
    const clientesGravados = [];
    for (const cliente of clientes) {
      const resultado = await this.guardarCliente(cliente);
      if (resultado.ok) clientesGravados.push(resultado.cliente);
    }

    const artigos = [
      { descricao: 'Consultoria mensal de gestão', referencia: 'CONS-MES', unidade: 'mês', precoUnitario: 25000000, taxaBp: 1400 },
      { descricao: 'Formação em Excel avançado (por formando)', referencia: 'FORM-EXCEL', unidade: 'un', precoUnitario: 4500000, taxaBp: 1400 },
      { descricao: 'Deslocação em Luanda', referencia: 'DESL-LDA', unidade: 'un', precoUnitario: 1250000, taxaBp: 1400 },
      { descricao: 'Aluguer de equipamento industrial', referencia: 'ALUQ-IND', unidade: 'mês', precoUnitario: 90000000, taxaBp: 500 },
      { descricao: 'Manutenção de website (isenção art. 12.º)', referencia: 'WEB-MAN', unidade: 'mês', precoUnitario: 18000000, taxaBp: 0 },
    ];
    for (const artigo of artigos) await this.guardarProduto(artigo);

    const linha = (artigo, quantidade) => ({
      descricao: artigo.descricao,
      quantidade,
      precoUnitario: artigo.precoUnitario,
      descontoBp: 0,
      taxaBp: artigo.taxaBp,
    });

    // Duas facturas emitidas no mês anterior, três no mês corrente.
    const emitir = async ({ cliente, linhas, dataEmissao, anular = null, retencaoBp = 0 }) => {
      const rascunho = await this.guardarRascunho({
        clienteId: cliente.id,
        cliente: { nome: cliente.nome, nif: cliente.nif, endereco: cliente.endereco },
        linhas,
        dataEmissao,
        retencaoBp,
        dataVencimento: adicionarDias(dataEmissao, 30),
        localPrestacao: local,
        formaPagamento: 'Transferência bancária',
      });
      const resultado = await this.emitirFatura(rascunho.fatura.id, { dataEmissao });
      if (resultado.ok && anular) {
        await this.anularFatura(resultado.fatura.id, anular);
      }
      return resultado;
    };

    await emitir({
      cliente: clientesGravados[1],
      linhas: [linha(artigos[0], 1000), linha(artigos[2], 2000)],
      dataEmissao: data(1, 18),
    });
    await emitir({
      cliente: clientesGravados[3],
      linhas: [linha(artigos[4], 1000)],
      dataEmissao: data(1, 26),
    });
    const principal = await emitir({
      cliente: clientesGravados[0],
      linhas: [linha(artigos[0], 1000), linha(artigos[2], 4000), linha(artigos[1], 3000)],
      dataEmissao: data(0, 5),
    });
    await emitir({
      cliente: clientesGravados[2],
      linhas: [linha(artigos[1], 2000)],
      dataEmissao: data(0, 9),
      anular: 'Formação cancelada pelo cliente antes do início',
    });
    // Serviços sujeitos a retenção na fonte: mostra o líquido a receber.
    await emitir({
      cliente: clientesGravados[2],
      linhas: [linha(artigos[0], 1000)],
      dataEmissao: data(0, 20),
      retencaoBp: 650,
    });
    await this.guardarRascunho({
      clienteId: clientesGravados[3].id,
      cliente: { nome: clientesGravados[3].nome, nif: clientesGravados[3].nif, endereco: clientesGravados[3].endereco },
      linhas: [linha(artigos[3], 1000)],
      dataEmissao: hoje,
      localPrestacao: local,
    });

    // Um orçamento à espera de resposta, para experimentar a conversão.
    const orcamento = await this.guardarRascunho({
      tipo: 'orcamento',
      clienteId: clientesGravados[1].id,
      cliente: { nome: clientesGravados[1].nome, nif: clientesGravados[1].nif, endereco: clientesGravados[1].endereco },
      linhas: [linha(artigos[3], 1000), linha(artigos[2], 3000)],
      dataEmissao: data(0, 6),
      dataVencimento: adicionarDias(hoje, 21),
      localPrestacao: local,
      observacoes: 'Proposta válida até à data indicada. Preços sujeitos a confirmação de stock.',
    });
    if (orcamento.ok) {
      await this.emitirFatura(orcamento.fatura.id, { dataEmissao: data(0, 6) });
    }

    // Um pagamento total e um parcial, para ver os estados de cobrança.
    const segunda = this.faturas.find((f) => f.numero === 'FT/2026/0002');
    if (segunda) {
      await this.criarRecibo({
        facturaOrigemId: segunda.id,
        valor: segunda.totais.total,
        dataPagamento: data(1, 27),
        formaPagamento: 'Transferência bancária',
        referencia: 'TRF-2026-0451',
        observacoes: 'Pagamento integral por transferência.',
      });
    }
    if (principal.ok) {
      await this.criarRecibo({
        facturaOrigemId: principal.fatura.id,
        valor: Math.round(principal.fatura.totais.total / 2),
        dataPagamento: data(0, 15),
        formaPagamento: 'Multicaixa',
        referencia: 'MC-88213',
        observacoes: 'Adiantamento de 50% acordado com o cliente.',
      });
    }

    if (principal.ok) {
      await this.criarNotaCredito({
        facturaOrigemId: principal.fatura.id,
        linhas: [{
          descricao: 'Deslocação cancelada pelo cliente',
          quantidade: 1000,
          precoUnitario: artigos[2].precoUnitario,
          descontoBp: 0,
          taxaBp: artigos[2].taxaBp,
        }],
        motivo: 'Uma deslocação prevista não se realizou',
        dataEmissao: data(0, 12),
      });
    }

    this.dados.configuracao.demonstracao = true;
    this.registar('demonstracao.carregar', 'sistema', 'estado', 'Dados de demonstração carregados (empresa fictícia).');
    await this.persistir({ evento: { tipo: 'configuracao' } });
    if (antesDaDemonstracao) {
      await this.persistencia.gravar(CHAVE_ANTERIOR, antesDaDemonstracao);
    }
    return { ok: true };
  }

  /**
   * Converte um orçamento emitido num rascunho de factura, com as mesmas
   * linhas e cliente. O orçamento fica marcado com a factura gerada.
   */
  async converterOrcamentoEmFactura(id) {
    const origem = this.faturaPorId(id);
    if (!origem || origem.tipo !== 'orcamento') {
      return { ok: false, problemas: [{ nivel: 'erro', mensagem: 'Orçamento não encontrado.' }] };
    }
    if (origem.estado !== ESTADO.EMITIDA) {
      return { ok: false, problemas: [{ nivel: 'erro', mensagem: 'Só orçamentos emitidos podem ser convertidos.' }] };
    }
    if (origem.conversao?.facturaId) {
      const referencia = origem.conversao.numero || 'um rascunho de factura';
      return { ok: false, problemas: [{ nivel: 'erro', mensagem: `Este orçamento já deu origem a ${referencia}.` }] };
    }
    const hoje = hojeIso();
    const rascunho = await this.guardarRascunho({
      tipo: 'factura',
      clienteId: origem.clienteId,
      cliente: origem.cliente,
      linhas: origem.linhas,
      dataEmissao: hoje,
      dataVencimento: adicionarDias(hoje, Number(this.dados.configuracao.faturacao.diasVencimento) || 0),
      localPrestacao: origem.localPrestacao,
      formaPagamento: origem.formaPagamento,
      observacoes: origem.observacoes,
    });
    if (!rascunho.ok) return rascunho;

    const indice = this.dados.faturas.findIndex((f) => f.id === origem.id);
    this.dados.faturas[indice] = {
      ...this.dados.faturas[indice],
      conversao: { facturaId: rascunho.fatura.id, em: agoraIso() },
    };
    this.registar('orcamento.converter', 'documento', origem.id, `Orçamento ${origem.numero} convertido em rascunho de factura.`);
    await this.persistir({ evento: { tipo: 'factura', id: rascunho.fatura.id } });
    return { ok: true, fatura: rascunho.fatura, orcamento: this.faturaPorId(origem.id) };
  }

  /** Recibos emitidos (não anulados) de uma factura. */
  recibosDaFatura(faturaId) {
    return this.dados.faturas.filter(
      (f) => f.tipo === 'recibo'
        && f.estado === ESTADO.EMITIDA
        && f.documentoRelacionadoId === faturaId,
    );
  }

  totalRecebido(faturaId) {
    return this.recibosDaFatura(faturaId).reduce((soma, recibo) => soma + (recibo.totais?.total || 0), 0);
  }

  /** Valor retido na fonte de uma factura. */
  totalRetido(faturaId) {
    const fatura = this.faturaPorId(faturaId);
    if (!fatura) return 0;
    return Math.max(0, Math.round(Number(fatura.retencao) || 0));
  }

  /** Quanto falta receber de uma factura (total − retenção − créditos − recibos). */
  saldoAReceber(faturaId) {
    const fatura = this.faturaPorId(faturaId);
    if (!fatura) return 0;
    return Math.max(0, (fatura.totais?.total || 0)
      - this.totalRetido(faturaId)
      - this.totalCreditado(faturaId)
      - this.totalRecebido(faturaId));
  }

  /**
   * Situação de pagamento de uma factura.
   * `vencida` compara a data de hoje com o vencimento (ou emissão, sem prazo).
   */
  estadoPagamento(fatura, hoje = hojeIso()) {
    if (!fatura || fatura.tipo !== 'factura') return { estado: 'nao-aplicavel', devido: 0, recebido: 0, creditado: 0 };
    const total = fatura.totais?.total || 0;
    const retido = Math.max(0, Math.round(Number(fatura.retencao) || 0));
    const creditado = this.totalCreditado(fatura.id);
    const recebido = this.totalRecebido(fatura.id);
    const devido = Math.max(0, total - retido - creditado - recebido);
    const base = { devido, recebido, creditado, total, retido };
    if (fatura.estado === ESTADO.RASCUNHO) return { ...base, estado: 'rascunho' };
    if (fatura.estado === ESTADO.ANULADA) return { ...base, estado: 'anulada', devido: 0 };
    const liquidado = total - retido - creditado;
    if (devido === 0 && liquidado > 0) return { ...base, estado: 'paga', devido: 0 };
    if (liquidado === 0) return { ...base, estado: 'anulada', devido: 0 };
    const limite = fatura.dataVencimento || fatura.dataEmissao;
    const vencida = Boolean(limite) && hoje > limite;
    if (recebido > 0) return { ...base, estado: vencida ? 'parcial-vencida' : 'parcial' };
    return { ...base, estado: vencida ? 'vencida' : 'pendente' };
  }

  /** Facturas emitidas com valor por receber (para o painel e listas). */
  faturasPorReceber(hoje = hojeIso()) {
    return this.faturas
      .filter((f) => f.tipo === 'factura' && f.estado === ESTADO.EMITIDA)
      .map((fatura) => ({ fatura, ...this.estadoPagamento(fatura, hoje) }))
      .filter((linha) => linha.devido > 0);
  }

  /** Conta corrente por cliente: facturado, creditado, recebido e em dívida. */
  contasCorrentes(hoje = hojeIso()) {
    const mapa = new Map();
    const entrada = (chave, nome) => {
      const actual = mapa.get(chave) || {
        id: chave, nome, facturado: 0, creditado: 0, recebido: 0, emDivida: 0, vencido: 0, documentos: 0,
      };
      mapa.set(chave, actual);
      return actual;
    };

    for (const documento of this.dados.faturas) {
      if (documento.estado !== ESTADO.EMITIDA) continue;
      const chave = documento.clienteId || documento.cliente?.nif || 'sem-cliente';
      const conta = entrada(chave, documento.cliente?.nome || 'Sem cliente');
      if (documento.tipo === 'factura') {
        conta.facturado += documento.totais?.total || 0;
        conta.documentos += 1;
        const situacao = this.estadoPagamento(documento, hoje);
        conta.emDivida += situacao.devido;
        if (situacao.estado === 'vencida' || situacao.estado === 'parcial-vencida') conta.vencido += situacao.devido;
      } else if (documento.tipo === 'nota-credito') {
        conta.creditado += documento.totais?.total || 0;
      } else if (documento.tipo === 'recibo') {
        conta.recebido += documento.totais?.total || 0;
      }
    }

    return [...mapa.values()]
      .map((conta) => ({ ...conta, liquido: conta.facturado - conta.creditado }))
      .filter((conta) => conta.documentos > 0)
      .sort((a, b) => b.emDivida - a.emDivida || b.facturado - a.faturado);
  }

  /**
   * Emite um recibo de pagamento contra uma factura emitida.
   * O recibo tem uma linha única (sem IVA) e numeração própria.
   */
  async criarRecibo({
    facturaOrigemId,
    valor,
    dataPagamento = null,
    formaPagamento = 'Transferência bancária',
    referencia = '',
    observacoes = '',
    serieId = null,
  }) {
    const origem = this.faturaPorId(facturaOrigemId);
    if (!origem) return { ok: false, problemas: [{ nivel: 'erro', mensagem: 'Factura não encontrada.' }] };
    if (origem.tipo !== 'factura') {
      return { ok: false, problemas: [{ nivel: 'erro', mensagem: 'Só facturas podem ser liquidadas por recibo.' }] };
    }
    if (origem.estado !== ESTADO.EMITIDA) {
      return { ok: false, problemas: [{ nivel: 'erro', mensagem: 'A factura tem de estar emitida e não anulada.' }] };
    }
    if (!this.seriesDoTipo('recibo').length) {
      return { ok: false, problemas: [{ nivel: 'erro', mensagem: 'Crie primeiro uma série de recibos nas definições.' }] };
    }
    const montante = Math.round(Number(valor) || 0);
    const devido = this.saldoAReceber(origem.id);
    if (montante <= 0) {
      return { ok: false, problemas: [{ nivel: 'erro', campo: 'valor', mensagem: 'Indique um valor recebido superior a zero.' }] };
    }
    if (montante > devido) {
      return {
        ok: false,
        problemas: [{
          nivel: 'erro',
          campo: 'valor',
          mensagem: `O valor excede o que está por receber na factura ${origem.numero} (${formatarKz(devido)}).`,
        }],
      };
    }

    const data = dataPagamento || hojeIso();
    const rascunho = await this.guardarRascunho({
      tipo: 'recibo',
      documentoRelacionadoId: origem.id,
      linhas: [{
        descricao: `Recebimento da factura ${origem.numero} (${origem.dataEmissao})`,
        quantidade: 1000,
        precoUnitario: montante,
        descontoBp: 0,
        taxaBp: 0,
      }],
      dataEmissao: data,
      formaPagamento,
      referencia,
      observacoes,
      serieId,
    });
    if (!rascunho.ok) return rascunho;
    const resultado = await this.emitirFatura(rascunho.fatura.id);
    if (!resultado.ok) await this.eliminarRascunho(rascunho.fatura.id);
    return resultado;
  }

  /* --------------------------------------------------------------------- clientes */

  pesquisaClientes(termo = '') {
    const alvo = normalizarTexto(termo).toLowerCase();
    const lista = this.dados.clientes.filter((c) => !c.arquivado);
    if (!alvo) return lista.sort((a, b) => a.nome.localeCompare(b.nome, 'pt'));
    return lista
      .filter((c) => `${c.nome} ${c.nif} ${c.email} ${c.telefone}`.toLowerCase().includes(alvo))
      .sort((a, b) => a.nome.localeCompare(b.nome, 'pt'));
  }

  clientePorId(id) {
    return this.dados.clientes.find((c) => c.id === id) || null;
  }

  async guardarCliente(dadosCliente) {
    const cliente = {
      ...dadosCliente,
      nome: normalizarTexto(dadosCliente.nome),
      nif: normalizarTexto(dadosCliente.nif).replace(/[\s.-]/g, ''),
      endereco: normalizarTexto(dadosCliente.endereco),
      municipio: normalizarTexto(dadosCliente.municipio),
      telefone: normalizarTexto(dadosCliente.telefone),
      email: normalizarTexto(dadosCliente.email),
    };
    const problemas = validarCliente(cliente);
    const erro = primeiroErro(problemas);
    if (erro) return { ok: false, problemas };

    if (cliente.id) {
      const indice = this.dados.clientes.findIndex((c) => c.id === cliente.id);
      if (indice < 0) return { ok: false, problemas: [{ nivel: 'erro', mensagem: 'Cliente não encontrado.' }] };
      const anterior = this.dados.clientes[indice];
      this.dados.clientes[indice] = { ...anterior, ...cliente, actualizadoEm: agoraIso() };
      this.registar('cliente.actualizar', 'cliente', cliente.id, `Cliente «${cliente.nome}» actualizado.`);
      await this.persistir({ evento: { tipo: 'cliente', id: cliente.id } });
      return { ok: true, problemas, cliente: this.dados.clientes[indice] };
    }

    const novo = {
      ...cliente,
      id: novoId(),
      criadoEm: agoraIso(),
      actualizadoEm: agoraIso(),
      arquivado: false,
    };
    this.dados.clientes.push(novo);
    this.registar('cliente.criar', 'cliente', novo.id, `Cliente «${novo.nome}» criado.`);
    await this.persistir({ evento: { tipo: 'cliente', id: novo.id } });
    return { ok: true, problemas, cliente: novo };
  }

  clienteEmUso(id) {
    return this.dados.faturas.some((f) => f.clienteId === id && f.estado !== ESTADO.RASCUNHO);
  }

  async eliminarCliente(id) {
    const indice = this.dados.clientes.findIndex((c) => c.id === id);
    if (indice < 0) return { ok: false, mensagem: 'Cliente não encontrado.' };
    const cliente = this.dados.clientes[indice];
    if (this.clienteEmUso(id)) {
      this.dados.clientes[indice] = { ...cliente, arquivado: true, actualizadoEm: agoraIso() };
      this.registar('cliente.arquivar', 'cliente', id, `Cliente «${cliente.nome}» arquivado (tem facturas emitidas).`);
      await this.persistir({ evento: { tipo: 'cliente', id } });
      return { ok: true, arquivado: true };
    }
    this.dados.clientes.splice(indice, 1);
    this.registar('cliente.eliminar', 'cliente', id, `Cliente «${cliente.nome}» eliminado.`);
    await this.persistir({ evento: { tipo: 'cliente', id } });
    return { ok: true, arquivado: false };
  }

  /* --------------------------------------------------------------------- produtos */

  get produtos() {
    return this.dados.produtos.filter((p) => !p.arquivado);
  }

  pesquisaProdutos(termo = '') {
    const alvo = normalizarTexto(termo).toLowerCase();
    const lista = this.produtos;
    if (!alvo) return [...lista].sort((a, b) => a.descricao.localeCompare(b.descricao, 'pt'));
    return lista
      .filter((p) => `${p.descricao} ${p.referencia || ''}`.toLowerCase().includes(alvo))
      .sort((a, b) => a.descricao.localeCompare(b.descricao, 'pt'));
  }

  produtoPorId(id) {
    return this.dados.produtos.find((p) => p.id === id) || null;
  }

  async guardarProduto(dadosProduto) {
    const produto = {
      ...dadosProduto,
      descricao: normalizarTexto(dadosProduto.descricao),
      referencia: normalizarTexto(dadosProduto.referencia),
      unidade: normalizarTexto(dadosProduto.unidade) || 'un',
      precoUnitario: Math.round(Number(dadosProduto.precoUnitario) || 0),
      taxaBp: Math.round(Number(dadosProduto.taxaBp) || 0),
    };
    const problemas = validarProduto(produto);
    const erro = primeiroErro(problemas);
    if (erro) return { ok: false, problemas };

    if (produto.id) {
      const indice = this.dados.produtos.findIndex((p) => p.id === produto.id);
      if (indice < 0) return { ok: false, problemas: [{ nivel: 'erro', mensagem: 'Artigo não encontrado.' }] };
      this.dados.produtos[indice] = { ...this.dados.produtos[indice], ...produto, actualizadoEm: agoraIso() };
      this.registar('produto.actualizar', 'produto', produto.id, `Artigo «${produto.descricao}» actualizado.`);
      await this.persistir({ evento: { tipo: 'produto', id: produto.id } });
      return { ok: true, problemas, produto: this.dados.produtos[indice] };
    }
    const novo = { ...produto, id: novoId(), criadoEm: agoraIso(), actualizadoEm: agoraIso(), arquivado: false };
    this.dados.produtos.push(novo);
    this.registar('produto.criar', 'produto', novo.id, `Artigo «${novo.descricao}» criado.`);
    await this.persistir({ evento: { tipo: 'produto', id: novo.id } });
    return { ok: true, problemas, produto: novo };
  }

  async eliminarProduto(id) {
    const indice = this.dados.produtos.findIndex((p) => p.id === id);
    if (indice < 0) return { ok: false, mensagem: 'Artigo não encontrado.' };
    const produto = this.dados.produtos[indice];
    this.dados.produtos.splice(indice, 1);
    this.registar('produto.eliminar', 'produto', id, `Artigo «${produto.descricao}» eliminado.`);
    await this.persistir({ evento: { tipo: 'produto', id } });
    return { ok: true };
  }

  /* ---------------------------------------------------------------------- facturas */

  get faturas() {
    return [...this.dados.faturas].sort((a, b) => {
      const dataA = a.emitidaEm || a.criadaEm || '';
      const dataB = b.emitidaEm || b.criadaEm || '';
      return dataB.localeCompare(dataA);
    });
  }

  faturaPorId(id) {
    return this.dados.faturas.find((f) => f.id === id) || null;
  }

  /** Notas de crédito emitidas (não anuladas) que corrigem uma factura. */
  notasCreditoDaFatura(faturaId) {
    return this.dados.faturas.filter(
      (f) => f.tipo === 'nota-credito'
        && f.estado === ESTADO.EMITIDA
        && f.documentoRelacionadoId === faturaId,
    );
  }

  totalCreditado(faturaId) {
    return this.notasCreditoDaFatura(faturaId).reduce((soma, nota) => soma + (nota.totais?.total || 0), 0);
  }

  /**
   * Quanto ainda pode ser creditado numa factura:
   * total − notas de crédito − recibos já emitidos.
   */
  saldoFatura(faturaId) {
    const fatura = this.faturaPorId(faturaId);
    if (!fatura) return 0;
    return Math.max(0, (fatura.totais?.total || 0)
      - this.totalRetido(faturaId)
      - this.totalCreditado(faturaId)
      - this.totalRecebido(faturaId));
  }

  /**
   * Emite uma nota de crédito contra uma factura emitida.
   * Cria o documento e emite-o de imediato; se a validação falhar, o rascunho
   * é descartado para não deixar lixo na listagem.
   */
  async criarNotaCredito({ facturaOrigemId, linhas = [], motivo = '', dataEmissao = null, observacoes = '', serieId = null }) {
    const origem = this.faturaPorId(facturaOrigemId);
    if (!origem) return { ok: false, problemas: [{ nivel: 'erro', mensagem: 'Factura de origem não encontrada.' }] };
    if (origem.tipo === 'nota-credito') {
      return { ok: false, problemas: [{ nivel: 'erro', mensagem: 'Só facturas podem ser corrigidas por nota de crédito.' }] };
    }
    if (origem.estado !== ESTADO.EMITIDA) {
      return { ok: false, problemas: [{ nivel: 'erro', mensagem: 'A factura tem de estar emitida e não anulada para ser corrigida.' }] };
    }
    if (!this.seriesDoTipo('nota-credito').length) {
      return { ok: false, problemas: [{ nivel: 'erro', mensagem: 'Crie primeiro uma série de notas de crédito nas definições.' }] };
    }
    const rascunho = await this.guardarRascunho({
      tipo: 'nota-credito',
      documentoRelacionadoId: origem.id,
      linhas,
      motivo,
      dataEmissao: dataEmissao || hojeIso(),
      observacoes,
      serieId,
    });
    if (!rascunho.ok) return rascunho;
    const resultado = await this.emitirFatura(rascunho.fatura.id);
    if (!resultado.ok) {
      await this.eliminarRascunho(rascunho.fatura.id);
    }
    return resultado;
  }

  /** Cria (ou actualiza) um rascunho. Rascunhos não consomem numeração. */
  async guardarRascunho(entrada, id = null) {
    const existente = id ? this.faturaPorId(id) : null;
    if (existente && existente.estado !== ESTADO.RASCUNHO) {
      return { ok: false, problemas: [{ nivel: 'erro', mensagem: 'Documentos emitidos não podem ser editados. Emita uma nota de crédito ou anule com motivo.' }] };
    }
    const tipo = entrada.tipo || existente?.tipo || 'factura';
    const serie = this.serieParaTipo(entrada.serieId || existente?.serieId, tipo);

    // Notas de crédito e recibos herdam o cliente da factura que referem.
    let relacionado = null;
    if (ehTipoLigado(tipo)) {
      const origemId = entrada.documentoRelacionadoId || existente?.documentoRelacionadoId
        || entrada.documentoRelacionado?.id || null;
      const origem = origemId ? this.faturaPorId(origemId) : null;
      if (origem) {
        relacionado = {
          id: origem.id,
          tipo: origem.tipo,
          numero: origem.numero,
          dataEmissao: origem.dataEmissao,
          total: origem.totais?.total ?? 0,
        };
      }
    }

    const agora = agoraIso();
    const origem = relacionado ? this.faturaPorId(relacionado.id) : null;
    const cliente = origem ? clonar(origem.cliente || {}) : clonar(entrada.cliente || {});
    const rascunho = {
      id: existente?.id || novoId(),
      tipo,
      estado: ESTADO.RASCUNHO,
      serieId: serie.id,
      serieCodigo: serie.codigo,
      serieRotulo: serie.rotulo,
      numero: null,
      ano: null,
      sequencia: null,
      clienteId: origem ? origem.clienteId || null : entrada.clienteId || entrada.cliente?.id || null,
      cliente,
      documentoRelacionadoId: relacionado?.id || null,
      documentoRelacionado: relacionado,
      motivo: normalizarTexto(entrada.motivo),
      referencia: normalizarTexto(entrada.referencia),
      retencaoBp: tipo === 'factura'
        ? Math.max(0, Math.round(Number(
          entrada.retencaoBp ?? existente?.retencaoBp ?? this.dados.configuracao.faturacao.retencaoBp ?? 0,
        ) || 0))
        : 0,
      linhas: clonar(entrada.linhas || []).map((linha) => ({
        id: linha.id || novoId(),
        descricao: normalizarTexto(linha.descricao),
        quantidade: Math.round(Number(linha.quantidade) || 0),
        precoUnitario: Math.round(Number(linha.precoUnitario) || 0),
        descontoBp: Math.round(Number(linha.descontoBp) || 0),
        taxaBp: Math.round(Number(linha.taxaBp) || 0),
      })),
      dataEmissao: entrada.dataEmissao || existente?.dataEmissao || hojeIso(),
      dataVencimento: tipo === 'factura' || tipo === 'orcamento' ? entrada.dataVencimento || null : null,
      localPrestacao: normalizarTexto(entrada.localPrestacao) || this.dados.configuracao.faturacao.localPrestacao || '',
      formaPagamento: tipo === 'factura'
        ? normalizarTexto(entrada.formaPagamento) || this.dados.configuracao.faturacao.condicoesPagamento || ''
        : normalizarTexto(entrada.formaPagamento),
      observacoes: normalizarTexto(entrada.observacoes),
      moeda: 'AOA',
      criadaEm: existente?.criadaEm || agora,
      actualizadaEm: agora,
      emitidaEm: null,
      emitente: null,
      totais: null,
      hash: null,
      hashAnterior: null,
      cancelamento: null,
      regimeIva: this.empresa.regimeIva,
    };
    rascunho.totais = calcularTotais(rascunho.linhas);
    rascunho.retencao = calcularRetencao(rascunho.totais.base, rascunho.retencaoBp);

    const rotulo = metaTipo(tipo).rotulo.toLowerCase();
    if (existente) {
      const indice = this.dados.faturas.findIndex((f) => f.id === existente.id);
      this.dados.faturas[indice] = rascunho;
      this.registar('documento.rascunho.actualizar', 'documento', rascunho.id, `Rascunho de ${rotulo} actualizado.`);
      await this.persistir({ evento: { tipo: 'factura', id: rascunho.id } });
      return { ok: true, fatura: rascunho };
    }
    this.dados.faturas.push(rascunho);
    this.registar('documento.rascunho.criar', 'documento', rascunho.id, `Rascunho de ${rotulo} criado.`);
    await this.persistir({ evento: { tipo: 'factura', id: rascunho.id } });
    return { ok: true, fatura: rascunho };
  }

  async eliminarRascunho(id) {
    const indice = this.dados.faturas.findIndex((f) => f.id === id);
    if (indice < 0) return { ok: false, mensagem: 'Documento não encontrado.' };
    if (this.dados.faturas[indice].estado !== ESTADO.RASCUNHO) {
      return { ok: false, mensagem: 'Só rascunhos podem ser eliminados. Documentos emitidos anulam-se com registo.' };
    }
    this.dados.faturas.splice(indice, 1);
    this.registar('factura.rascunho.eliminar', 'factura', id, 'Rascunho eliminado.');
    await this.persistir({ evento: { tipo: 'factura', id } });
    return { ok: true };
  }

  /**
   * Emite uma factura: atribui número de forma sequencial, calcula a impressão
   * digital de integridade e regista a operação. Não há forma de "voltar atrás":
   * depois de emitido, o documento só pode ser anulado com motivo.
   */
  async emitirFatura(id, { dataEmissao = null } = {}) {
    const indice = this.dados.faturas.findIndex((f) => f.id === id);
    if (indice < 0) return { ok: false, problemas: [{ nivel: 'erro', mensagem: 'Documento não encontrado.' }] };
    const fatura = this.dados.faturas[indice];
    if (fatura.estado !== ESTADO.RASCUNHO) {
      return { ok: false, problemas: [{ nivel: 'erro', mensagem: 'Este documento já foi emitido.' }] };
    }

    const problemas = validarDocumento(fatura);
    const problemasEmpresa = validarEmpresa(this.empresa);
    const erro = primeiroErro([...problemasEmpresa, ...problemas]);
    if (erro) return { ok: false, problemas: [...problemasEmpresa, ...problemas] };

    const serie = this.serieParaTipo(fatura.serieId, fatura.tipo || 'factura');
    const emissao = dataEmissao || fatura.dataEmissao || hojeIso();
    const ano = anoDe(emissao);
    const contador = this.dados.contadores[serie.id];
    let sequencia = proximaSequencia(contador, ano);
    // Salvaguarda contra duplicação de números (ex.: restauro de cópia antiga).
    while (this.dados.faturas.some(
      (f) => f.serieId === serie.id && f.ano === ano && f.sequencia === sequencia,
    )) {
      sequencia += 1;
    }

    const emitidaEm = agoraIso();
    const numero = formatarNumeroDocumento({ codigo: serie.codigo, ano, sequencia, largura: serie.largura });

    const documento = {
      ...fatura,
      serieId: serie.id,
      serieCodigo: serie.codigo,
      serieRotulo: serie.rotulo,
      numero,
      ano,
      sequencia,
      estado: ESTADO.EMITIDA,
      hashVersao: HASH_VERSAO,
      dataEmissao: emissao,
      emitidaEm,
      actualizadaEm: emitidaEm,
      emitente: {
        nome: this.empresa.nome,
        nif: this.empresa.nif,
        endereco: [this.empresa.endereco, this.empresa.municipio].filter(Boolean).join(', '),
        telefone: this.empresa.telefone,
        email: this.empresa.email,
      },
      regimeIva: this.empresa.regimeIva,
      hashAnterior: this.dados.meta.ultimoHash || null,
      software: {
        nome: APP.nome,
        versao: APP.versao,
        modo: this.modo,
        validacaoAgt: null,
      },
    };
    documento.totais = calcularTotais(documento.linhas);
    documento.retencaoBp = documento.tipo === 'factura' ? Math.max(0, Math.round(Number(documento.retencaoBp) || 0)) : 0;
    documento.retencao = calcularRetencao(documento.totais.base, documento.retencaoBp);

    // Regras específicas das notas de crédito.
    if (documento.tipo === 'nota-credito') {
      const origem = documento.documentoRelacionadoId ? this.faturaPorId(documento.documentoRelacionadoId) : null;
      if (!origem || origem.estado === ESTADO.RASCUNHO) {
        return { ok: false, problemas: [{ nivel: 'erro', campo: 'documentoRelacionado', mensagem: 'A factura de origem tem de estar emitida.' }] };
      }
      if (origem.estado === ESTADO.ANULADA) {
        return { ok: false, problemas: [{ nivel: 'erro', campo: 'documentoRelacionado', mensagem: `A factura ${origem.numero} está anulada: não é necessário emitir nota de crédito.` }] };
      }
      const saldo = this.saldoFatura(origem.id);
      if (documento.totais.total <= 0) {
        return { ok: false, problemas: [{ nivel: 'erro', campo: 'linhas', mensagem: 'O valor do crédito tem de ser superior a zero.' }] };
      }
      if (documento.totais.total > saldo) {
        return {
          ok: false,
          problemas: [{
            nivel: 'erro',
            campo: 'linhas',
            mensagem: `O crédito excede o que resta da factura ${origem.numero} (saldo de ${formatarKz(saldo)}).`,
          }],
        };
      }
      documento.documentoRelacionado = {
        id: origem.id,
        tipo: origem.tipo,
        numero: origem.numero,
        dataEmissao: origem.dataEmissao,
        total: origem.totais?.total ?? 0,
      };
    }

    // Regras específicas dos recibos de pagamento.
    if (documento.tipo === 'recibo') {
      const origem = documento.documentoRelacionadoId ? this.faturaPorId(documento.documentoRelacionadoId) : null;
      if (!origem || origem.tipo !== 'factura' || origem.estado !== ESTADO.EMITIDA) {
        return { ok: false, problemas: [{ nivel: 'erro', campo: 'documentoRelacionado', mensagem: 'A factura a liquidar tem de estar emitida e não anulada.' }] };
      }
      if (!String(documento.formaPagamento || '').trim()) {
        return { ok: false, problemas: [{ nivel: 'erro', campo: 'formaPagamento', mensagem: 'Indique a forma de pagamento recebida.' }] };
      }
      if (documento.totais.total <= 0) {
        return { ok: false, problemas: [{ nivel: 'erro', campo: 'linhas', mensagem: 'O valor recebido tem de ser superior a zero.' }] };
      }
      const devido = this.saldoAReceber(origem.id);
      if (documento.totais.total > devido) {
        return {
          ok: false,
          problemas: [{
            nivel: 'erro',
            campo: 'linhas',
            mensagem: `O valor excede o que está por receber na factura ${origem.numero} (${formatarKz(devido)}).`,
          }],
        };
      }
      documento.documentoRelacionado = {
        id: origem.id,
        tipo: origem.tipo,
        numero: origem.numero,
        dataEmissao: origem.dataEmissao,
        total: origem.totais?.total ?? 0,
      };
    }

    try {
      documento.hash = await calcularHashDocumento(documento);
    } catch (erro) {
      return {
        ok: false,
        problemas: [{
          nivel: 'erro',
          mensagem: 'Não foi possível calcular a impressão digital do documento. A aplicação precisa de HTTPS ou localhost para usar a criptografia do navegador.',
        }],
        erro,
      };
    }

    this.dados.faturas[indice] = documento;
    this.dados.contadores[serie.id] = contadorDepoisDeEmitir(contador, ano, sequencia);
    this.dados.meta.ultimoHash = documento.hash;
    const rotuloTipo = metaTipo(documento.tipo).rotulo;
    this.registar(
      'documento.emitir',
      'documento',
      documento.id,
      `${rotuloTipo} ${numero} emitida (${formatarKz(documento.totais.total)})${documento.documentoRelacionado ? ` — corrige ${documento.documentoRelacionado.numero}` : ''}.`,
      { numero, hash: documento.hash, tipoDocumento: documento.tipo },
    );
    await this.persistir({ evento: { tipo: 'factura-emitida', id: documento.id } });
    return { ok: true, problemas, fatura: documento };
  }

  /** Anula uma factura emitida. O número mantém-se consumido; fica tudo registado. */
  async anularFatura(id, motivo) {
    const indice = this.dados.faturas.findIndex((f) => f.id === id);
    if (indice < 0) return { ok: false, mensagem: 'Documento não encontrado.' };
    const fatura = this.dados.faturas[indice];
    if (fatura.estado === ESTADO.RASCUNHO) {
      return { ok: false, mensagem: 'Um rascunho não tem número atribuído: elimine-o em vez de anular.' };
    }
    if (fatura.estado === ESTADO.ANULADA) {
      return { ok: false, mensagem: 'Esta factura já está anulada.' };
    }
    const texto = normalizarTexto(motivo);
    if (texto.length < 8) {
      return { ok: false, mensagem: 'Indique o motivo da anulação (mínimo 8 caracteres) para ficar registado.' };
    }
    // Anular a factura com créditos pendentes deixaria notas de crédito sem
    // documento de origem válido. O caminho correcto é anular as notas primeiro.
    if (fatura.tipo === 'factura') {
      const recibos = this.recibosDaFatura(fatura.id);
      if (recibos.length) {
        return {
          ok: false,
          mensagem: `Esta factura tem ${recibos.length} recibo(s) emitido(s) (${recibos.map((r) => r.numero).join(', ')}). Anule primeiro os recibos.`,
        };
      }
    }
    if (fatura.tipo !== 'nota-credito') {
      const notas = this.notasCreditoDaFatura(fatura.id);
      if (notas.length) {
        return {
          ok: false,
          mensagem: `Esta factura tem ${notas.length} nota(s) de crédito emitida(s) (${notas.map((n) => n.numero).join(', ')}). Anule primeiro as notas de crédito.`,
        };
      }
    }
    const cancelamento = { motivo: texto, data: agoraIso(), registadoPor: 'operador local' };
    this.dados.faturas[indice] = {
      ...fatura,
      estado: ESTADO.ANULADA,
      cancelamento,
      actualizadaEm: cancelamento.data,
    };
    this.registar(
      'documento.anular',
      'documento',
      fatura.id,
      `${metaTipo(fatura.tipo).rotulo} ${fatura.numero} anulada: ${texto}`,
      { numero: fatura.numero, hash: fatura.hash, tipoDocumento: fatura.tipo },
    );
    await this.persistir({ evento: { tipo: 'factura-anulada', id: fatura.id } });
    return { ok: true, fatura: this.dados.faturas[indice] };
  }

  /** Cria um novo rascunho a partir de um documento existente. */
  async duplicarFatura(id) {
    const original = this.faturaPorId(id);
    if (!original) return { ok: false, mensagem: 'Documento não encontrado.' };
    if (original.tipo === 'nota-credito') {
      return { ok: false, mensagem: 'Notas de crédito não são duplicadas: crie uma nova a partir da factura.' };
    }
    if (original.tipo === 'recibo') {
      return { ok: false, mensagem: 'Recibos não são duplicados: registe um novo pagamento na factura.' };
    }
    const serie = this.serie(original.serieId);
    const resultado = await this.guardarRascunho({
      serieId: serie.id,
      clienteId: original.clienteId,
      cliente: original.cliente,
      linhas: original.linhas.map((linha) => ({ ...linha, id: novoId() })),
      dataEmissao: hojeIso(),
      dataVencimento: adicionarDias(hojeIso(), this.dados.configuracao.faturacao.diasVencimento),
      localPrestacao: original.localPrestacao,
      formaPagamento: original.formaPagamento,
      observacoes: original.observacoes,
    });
    if (resultado.ok) {
      this.registar('factura.duplicar', 'factura', resultado.fatura.id, `Novo rascunho a partir de ${original.numero || 'rascunho'}.`);
      await this.persistir({ evento: { tipo: 'factura', id: resultado.fatura.id } });
    }
    return resultado;
  }

  /* -------------------------------------------------------------- integridade/backup */

  documentosEmitidos() {
    return this.dados.faturas
      .filter((f) => f.estado !== ESTADO.RASCUNHO)
      .sort((a, b) => (a.emitidaEm || '').localeCompare(b.emitidaEm || '') || (a.sequencia || 0) - (b.sequencia || 0));
  }

  async verificarIntegridade() {
    let resultado;
    try {
      resultado = await verificarCadeia(this.documentosEmitidos());
    } catch (erro) {
      resultado = {
        ok: false,
        falhas: [{
          id: 'sistema',
          numero: '—',
          motivo: `Não foi possível calcular as impressões digitais (${erro.message}). Use HTTPS ou localhost.`,
        }],
      };
    }
    this.dados.configuracao.seguranca.ultimaVerificacaoEm = agoraIso();
    this.registar(
      'integridade.verificar',
      'sistema',
      'cadeia',
      resultado.ok ? 'Cadeia de integridade verificada sem falhas.' : `Verificação encontrou ${resultado.falhas.length} problema(s).`,
    );
    await this.persistir({ evento: { tipo: 'integridade' } });
    return resultado;
  }

  exportarBackup() {
    return {
      aplicacao: APP.nome,
      versao: APP.versao,
      esquema: ESQUEMA,
      modo: this.modo,
      exportadoEm: agoraIso(),
      dados: clonar(this.dados),
    };
  }

  async registarExportacaoBackup() {
    this.dados.configuracao.seguranca.ultimaCopiaEm = agoraIso();
    this.registar('backup.exportar', 'sistema', 'backup', 'Cópia de segurança exportada.');
    await this.persistir({ silencioso: true });
  }

  /**
   * Importa uma cópia de segurança, substituindo os dados actuais.
   * A cópia anterior fica guardada no slot de segurança da persistência.
   */
  async importarBackup(conteudo) {
    let pacote;
    try {
      pacote = typeof conteudo === 'string' ? JSON.parse(conteudo) : conteudo;
    } catch {
      return { ok: false, mensagem: 'O ficheiro não é um JSON válido.' };
    }
    if (!pacote || pacote.aplicacao !== APP.nome) {
      return { ok: false, mensagem: 'Este ficheiro não foi criado pelo A&F.' };
    }
    if (!pacote.dados || typeof pacote.dados !== 'object') {
      return { ok: false, mensagem: 'A cópia de segurança não contém dados.' };
    }
    if (Number(pacote.esquema) > ESQUEMA) {
      return { ok: false, mensagem: 'A cópia foi criada por uma versão mais recente do A&F. Actualize a aplicação.' };
    }
    const dadosImportados = this.migrar(pacote.dados);
    await this.persistencia.gravar(CHAVE_ANTERIOR, clonar(this.dados));
    this.dados = dadosImportados;
    this.registar('backup.importar', 'sistema', 'backup', `Cópia de segurança de ${pacote.exportadoEm || 'data desconhecida'} importada.`);
    await this.persistir({ silencioso: true });
    this.notificar({ tipo: 'importacao' });
    return { ok: true, dados: this.dados };
  }

  async restaurarAnterior() {
    const anterior = await this.persistencia.ler(CHAVE_ANTERIOR);
    if (!anterior) return { ok: false, mensagem: 'Não existe cópia anterior guardada.' };
    this.dados = this.migrar(anterior);
    await this.persistir({ silencioso: true });
    this.notificar({ tipo: 'importacao' });
    return { ok: true };
  }

  /* ------------------------------------------------------------------ estatísticas */

  estatisticas(periodo = {}) {
    const emitidas = this.dados.faturas.filter((f) => f.estado === ESTADO.EMITIDA);
    const anuladas = this.dados.faturas.filter((f) => f.estado === ESTADO.ANULADA);
    const rascunhos = this.dados.faturas.filter((f) => f.estado === ESTADO.RASCUNHO);
    const facturas = emitidas.filter((f) => f.tipo === 'factura');
    const notas = emitidas.filter((f) => f.tipo === 'nota-credito');
    const recibos = emitidas.filter((f) => f.tipo === 'recibo');
    const doMes = facturas.filter((f) => (f.dataEmissao || '').slice(0, 7) === periodo.mes);
    const notasDoMes = notas.filter((f) => (f.dataEmissao || '').slice(0, 7) === periodo.mes);
    const soma = (lista, campo) => lista.reduce((total, f) => total + (f.totais?.[campo] || 0), 0);
    const noAno = (f) => String(f.ano) === String(periodo.ano);

    const totalMes = soma(doMes, 'total') - soma(notasDoMes, 'total');
    const totalAno = soma(facturas.filter(noAno), 'total') - soma(notas.filter(noAno), 'total');
    const ivaMes = soma(doMes, 'imposto') - soma(notasDoMes, 'imposto');
    const recibosDoMes = recibos.filter((f) => (f.dataEmissao || '').slice(0, 7) === periodo.mes);
    const clientesActivos = new Set(doMes.map((f) => f.clienteId).filter(Boolean));
    const porReceber = this.faturasPorReceber();

    return {
      facturasMes: doMes.length,
      notasCreditoMes: notasDoMes.length,
      recibosMes: recibosDoMes.length,
      recebidoMes: soma(recibosDoMes, 'total'),
      totalRecebidoAno: soma(recibos.filter(noAno), 'total'),
      porReceber: porReceber.reduce((total, linha) => total + linha.devido, 0),
      porReceberDocumentos: porReceber.length,
      vencidas: porReceber.filter((linha) => linha.estado === 'vencida' || linha.estado === 'parcial-vencida').length,
      vencidoTotal: porReceber
        .filter((linha) => linha.estado === 'vencida' || linha.estado === 'parcial-vencida')
        .reduce((total, linha) => total + linha.devido, 0),
      totalMes,
      totalAno,
      ivaMes,
      faturadoBrutoMes: soma(doMes, 'total'),
      creditadoMes: soma(notasDoMes, 'total'),
      clientesMes: clientesActivos.size,
      rascunhos: rascunhos.length,
      anuladas: anuladas.length,
      notasCreditoTotal: notas.length,
      totalClientes: this.dados.clientes.filter((c) => !c.arquivado).length,
      totalProdutos: this.produtos.length,
      ultimaCopiaEm: this.dados.configuracao.seguranca.ultimaCopiaEm,
    };
  }
}
