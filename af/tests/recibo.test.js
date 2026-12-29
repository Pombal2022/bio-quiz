import test from 'node:test';
import assert from 'node:assert/strict';

import { Repositorio, ESTADO } from '../assets/js/data/repositorio.js';
import { criarPersistenciaMemoria } from '../assets/js/data/persistencia.js';
import { csvDeDocumentos } from '../assets/js/core/csv.js';
import { resumoDoAno } from '../assets/js/core/relatorios.js';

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
const LINHAS = [{ descricao: 'Consultoria mensal', quantidade: 1000, precoUnitario: 250000, descontoBp: 0, taxaBp: 1400 }];
/** 2 500,00 Kz + 14% = 2 850,00 Kz */
const TOTAL = 285000;

async function repoComFactura({ dataVencimento = null } = {}) {
  const repo = new Repositorio(criarPersistenciaMemoria());
  await repo.iniciar();
  await repo.guardarEmpresa(EMPRESA, { concluirOnboarding: true });
  const rascunho = await repo.guardarRascunho({
    cliente: CLIENTE,
    linhas: LINHAS,
    dataEmissao: '2026-03-05',
    dataVencimento,
    localPrestacao: 'Luanda — Angola',
    formaPagamento: 'Transferência bancária',
  });
  const resultado = await repo.emitirFatura(rascunho.fatura.id);
  assert.equal(resultado.ok, true);
  return { repo, factura: resultado.fatura };
}

test('recibo: liquidação total muda o estado para paga', async () => {
  const { repo, factura } = await repoComFactura();
  assert.equal(repo.estadoPagamento(factura, '2026-03-05').estado, 'pendente');
  assert.equal(repo.saldoAReceber(factura.id), TOTAL);

  const recibo = await repo.criarRecibo({
    facturaOrigemId: factura.id,
    valor: TOTAL,
    dataPagamento: '2026-03-10',
    formaPagamento: 'Transferência bancária',
    referencia: 'TRF-2026-0451',
  });

  assert.equal(recibo.ok, true, (recibo.problemas || []).map((p) => p.mensagem).join(' | '));
  assert.equal(recibo.fatura.tipo, 'recibo');
  assert.equal(recibo.fatura.numero, 'RC/2026/0001');
  assert.equal(recibo.fatura.documentoRelacionado.numero, factura.numero);
  assert.equal(recibo.fatura.totais.total, TOTAL);
  assert.equal(repo.saldoAReceber(factura.id), 0);
  assert.equal(repo.estadoPagamento(factura, '2026-03-11').estado, 'paga');
  assert.equal(repo.faturaPorId(factura.id).estado, ESTADO.EMITIDA);

  const verificacao = await repo.verificarIntegridade();
  assert.equal(verificacao.ok, true, JSON.stringify(verificacao.falhas));
  assert.equal(repo.dados.contadores['serie-rc'].ultimaSequencia, 1);
});

test('recibo: pagamentos parciais e vencimento', async () => {
  const { repo, factura } = await repoComFactura({ dataVencimento: '2026-03-20' });

  const primeiro = await repo.criarRecibo({
    facturaOrigemId: factura.id,
    valor: 100000,
    dataPagamento: '2026-03-08',
    formaPagamento: 'Multicaixa',
  });
  assert.equal(primeiro.ok, true);
  let situacao = repo.estadoPagamento(factura, '2026-03-15');
  assert.equal(situacao.estado, 'parcial');
  assert.equal(situacao.devido, TOTAL - 100000);
  assert.equal(situacao.recebido, 100000);

  // Depois do vencimento passa a parcial vencida.
  situacao = repo.estadoPagamento(factura, '2026-04-01');
  assert.equal(situacao.estado, 'parcial-vencida');

  const segundo = await repo.criarRecibo({
    facturaOrigemId: factura.id,
    valor: TOTAL - 100000,
    dataPagamento: '2026-03-30',
    formaPagamento: 'Numerário',
  });
  assert.equal(segundo.ok, true);
  assert.equal(segundo.fatura.numero, 'RC/2026/0002');
  assert.equal(repo.estadoPagamento(factura, '2026-04-01').estado, 'paga');
  assert.equal(repo.totalRecebido(factura.id), TOTAL);
});

test('recibo: recusa valores acima do devido e facturas não emitidas', async () => {
  const { repo, factura } = await repoComFactura();

  const excesso = await repo.criarRecibo({ facturaOrigemId: factura.id, valor: TOTAL + 1, formaPagamento: 'Numerário' });
  assert.equal(excesso.ok, false);
  assert.match(excesso.problemas[0].mensagem, /excede/i);
  assert.equal(repo.faturas.filter((f) => f.estado === ESTADO.RASCUNHO).length, 0, 'sem rascunhos órfãos');

  const zero = await repo.criarRecibo({ facturaOrigemId: factura.id, valor: 0, formaPagamento: 'Numerário' });
  assert.equal(zero.ok, false);

  const semForma = await repo.criarRecibo({ facturaOrigemId: factura.id, valor: 1000, formaPagamento: '' });
  assert.equal(semForma.ok, false);

  const rascunho = await repo.guardarRascunho({ cliente: CLIENTE, linhas: LINHAS });
  const sobreRascunho = await repo.criarRecibo({ facturaOrigemId: rascunho.fatura.id, valor: 1000, formaPagamento: 'Numerário' });
  assert.equal(sobreRascunho.ok, false);

  await repo.anularFatura(factura.id, 'Factura emitida com dados errados');
  const sobreAnulada = await repo.criarRecibo({ facturaOrigemId: factura.id, valor: 1000, formaPagamento: 'Numerário' });
  assert.equal(sobreAnulada.ok, false);
});

test('recibo: anulação devolve a dívida e a factura só se anula depois', async () => {
  const { repo, factura } = await repoComFactura();
  const recibo = await repo.criarRecibo({
    facturaOrigemId: factura.id,
    valor: 50000,
    formaPagamento: 'Cheque',
    referencia: 'CHQ-1188',
  });
  assert.equal(recibo.ok, true);
  assert.equal(repo.estadoPagamento(factura, '2026-03-05').estado, 'parcial');

  const bloqueio = await repo.anularFatura(factura.id, 'Tentativa de anular a factura');
  assert.equal(bloqueio.ok, false);
  assert.match(bloqueio.mensagem, /recibo\(s\)/);

  const anulacao = await repo.anularFatura(recibo.fatura.id, 'Cheque devolvido pelo banco');
  assert.equal(anulacao.ok, true);
  assert.equal(repo.totalRecebido(factura.id), 0);
  assert.equal(repo.estadoPagamento(factura, '2026-03-05').estado, 'pendente');
  assert.equal((await repo.anularFatura(factura.id, 'Factura anulada após devolução')).ok, true);

  const copia = await repo.duplicarFatura(recibo.fatura.id);
  assert.equal(copia.ok, false);
  assert.match(copia.mensagem, /Recibos não são duplicados/);
});

test('recibo: o crédito disponível desconta o que já foi recebido', async () => {
  const { repo, factura } = await repoComFactura();
  await repo.criarRecibo({ facturaOrigemId: factura.id, valor: 200000, formaPagamento: 'Transferência bancária' });

  assert.equal(repo.saldoFatura(factura.id), TOTAL - 200000);
  const excesso = await repo.criarNotaCredito({
    facturaOrigemId: factura.id,
    linhas: [{ descricao: 'Devolução', quantidade: 1000, precoUnitario: TOTAL, descontoBp: 0, taxaBp: 0 }],
    motivo: 'Tentativa de creditar mais do que resta',
  });
  assert.equal(excesso.ok, false);

  const parcial = await repo.criarNotaCredito({
    facturaOrigemId: factura.id,
    linhas: [{ descricao: 'Devolução parcial', quantidade: 1000, precoUnitario: 50000, descontoBp: 0, taxaBp: 0 }],
    motivo: 'Devolução parcial acordada',
  });
  assert.equal(parcial.ok, true);
  assert.equal(repo.saldoAReceber(factura.id), TOTAL - 200000 - 50000);
});

test('recibo: contas correntes e relatório somam recebimentos', async () => {
  const { repo, factura } = await repoComFactura();
  await repo.criarRecibo({
    facturaOrigemId: factura.id,
    valor: 100000,
    dataPagamento: '2026-03-12',
    formaPagamento: 'Transferência bancária',
  });

  const [conta] = repo.contasCorrentes('2026-06-01');
  assert.equal(conta.nome, CLIENTE.nome);
  assert.equal(conta.facturado, TOTAL);
  assert.equal(conta.recebido, 100000);
  assert.equal(conta.emDivida, TOTAL - 100000);
  assert.equal(conta.vencido, TOTAL - 100000, 'sem prazo definido, conta-se vencida após a emissão');

  const resumo = resumoDoAno(repo.faturas, 2026);
  assert.equal(resumo.totais.total, TOTAL, 'recibos não alteram o facturado');
  assert.equal(resumo.totais.recibos, 1);
  assert.equal(resumo.totais.recebido, 100000);
  assert.equal(resumo.meses[2].recebido, 100000);

  const csv = csvDeDocumentos(repo.faturas);
  assert.match(csv, /Recibo;RC\/2026\/0001;Emitida;12\/03\/2026/);
  assert.match(csv, /FT\/2026\/0001/);
});

test('recibo: a impressão digital cobre a forma de pagamento e a referência', async () => {
  const { repo, factura } = await repoComFactura();
  const recibo = await repo.criarRecibo({
    facturaOrigemId: factura.id,
    valor: 100000,
    formaPagamento: 'Transferência bancária',
    referencia: 'TRF-1',
  });
  assert.equal(recibo.ok, true);
  assert.equal((await repo.verificarIntegridade()).ok, true);

  repo.dados.faturas = repo.dados.faturas.map((f) => (
    f.id === recibo.fatura.id ? { ...f, referencia: 'TRF-9999' } : f
  ));
  const verificacao = await repo.verificarIntegridade();
  assert.equal(verificacao.ok, false);
  assert.ok(verificacao.falhas.some((f) => f.id === recibo.fatura.id));
});
