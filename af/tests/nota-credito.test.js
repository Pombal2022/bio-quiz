import test from 'node:test';
import assert from 'node:assert/strict';

import { Repositorio, ESTADO } from '../assets/js/data/repositorio.js';
import { criarPersistenciaMemoria } from '../assets/js/data/persistencia.js';
import { HASH_VERSAO } from '../assets/js/core/integrity.js';
import { csvDeDocumentos } from '../assets/js/core/csv.js';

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

const LINHAS = [
  { descricao: 'Consultoria mensal', quantidade: 1000, precoUnitario: 250000, descontoBp: 0, taxaBp: 1400 },
  { descricao: 'Deslocações', quantidade: 2, precoUnitario: 500000, descontoBp: 0, taxaBp: 1400 },
];

async function repoPronto() {
  const repo = new Repositorio(criarPersistenciaMemoria());
  await repo.iniciar();
  await repo.guardarEmpresa(EMPRESA, { concluirOnboarding: true });
  return repo;
}

async function facturaEmitida(repo, data = '2026-03-05') {
  const rascunho = await repo.guardarRascunho({
    cliente: CLIENTE,
    linhas: LINHAS,
    dataEmissao: data,
    localPrestacao: 'Luanda — Angola',
    formaPagamento: 'Transferência bancária',
  });
  assert.equal(rascunho.ok, true);
  const resultado = await repo.emitirFatura(rascunho.fatura.id);
  assert.equal(resultado.ok, true, (resultado.problemas || []).map((p) => p.mensagem).join(' | '));
  return resultado.fatura;
}

/** Base 251 000 cêntimos (2 500,00 Kz + 10,00 Kz) com IVA a 14% → 2 861,40 Kz. */
const TOTAL_FACTURA = 286140;

function linhaParcial(valorCentimos) {
  // Uma linha sem imposto para controlar o total do crédito ao cêntimo.
  return [{ descricao: 'Correcção de preço', quantidade: 1000, precoUnitario: valorCentimos, descontoBp: 0, taxaBp: 0 }];
}

test('nota de crédito: numeração própria e ligação à factura corrigida', async () => {
  const repo = await repoPronto();
  const factura = await facturaEmitida(repo);
  assert.equal(factura.numero, 'FT/2026/0001');

  const nota = await repo.criarNotaCredito({
    facturaOrigemId: factura.id,
    linhas: linhaParcial(100000),
    motivo: 'Devolução de uma deslocação',
    dataEmissao: '2026-03-10',
  });

  assert.equal(nota.ok, true, (nota.problemas || []).map((p) => p.mensagem).join(' | '));
  assert.equal(nota.fatura.tipo, 'nota-credito');
  assert.equal(nota.fatura.numero, 'NC/2026/0001');
  assert.equal(nota.fatura.estado, ESTADO.EMITIDA);
  assert.equal(nota.fatura.serieCodigo, 'NC');
  assert.equal(nota.fatura.documentoRelacionado.numero, 'FT/2026/0001');
  assert.equal(nota.fatura.totais.total, 100000);

  // A factura mantém número, data e estado.
  const original = repo.faturaPorId(factura.id);
  assert.equal(original.numero, 'FT/2026/0001');
  assert.equal(original.estado, ESTADO.EMITIDA);
  assert.notEqual(nota.fatura.hash, original.hash);

  const verificacao = await repo.verificarIntegridade();
  assert.equal(verificacao.ok, true, JSON.stringify(verificacao.falhas));

  // Contadores independentes por série.
  assert.equal(repo.dados.contadores['serie-ft'].ultimaSequencia, 1);
  assert.equal(repo.dados.contadores['serie-nc'].ultimaSequencia, 1);
  assert.equal(nota.fatura.hashVersao, HASH_VERSAO);
});

test('nota de crédito: não pode exceder o saldo da factura', async () => {
  const repo = await repoPronto();
  const factura = await facturaEmitida(repo);
  assert.equal(repo.saldoFatura(factura.id), TOTAL_FACTURA);

  const parcial = await repo.criarNotaCredito({
    facturaOrigemId: factura.id,
    linhas: linhaParcial(100000),
    motivo: 'Desconto adicional acordado',
  });
  assert.equal(parcial.ok, true);
  assert.equal(repo.saldoFatura(factura.id), TOTAL_FACTURA - 100000);

  const excesso = await repo.criarNotaCredito({
    facturaOrigemId: factura.id,
    linhas: linhaParcial(TOTAL_FACTURA),
    motivo: 'Tentativa de creditar acima do total',
  });
  assert.equal(excesso.ok, false);
  assert.match(excesso.problemas[0].mensagem, /excede/i);
  // O rascunho falhado não fica pendurado na base de dados.
  assert.equal(repo.faturas.filter((f) => f.estado === ESTADO.RASCUNHO).length, 0);

  const restante = await repo.criarNotaCredito({
    facturaOrigemId: factura.id,
    linhas: linhaParcial(TOTAL_FACTURA - 100000),
    motivo: 'Crédito do remanescente',
  });
  assert.equal(restante.ok, true);
  assert.equal(repo.saldoFatura(factura.id), 0);

  const esgotado = await repo.criarNotaCredito({
    facturaOrigemId: factura.id,
    linhas: linhaParcial(100),
    motivo: 'Sem saldo disponível',
  });
  assert.equal(esgotado.ok, false);
});

test('nota de crédito: exige motivo e factura emitida', async () => {
  const repo = await repoPronto();
  const factura = await facturaEmitida(repo);

  const semMotivo = await repo.criarNotaCredito({
    facturaOrigemId: factura.id,
    linhas: linhaParcial(1000),
    motivo: 'curto',
  });
  assert.equal(semMotivo.ok, false);
  assert.ok(semMotivo.problemas.some((p) => p.campo === 'motivo'));

  const semLinhas = await repo.criarNotaCredito({
    facturaOrigemId: factura.id,
    linhas: [],
    motivo: 'Motivo suficientemente longo',
  });
  assert.equal(semLinhas.ok, false);

  // Rascunho não pode ser corrigido por nota de crédito.
  const rascunho = await repo.guardarRascunho({ cliente: CLIENTE, linhas: LINHAS });
  const sobreRascunho = await repo.criarNotaCredito({
    facturaOrigemId: rascunho.fatura.id,
    linhas: linhaParcial(1000),
    motivo: 'Motivo suficientemente longo',
  });
  assert.equal(sobreRascunho.ok, false);

  // Depois de anular, também não.
  await repo.anularFatura(factura.id, 'Emitida em duplicado');
  const sobreAnulada = await repo.criarNotaCredito({
    facturaOrigemId: factura.id,
    linhas: linhaParcial(1000),
    motivo: 'Motivo suficientemente longo',
  });
  assert.equal(sobreAnulada.ok, false);
  assert.match(sobreAnulada.problemas[0].mensagem, /anulada/i);
});

test('nota de crédito: anulação devolve o saldo à factura', async () => {
  const repo = await repoPronto();
  const factura = await facturaEmitida(repo);
  const nota = await repo.criarNotaCredito({
    facturaOrigemId: factura.id,
    linhas: linhaParcial(200000),
    motivo: 'Correcção de valor facturado',
  });
  assert.equal(nota.ok, true);
  assert.equal(repo.saldoFatura(factura.id), TOTAL_FACTURA - 200000);

  const anulacao = await repo.anularFatura(nota.fatura.id, 'Nota emitida com valor errado');
  assert.equal(anulacao.ok, true);
  assert.equal(repo.faturaPorId(nota.fatura.id).estado, ESTADO.ANULADA);
  assert.equal(repo.saldoFatura(factura.id), TOTAL_FACTURA);
  assert.equal(repo.notasCreditoDaFatura(factura.id).length, 0);

  const verificacao = await repo.verificarIntegridade();
  assert.equal(verificacao.ok, true, JSON.stringify(verificacao.falhas));
});

test('nota de crédito: a impressão digital cobre o documento relacionado', async () => {
  const repo = await repoPronto();
  const factura = await facturaEmitida(repo);
  const nota = await repo.criarNotaCredito({
    facturaOrigemId: factura.id,
    linhas: linhaParcial(100000),
    motivo: 'Correcção do documento',
  });
  assert.equal(nota.ok, true);
  assert.equal((await repo.verificarIntegridade()).ok, true);

  // Alterar o número do documento relacionado no registo guardado invalida o hash.
  repo.dados.faturas = repo.dados.faturas.map((f) => (
    f.id === nota.fatura.id
      ? { ...f, documentoRelacionado: { ...f.documentoRelacionado, numero: 'FT/2026/9999' } }
      : f
  ));
  const verificacao = await repo.verificarIntegridade();
  assert.equal(verificacao.ok, false);
  assert.ok(verificacao.falhas.some((f) => f.id === nota.fatura.id));
});

test('estatísticas: notas de crédito abatem ao facturado e ao IVA', async () => {
  const repo = await repoPronto();
  const factura = await facturaEmitida(repo);
  const bruto = repo.estatisticas({ mes: '2026-03', ano: 2026 });
  assert.equal(bruto.totalMes, TOTAL_FACTURA);
  assert.equal(bruto.facturasMes, 1);
  assert.equal(bruto.notasCreditoMes, 0);

  await repo.criarNotaCredito({
    facturaOrigemId: factura.id,
    linhas: [{ descricao: 'Devolução', quantidade: 1000, precoUnitario: 100000, descontoBp: 0, taxaBp: 1400 }],
    motivo: 'Devolução parcial de serviços',
    dataEmissao: '2026-03-20',
  });

  const liquido = repo.estatisticas({ mes: '2026-03', ano: 2026 });
  assert.equal(liquido.facturasMes, 1);
  assert.equal(liquido.notasCreditoMes, 1);
  assert.equal(liquido.faturadoBrutoMes, TOTAL_FACTURA);
  assert.equal(liquido.creditadoMes, 114000);
  assert.equal(liquido.totalMes, TOTAL_FACTURA - 114000);
  assert.equal(liquido.totalAno, TOTAL_FACTURA - 114000);
  assert.equal(liquido.ivaMes, bruto.ivaMes - 14000);
});

test('nota de crédito: duplicar está bloqueado', async () => {
  const repo = await repoPronto();
  const factura = await facturaEmitida(repo);
  const nota = await repo.criarNotaCredito({
    facturaOrigemId: factura.id,
    linhas: linhaParcial(1000),
    motivo: 'Correcção mínima',
  });
  const copia = await repo.duplicarFatura(nota.fatura.id);
  assert.equal(copia.ok, false);
  assert.match(copia.mensagem, /não são duplicadas/i);
});

test('CSV: exporta documentos com escape e sem símbolo de moeda', async () => {
  const repo = await repoPronto();
  const factura = await facturaEmitida(repo);
  await repo.criarNotaCredito({
    facturaOrigemId: factura.id,
    linhas: linhaParcial(1234),
    motivo: 'Motivo com; ponto e vírgula e "aspas"',
    dataEmissao: '2026-03-10',
  });

  const csv = csvDeDocumentos(repo.faturas);
  assert.ok(csv.startsWith('\uFEFF'));
  assert.ok(csv.includes('\r\n'));
  const linhas = csv.trim().split('\r\n');
  // Cabeçalho + 2 documentos.
  assert.equal(linhas.length, 3);
  assert.match(linhas[0], /Tipo;Número;Estado/);
  assert.match(linhas[1], /^Nota de crédito;NC\/2026\/0001;Emitida;10\/03\/2026/);
  assert.match(linhas[1], /FT\/2026\/0001/);
  assert.match(linhas[1], /"Motivo com; ponto e vírgula e ""aspas"""/);
  assert.match(linhas[2], /^Factura;FT\/2026\/0001;Emitida;05\/03\/2026/);
  // Valores com vírgula decimal, sem "Kz".
  assert.match(linhas[2], /;2861,40;/);
  assert.ok(!linhas.slice(1).join('\r\n').includes('Kz'));
});

test('factura com nota de crédito emitida não pode ser anulada directamente', async () => {
  const repo = await repoPronto();
  const factura = await facturaEmitida(repo);
  const nota = await repo.criarNotaCredito({
    facturaOrigemId: factura.id,
    linhas: linhaParcial(1000),
    motivo: 'Correcção pequena do total',
  });
  assert.equal(nota.ok, true);

  const tentativa = await repo.anularFatura(factura.id, 'Tentativa de anular a factura');
  assert.equal(tentativa.ok, false);
  assert.match(tentativa.mensagem, /nota\(s\) de crédito/);
  assert.match(tentativa.mensagem, /NC\/2026\/0001/);

  // Anulando primeiro a nota, a factura passa a poder ser anulada.
  assert.equal((await repo.anularFatura(nota.fatura.id, 'Nota emitida por engano')).ok, true);
  assert.equal((await repo.anularFatura(factura.id, 'Factura substituída por outra')).ok, true);
  assert.equal(repo.faturaPorId(factura.id).estado, ESTADO.ANULADA);
});
