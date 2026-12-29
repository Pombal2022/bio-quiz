import {
  abrirDialogo,
  campo,
  confirmarAcao,
  criar,
  esc,
  icone,
  lerCampos,
  mostrarProblemas,
  notificar,
} from '../dom.js';
import { cabecalhoVista, cartao, migalhas } from '../componentes.js';
import { calcularLinha, calcularRetencao, calcularTotais } from '../../core/taxes.js';
import { RETENCOES_FONTE, metaTipo } from '../../core/validation.js';
import {
  formatarKz,
  formatarNumero,
  formatarPercentagem,
  formatarQuantidade,
  lerCentimos,
  lerMilesimos,
  paraCampoNumero,
  paraCampoQuantidade,
} from '../../core/money.js';
import { adicionarDias, hojeIso, novoId } from '../../core/format.js';

function campoLinha(rotulo, chave, valor, extra = '') {
  return `
    <div class="campo">
      <span class="linha-editor__rotulo">${esc(rotulo)}</span>
      <input class="entrada ${chave === 'quantidade' || chave === 'preco' || chave === 'desconto' ? 'entrada--numero' : ''}"
        data-campo-linha="${chave}" inputmode="${chave === 'descricao' ? 'text' : 'decimal'}" value="${esc(valor)}" ${extra} />
    </div>
  `;
}

export function vistaEditor(ctx, { id = null, tipo = 'factura' } = {}) {
  const { repo } = ctx;
  const config = repo.configuracao;
  const existente = id ? repo.faturaPorId(id) : null;
  const tipoDocumento = existente ? existente.tipo : tipo;
  const meta = metaTipo(tipoDocumento);
  const ehOrcamento = tipoDocumento === 'orcamento';
  const listaVoltar = ehOrcamento ? '#/orcamentos' : '#/facturas';
  if (id && (!existente || existente.estado !== 'rascunho')) {
    return criar(`<div>${cabecalhoVista({ titulo: 'Documento não editável', descricao: 'Só rascunhos podem ser editados. Documentos emitidos anulam-se com registo.' })}<a class="botao botao--secundario" href="#/facturas">Voltar às facturas</a></div>`);
  }

  const hoje = hojeIso();
  const modelo = existente
    ? JSON.parse(JSON.stringify(existente))
    : {
        tipo: tipoDocumento,
        serieId: repo.serieParaTipo(config.faturacao.seriePredefinidaId, tipoDocumento).id,
        clienteId: null,
        cliente: { nome: '', nif: '' },
        linhas: [],
        dataEmissao: hoje,
        dataVencimento: adicionarDias(hoje, config.faturacao.diasVencimento || 0),
        retencaoBp: tipoDocumento === 'factura' ? config.faturacao.retencaoBp || 0 : 0,
        localPrestacao: config.faturacao.localPrestacao || '',
        formaPagamento: config.faturacao.condicoesPagamento || '',
        observacoes: config.faturacao.observacoesPredefinidas || '',
        estado: 'rascunho',
      };
  if (!modelo.linhas.length) {
    modelo.linhas = [novaLinha()];
  }

  function novaLinha() {
    return {
      id: novoId(),
      descricao: '',
      quantidade: 1000,
      precoUnitario: 0,
      descontoBp: 0,
      taxaBp: config.faturacao.taxaPredefinidaBp || 0,
    };
  }

  const clientes = repo.pesquisaClientes('');
  const produtos = repo.produtos;
  const taxas = config.faturacao.taxas.filter((t) => t.ativa);
  const previsao = existente ? { numero: existente.numero } : repo.preverNumero(modelo.serieId, modelo.dataEmissao);

  const raiz = criar(`
    <div>
      ${migalhas([{ rotulo: ehOrcamento ? 'Orçamentos' : 'Facturas', href: listaVoltar }, { rotulo: existente ? 'Editar rascunho' : `Novo ${meta.rotulo.toLowerCase()}` }])}
      ${cabecalhoVista({
        titulo: existente ? 'Editar rascunho' : (ehOrcamento ? 'Novo orçamento' : 'Nova factura'),
        descricao: existente
          ? `Rascunho sem número atribuído. Quando emitir, recebe o próximo número da série ${esc(existente.serieCodigo)}.`
          : `Ao emitir, o documento recebe o número <strong class="mono">${esc(previsao.numero)}</strong>. Enquanto for rascunho não consome numeração.`,
        acoes: `<a class="botao botao--secundario" href="${listaVoltar}">${icone('voltar')} Cancelar</a>`,
      })}

      <div class="editor-grelha">
        <div class="editor">
          ${cartao({
            titulo: 'Documento',
            corpo: `
              <div class="formulario formulario--2">
                <div class="campo campo--largo">
                  <label class="campo__rotulo" for="clienteNome">Cliente *</label>
                  <input class="entrada" id="clienteNome" data-campo="clienteNome" list="lista-clientes" value="${esc(modelo.cliente?.nome || '')}" placeholder="Escreva o nome ou escolha da lista" autocomplete="off" />
                  <datalist id="lista-clientes">
                    ${clientes.map((c) => `<option value="${esc(c.nome)}">${esc(c.nif || '')}</option>`).join('')}
                  </datalist>
                  <span class="campo__ajuda">Escolher um cliente da lista preenche o NIF automaticamente.</span>
                </div>
                <div class="campo">
                  <label class="campo__rotulo" for="clienteNif">NIF do cliente</label>
                  <input class="entrada" id="clienteNif" data-campo="clienteNif" inputmode="numeric" value="${esc(modelo.cliente?.nif || '')}" />
                </div>
                <div class="campo">
                  <label class="campo__rotulo" for="clienteEndereco">Endereço do cliente</label>
                  <input class="entrada" id="clienteEndereco" data-campo="clienteEndereco" value="${esc(modelo.cliente?.endereco || '')}" placeholder="Opcional" />
                </div>
                <div class="campo">
                  <label class="campo__rotulo" for="dataEmissao">Data de emissão *</label>
                  <input class="entrada" id="dataEmissao" type="date" data-campo="dataEmissao" value="${esc(modelo.dataEmissao)}" />
                </div>
                <div class="campo">
                  <label class="campo__rotulo" for="dataVencimento">${ehOrcamento ? 'Válido até' : 'Vencimento'}</label>
                  <input class="entrada" id="dataVencimento" type="date" data-campo="dataVencimento" value="${esc(modelo.dataVencimento || '')}" />
                </div>
                ${tipoDocumento === 'factura' ? `
                  <div class="campo">
                    <label class="campo__rotulo" for="retencaoBp">Retenção na fonte</label>
                    <select class="seleccao" id="retencaoBp" data-campo="retencaoBp">
                      ${RETENCOES_FONTE.map((opcao) => `
                        <option value="${opcao.taxaBp}" ${Number(opcao.taxaBp) === Number(modelo.retencaoBp || 0) ? 'selected' : ''}>${esc(opcao.rotulo)}</option>
                      `).join('')}
                    </select>
                    <span class="campo__ajuda">O cliente retém este valor ao pagar. Confirme a taxa aplicável ao seu serviço.</span>
                  </div>` : ''}
                <div class="campo">
                  <label class="campo__rotulo" for="localPrestacao">Local de prestação</label>
                  <input class="entrada" id="localPrestacao" data-campo="localPrestacao" value="${esc(modelo.localPrestacao)}" placeholder="Cidade — província" />
                </div>
                <div class="campo">
                  <label class="campo__rotulo" for="formaPagamento">Forma de pagamento</label>
                  <input class="entrada" id="formaPagamento" data-campo="formaPagamento" value="${esc(modelo.formaPagamento)}" placeholder="Transferência, multicaixa, numerário…" />
                </div>
                <div class="campo campo--largo">
                  <label class="campo__rotulo" for="observacoes">Observações no documento</label>
                  <textarea class="area-texto" id="observacoes" data-campo="observacoes" placeholder="Condições, dados bancários, notas de entrega…">${esc(modelo.observacoes || '')}</textarea>
                </div>
              </div>
              <div class="grupo-botoes" style="margin-top:12px">
                <button class="botao botao--secundario botao--pequeno" data-acao="novo-cliente">${icone('cliente')} Criar cliente novo</button>
              </div>
            `,
          })}

          ${cartao({
            titulo: `Linhas do ${meta.rotulo.toLowerCase()}`,
            descricao: 'Descrição, quantidade, preço unitário, desconto e taxa de IVA por linha.',
            accoes: `<button class="botao botao--secundario botao--pequeno" data-acao="adicionar-linha">${icone('adicionar')} Linha</button>`,
            corpo: `
              <datalist id="lista-artigos">
                ${produtos.map((p) => `<option value="${esc(p.descricao)}">${formatarKz(p.precoUnitario)}</option>`).join('')}
              </datalist>
              <div class="linhas-editor" data-linhas></div>
            `,
          })}
        </div>

        <div class="grelha" style="gap:16px">
          ${cartao({
            titulo: 'Resumo',
            corpo: `<div class="resumo-totais" data-resumo></div>`,
            rodape: `
              <button class="botao botao--secundario botao--bloco" data-acao="guardar">${icone('guardar')} Guardar rascunho</button>
              <button class="botao botao--bloco" data-acao="emitir">${icone('verificado')} Emitir ${meta.rotulo.toLowerCase()}</button>
            `,
          })}
          ${cartao({
            titulo: 'Numeração',
            corpo: `
              <div class="definicoes-lista">
                <div class="definicoes-lista__linha"><span>Série</span><strong class="mono">${esc(repo.serie(modelo.serieId).codigo)}</strong></div>
                <div class="definicoes-lista__linha"><span>Próximo número</span><strong class="mono">${esc(previsao.numero)}</strong></div>
                <div class="definicoes-lista__linha"><span>Estado</span><strong>Rascunho</strong></div>
              </div>
              <p class="pequeno muted" style="margin-top:10px">
                A numeração é atribuída no momento da emissão e não pode ser alterada depois.
              </p>
            `,
          })}
        </div>
      </div>
    </div>
  `);

  /* ------------------------------------------------------------- linhas */

  const zonaLinhas = raiz.querySelector('[data-linhas]');

  function markupLinha(linha) {
    const calculo = calcularLinha(linha);
    return `
      <div class="linha-editor" data-linha="${esc(linha.id)}">
        <div class="campo campo--descricao">
          <span class="linha-editor__rotulo">Descrição</span>
          <input class="entrada" data-campo-linha="descricao" list="lista-artigos" value="${esc(linha.descricao)}" placeholder="Descrição do bem ou serviço" />
        </div>
        ${campoLinha('Qtd.', 'quantidade', paraCampoQuantidade(linha.quantidade))}
        ${campoLinha('Preço unit. (Kz)', 'preco', paraCampoNumero(linha.precoUnitario))}
        ${campoLinha('Desc. %', 'desconto', String(linha.descontoBp / 100).replace('.', ','), 'placeholder="0"')}
        <div class="campo">
          <span class="linha-editor__rotulo">IVA</span>
          <select class="seleccao" data-campo-linha="taxa">
            ${taxas.map((taxa) => `<option value="${taxa.taxaBp}" ${taxa.taxaBp === linha.taxaBp ? 'selected' : ''}>${formatarPercentagem(taxa.taxaBp)}</option>`).join('')}
          </select>
        </div>
        <div class="linha-editor__total">
          <span class="linha-editor__rotulo">Total</span>
          <span data-total-linha>${formatarKz(calculo.total)}</span>
        </div>
        <button type="button" class="botao botao--icone botao--fantasma linha-editor__remover" data-remover-linha aria-label="Remover linha">${icone('apagar')}</button>
      </div>
    `;
  }

  function renderLinhas() {
    zonaLinhas.innerHTML = modelo.linhas.map(markupLinha).join('');
    atualizarResumo();
  }

  function atualizarLinha(linhaDom) {
    const idLinha = linhaDom.dataset.linha;
    const linha = modelo.linhas.find((l) => l.id === idLinha);
    if (!linha) return;
    linhaDom.querySelectorAll('[data-campo-linha]').forEach((entrada) => {
      const chave = entrada.dataset.campoLinha;
      if (chave === 'descricao') linha.descricao = entrada.value;
      else if (chave === 'quantidade') linha.quantidade = lerMilesimos(entrada.value);
      else if (chave === 'preco') linha.precoUnitario = lerCentimos(entrada.value);
      else if (chave === 'desconto') {
        const percentagem = Math.min(100, Math.max(0, Number(String(entrada.value).replace(',', '.')) || 0));
        linha.descontoBp = Math.round(percentagem * 100);
      } else if (chave === 'taxa') linha.taxaBp = Number(entrada.value) || 0;
    });
    const calculo = calcularLinha(linha);
    const alvo = linhaDom.querySelector('[data-total-linha]');
    if (alvo) alvo.textContent = formatarKz(calculo.total);
    atualizarResumo();
  }

  raiz.querySelector('[data-campo="retencaoBp"]')?.addEventListener('change', (evento) => {
    modelo.retencaoBp = Number(evento.target.value) || 0;
    atualizarResumo();
  });

  function atualizarResumo() {
    const totais = calcularTotais(modelo.linhas);
    const retencao = calcularRetencao(totais.base, modelo.retencaoBp || 0);
    const zona = raiz.querySelector('[data-resumo]');
    if (!zona) return;
    zona.innerHTML = `
      <div class="resumo-totais__linha"><span>Subtotal</span><span>${formatarKz(totais.bruto)}</span></div>
      ${totais.desconto ? `<div class="resumo-totais__linha"><span>Desconto</span><span>- ${formatarKz(totais.desconto)}</span></div>` : ''}
      ${totais.porTaxa.map((grupo) => `
        <div class="resumo-totais__linha">
          <span>IVA ${formatarPercentagem(grupo.taxaBp)}${grupo.taxaBp ? ` <small class="muted">(base ${formatarNumero(grupo.base)})</small>` : ''}</span>
          <span>${formatarKz(grupo.imposto)}</span>
        </div>
      `).join('')}
      <div class="resumo-totais__linha resumo-totais__linha--total"><span>Total</span><span>${formatarKz(totais.total)}</span></div>
      ${retencao ? `
        <div class="resumo-totais__linha"><span>Retenção na fonte</span><span>- ${formatarKz(retencao)}</span></div>
        <div class="resumo-totais__linha resumo-totais__linha--total" style="border-top:1px dashed var(--linha)">
          <span>A receber do cliente</span><span>${formatarKz(totais.total - retencao)}</span>
        </div>` : ''}
      <p class="pequeno muted" style="margin:0">${modelo.linhas.length} linha(s) · ${esc(repo.empresa.regimeIva === 'geral' ? 'IVA liquidado ao cliente' : 'Sem liquidação de IVA na factura')}</p>
    `;
  }

  zonaLinhas.addEventListener('input', (evento) => {
    const linhaDom = evento.target.closest('[data-linha]');
    if (!linhaDom) return;
    const chave = evento.target.dataset.campoLinha;
    if (chave === 'descricao') {
      // Preenche preço e taxa quando o artigo é escolhido da lista.
      const produto = produtos.find((p) => p.descricao === evento.target.value);
      if (produto) {
        const preco = linhaDom.querySelector('[data-campo-linha="preco"]');
        const taxa = linhaDom.querySelector('[data-campo-linha="taxa"]');
        if (preco && lerCentimos(preco.value) === 0) preco.value = paraCampoNumero(produto.precoUnitario);
        if (taxa) taxa.value = String(produto.taxaBp);
      }
    }
    atualizarLinha(linhaDom);
  });

  zonaLinhas.addEventListener('change', (evento) => {
    const linhaDom = evento.target.closest('[data-linha]');
    if (linhaDom) atualizarLinha(linhaDom);
  });

  zonaLinhas.addEventListener('click', (evento) => {
    const botao = evento.target.closest('[data-remover-linha]');
    if (!botao) return;
    const linhaDom = botao.closest('[data-linha]');
    if (modelo.linhas.length === 1) {
      notificar('A factura precisa de pelo menos uma linha.', 'erro');
      return;
    }
    modelo.linhas = modelo.linhas.filter((l) => l.id !== linhaDom.dataset.linha);
    renderLinhas();
  });

  raiz.querySelector('[data-acao="adicionar-linha"]').addEventListener('click', () => {
    modelo.linhas.push(novaLinha());
    renderLinhas();
    const ultimas = zonaLinhas.querySelectorAll('[data-linha]');
    ultimas[ultimas.length - 1]?.querySelector('[data-campo-linha="descricao"]')?.focus();
  });

  /* ------------------------------------------------- dados do cabeçalho */

  function sincronizarCabecalho() {
    const nome = raiz.querySelector('[data-campo="clienteNome"]').value.trim();
    const nif = raiz.querySelector('[data-campo="clienteNif"]').value.trim();
    const endereco = raiz.querySelector('[data-campo="clienteEndereco"]').value.trim();
    const clienteConhecido = clientes.find((c) => c.nome === nome);
    modelo.clienteId = clienteConhecido ? clienteConhecido.id : null;
    modelo.cliente = {
      ...(clienteConhecido || {}),
      nome,
      nif: nif || clienteConhecido?.nif || '',
      endereco: endereco || clienteConhecido?.endereco || '',
    };
    modelo.dataEmissao = raiz.querySelector('[data-campo="dataEmissao"]').value || hojeIso();
    modelo.dataVencimento = raiz.querySelector('[data-campo="dataVencimento"]').value || null;
    modelo.localPrestacao = raiz.querySelector('[data-campo="localPrestacao"]').value.trim();
    modelo.formaPagamento = raiz.querySelector('[data-campo="formaPagamento"]').value.trim();
    modelo.observacoes = raiz.querySelector('[data-campo="observacoes"]').value.trim();
    const retencao = raiz.querySelector('[data-campo="retencaoBp"]');
    if (retencao) modelo.retencaoBp = Number(retencao.value) || 0;
  }

  raiz.querySelector('[data-campo="clienteNome"]').addEventListener('change', (evento) => {
    const encontrado = clientes.find((c) => c.nome === evento.target.value);
    if (encontrado) {
      raiz.querySelector('[data-campo="clienteNif"]').value = encontrado.nif || '';
      raiz.querySelector('[data-campo="clienteEndereco"]').value = encontrado.endereco || '';
    }
    sincronizarCabecalho();
  });

  raiz.querySelector('[data-acao="novo-cliente"]').addEventListener('click', () => {
    const dialogo = abrirDialogo({
      titulo: 'Cliente novo',
      corpo: `
        <div class="formulario formulario--2" data-formulario>
          ${campo({ rotulo: 'Nome *', nome: 'nome', valor: raiz.querySelector('[data-campo="clienteNome"]').value })}
          ${campo({ rotulo: 'NIF', nome: 'nif', valor: '' })}
          ${campo({ rotulo: 'Endereço', nome: 'endereco', valor: '' })}
          ${campo({ rotulo: 'Telefone', nome: 'telefone', valor: '' })}
        </div>
      `,
      acoes: [
        { rotulo: 'Cancelar' },
        {
          rotulo: 'Guardar cliente',
          tipo: 'primario',
          fechar: false,
          accao: async ({ corpo }) => {
            const valores = lerCampos(corpo);
            const resultado = await repo.guardarCliente(valores);
            if (!resultado.ok) {
              const { erros } = mostrarProblemas(corpo.querySelector('[data-formulario]'), resultado.problemas);
              if (erros.length) return;
            }
            clientes.unshift(resultado.cliente);
            raiz.querySelector('[data-campo="clienteNome"]').value = resultado.cliente.nome;
            raiz.querySelector('[data-campo="clienteNif"]').value = resultado.cliente.nif || '';
            raiz.querySelector('[data-campo="clienteEndereco"]').value = resultado.cliente.endereco || '';
            const lista = raiz.querySelector('#lista-clientes');
            if (lista) lista.insertAdjacentHTML('beforeend', `<option value="${esc(resultado.cliente.nome)}"></option>`);
            sincronizarCabecalho();
            notificar('Cliente criado.', 'sucesso');
            dialogo.fechar(true);
          },
        },
      ],
    });
  });

  /* ----------------------------------------------------------- acções */

  async function guardar({ silencioso = false } = {}) {
    sincronizarCabecalho();
    const resultado = await repo.guardarRascunho(modelo, existente?.id || null);
    if (!resultado.ok) {
      notificar(resultado.problemas?.[0]?.mensagem || 'Não foi possível guardar.', 'erro');
      return null;
    }
    if (!silencioso) notificar('Rascunho guardado.', 'sucesso');
    return resultado.fatura;
  }

  raiz.querySelector('[data-acao="guardar"]').addEventListener('click', async () => {
    const fatura = await guardar();
    if (fatura) ctx.ir(`#/facturas/${fatura.id}`);
  });

  raiz.querySelector('[data-acao="emitir"]').addEventListener('click', async () => {
    sincronizarCabecalho();
    const previsaoAtual = repo.preverNumero(modelo.serieId, modelo.dataEmissao);
    const confirmado = await confirmarAcao({
      titulo: `Emitir ${meta.rotulo.toLowerCase()}?`,
      mensagem: `O documento recebe o número ${previsaoAtual.numero} e passa a ser definitivo. Depois de emitido só pode ser anulado, com motivo registado.`,
      textoConfirmar: `Emitir ${meta.rotulo.toLowerCase()}`,
      perigo: false,
    });
    if (!confirmado) return;

    const rascunho = await guardar({ silencioso: true });
    if (!rascunho) return;

    const resultado = await repo.emitirFatura(rascunho.id);
    if (!resultado.ok) {
      const mensagens = resultado.problemas.filter((p) => p.nivel === 'erro').map((p) => p.mensagem);
      abrirDialogo({
        titulo: 'Falta completar dados',
        corpo: `<ul style="margin:0;padding-left:18px">${(mensagens.length ? mensagens : ['Verifique os dados do documento.']).map((m) => `<li>${esc(m)}</li>`).join('')}</ul>`,
        acoes: [{ rotulo: 'Corrigir', tipo: 'primario' }],
      });
      return;
    }
    notificar(`${meta.rotulo} ${resultado.fatura.numero} ${ehOrcamento ? 'emitido' : 'emitida'}.`, 'sucesso');
    ctx.ir(`#/facturas/${resultado.fatura.id}`);
  });

  renderLinhas();
  return raiz;
}
