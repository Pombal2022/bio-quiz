import test from 'node:test';
import assert from 'node:assert/strict';

import { Repositorio, ESTADO } from '../assets/js/data/repositorio.js';
import { criarPersistenciaMemoria } from '../assets/js/data/persistencia.js';
import { calcularRetencao } from '../assets/js/core/taxes.js';
import { anosDisponiveis, resumoDoAno } from '../assets/js/core/relatorios.js';

const EMPRESA = {
  nome: 'Pomba Serviços, Lda.',
  nif: '5417123456',
  endereco: 'Rua da Missão, n.º 12',
  municipio: 'Luanda',
  provincia: 'Luanda',
  telefone: '+244 923 111 222',
  email: 'geral@pomba.ao',
  regimeIva: 'geral',
};

const CLIENTE = { nome: 'Kianda Logística, Lda.', nif: '5417000123', endereco: 'Luanda' };

/** 1 × 2 500,00 Kz = 250 000 cêntimos; com IVA a 14% → 285 000 cêntimos (2 850,00 Kz). */
const LINHAS = [
  { descricao: 'Serviço de manutenção', quantidade: 1000, precoUnitario: 250000, descontoBp: 0, taxaBp: 1400 },
];

async function repoPronto() {
  const repo = new Repositorio(criarPersistenciaMemoria());
  await repo.iniciar();
  await repo.guardarEmpresa(EMPRESA, { concluirOnboarding: true });
  return repo;
}

async function orcamentoEmitido(repo, extra = {}) {
  const rascunho = await repo.guardarRascunho({
    tipo: 'orcamento',
    cliente: CLIENTE,
    linhas: LINHAS,
    dataEmissao: '2026-03-02',
    dataVencimento: '2026-03-31',
    localPrestacao: 'Luanda — Angola',
    observacoes: 'Preços válidos até à data indicada.',
    ...extra,
  });
  assert.equal(rascunho.ok, true, JSON.stringify(rascunho.problemas));
  const resultado = await repo.emitirFatura(rascunho.fatura.id);
  assert.equal(resultado.ok, true, (resultado.problemas || []).map((p) => p.mensagem).join(' | '));
  return resultado.fatura;
}

test('orçamento: série própria, validade e nada é facturado', async () => {
  const repo = await repoPronto();
  const orcamento = await orcamentoEmitido(repo);

  assert.equal(orcamento.tipo, 'orcamento');
  assert.equal(orcamento.numero, 'OR/2026/0001');
  assert.equal(orcamento.serieCodigo, 'OR');
  assert.equal(orcamento.dataVencimento, '2026-03-31');
  assert.equal(orcamento.totais.total, 285000);
  assert.equal(repo.dados.contadores['serie-or'].ultimaSequencia, 1);
  assert.equal(repo.dados.contadores['serie-ft']?.ultimaSequencia || 0, 0);

  // Um orçamento não é facturação: não conta para totais nem para anos.
  assert.equal(repo.faturasPorReceber('2026-03-10').length, 0);
  assert.deepEqual(anosDisponiveis(repo.dados.faturas), [], 'sem anos, porque nenhum orçamento é facturação');
  const resumo = resumoDoAno(repo.dados.faturas, 2026);
  assert.equal(resumo.totais.total, 0);
  assert.equal(resumo.totais.facturas, 0);
  assert.equal(repo.estadoPagamento(orcamento).estado, 'nao-aplicavel');

  const verificacao = await repo.verificarIntegridade();
  assert.equal(verificacao.ok, true, JSON.stringify(verificacao.falhas));

  // Numeração independente: a primeira factura continua a ser FT/2026/0001.
  const factura = await repo.guardarRascunho({ cliente: CLIENTE, linhas: LINHAS, dataEmissao: '2026-03-05' });
  const emitida = await repo.emitirFatura(factura.fatura.id);
  assert.equal(emitida.fatura.numero, 'FT/2026/0001');
});

test('orçamento: sem validade gera aviso mas não bloqueia', async () => {
  const repo = await repoPronto();
  const rascunho = await repo.guardarRascunho({
    tipo: 'orcamento',
    cliente: CLIENTE,
    linhas: LINHAS,
    dataEmissao: '2026-03-02',
    localPrestacao: 'Luanda — Angola',
  });
  const emitido = await repo.emitirFatura(rascunho.fatura.id);
  assert.equal(emitido.ok, true);
  const { validarDocumento } = await import('../assets/js/core/validation.js');
  const problemas = validarDocumento(repo.faturaPorId(rascunho.fatura.id));
  const aviso = problemas.find((p) => p.campo === 'dataVencimento');
  assert.equal(aviso?.nivel, 'aviso');
});

test('orçamento: converte em rascunho de factura e só uma vez', async () => {
  const repo = await repoPronto();
  const orcamento = await orcamentoEmitido(repo);

  const conversao = await repo.converterOrcamentoEmFactura(orcamento.id);
  assert.equal(conversao.ok, true, JSON.stringify(conversao.problemas));
  assert.equal(conversao.fatura.tipo, 'factura');
  assert.equal(conversao.fatura.estado, ESTADO.RASCUNHO);
  assert.equal(conversao.fatura.numero, null, 'a factura só recebe número quando for emitida');
  assert.equal(conversao.fatura.totais.total, orcamento.totais.total);
  assert.equal(conversao.fatura.cliente.nome, CLIENTE.nome);

  const marcado = repo.faturaPorId(orcamento.id);
  assert.equal(marcado.conversao.facturaId, conversao.fatura.id);
  assert.equal(marcado.estado, ESTADO.EMITIDA, 'o orçamento não é alterado no seu conteúdo');

  // O orçamento continua íntegro depois de ganhar a marca de conversão.
  const verificacao = await repo.verificarIntegridade();
  assert.equal(verificacao.ok, true, JSON.stringify(verificacao.falhas));

  const segunda = await repo.converterOrcamentoEmFactura(orcamento.id);
  assert.equal(segunda.ok, false);
  assert.match(segunda.problemas[0].mensagem, /já deu origem/);

  // A factura gerada segue o circuito normal.
  const emitida = await repo.emitirFatura(conversao.fatura.id);
  assert.equal(emitida.ok, true);
  assert.equal(emitida.fatura.numero, 'FT/2026/0001');
});

test('orçamento: rascunho não pode ser convertido', async () => {
  const repo = await repoPronto();
  const rascunho = await repo.guardarRascunho({
    tipo: 'orcamento',
    cliente: CLIENTE,
    linhas: LINHAS,
    dataEmissao: '2026-03-02',
  });
  const tentativa = await repo.converterOrcamentoEmFactura(rascunho.fatura.id);
  assert.equal(tentativa.ok, false);
  assert.match(tentativa.problemas[0].mensagem, /emitidos/);
});

test('retenção na fonte: deduz do que o cliente paga', async () => {
  const repo = await repoPronto();
  const rascunho = await repo.guardarRascunho({
    cliente: CLIENTE,
    linhas: LINHAS,
    dataEmissao: '2026-03-05',
    dataVencimento: '2026-04-04',
    retencaoBp: 650,
  });
  assert.equal(rascunho.fatura.retencao, calcularRetencao(250000, 650));
  assert.equal(rascunho.fatura.retencao, 16250, '6,5% sobre a base sem IVA');

  const emitida = await repo.emitirFatura(rascunho.fatura.id);
  assert.equal(emitida.ok, true);
  const factura = emitida.fatura;

  assert.equal(repo.totalRetido(factura.id), 16250);
  assert.equal(repo.saldoAReceber(factura.id), 285000 - 16250);

  const situacao = repo.estadoPagamento(factura, '2026-03-10');
  assert.equal(situacao.retido, 16250);
  assert.equal(situacao.devido, 268750);
  assert.equal(situacao.estado, 'pendente');

  // O cliente paga o líquido de retenção: fica liquidada com um recibo.
  const recibo = await repo.criarRecibo({
    facturaOrigemId: factura.id,
    valor: 268750,
    metodo: 'Transferência bancária',
    dataEmissao: '2026-03-20',
  });
  assert.equal(recibo.ok, true, JSON.stringify(recibo.problemas));
  assert.equal(repo.saldoAReceber(factura.id), 0);
  assert.equal(repo.estadoPagamento(repo.faturaPorId(factura.id), '2026-03-21').estado, 'paga');
  assert.equal(repo.faturasPorReceber('2026-03-21').length, 0);
});

test('retenção na fonte: só se aplica a facturas', async () => {
  const repo = await repoPronto();
  const notaRascunho = await repo.guardarRascunho({
    cliente: CLIENTE,
    linhas: LINHAS,
    dataEmissao: '2026-03-05',
    retencaoBp: 1000,
  });
  await repo.emitirFatura(notaRascunho.fatura.id);

  const orcamento = await repo.guardarRascunho({
    tipo: 'orcamento',
    cliente: CLIENTE,
    linhas: LINHAS,
    dataEmissao: '2026-03-05',
    retencaoBp: 1000,
  });
  assert.equal(orcamento.fatura.retencaoBp, 0);
  assert.equal(orcamento.fatura.retencao, 0);
});

test('retenção na fonte: alterar o valor depois de emitida não muda a integridade', async () => {
  const repo = await repoPronto();
  const rascunho = await repo.guardarRascunho({
    cliente: CLIENTE,
    linhas: LINHAS,
    dataEmissao: '2026-03-05',
    retencaoBp: 650,
  });
  const emitida = await repo.emitirFatura(rascunho.fatura.id);
  const indice = repo.dados.faturas.findIndex((f) => f.id === emitida.fatura.id);
  repo.dados.faturas[indice] = { ...repo.dados.faturas[indice], retencaoBp: 1500, retencao: 37500 };

  const verificacao = await repo.verificarIntegridade();
  assert.equal(verificacao.ok, false);
  assert.equal(verificacao.falhas.length, 1);
});
