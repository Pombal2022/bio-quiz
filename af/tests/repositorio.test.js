import test from 'node:test';
import assert from 'node:assert/strict';

import { Repositorio, ESTADO } from '../assets/js/data/repositorio.js';
import { criarPersistenciaMemoria } from '../assets/js/data/persistencia.js';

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

const LINHAS = [
  { descricao: 'Consultoria mensal', quantidade: 1000, precoUnitario: 250000, descontoBp: 0, taxaBp: 1400 },
];

async function repoPronto() {
  const repo = new Repositorio(criarPersistenciaMemoria());
  await repo.iniciar();
  await repo.guardarEmpresa(EMPRESA, { concluirOnboarding: true });
  return repo;
}

async function emitir(repo, { dataEmissao = '2026-03-05', linhas = LINHAS, cliente } = {}) {
  const dadosCliente = cliente || { nome: 'Kianda Logística, Lda.', nif: '5417000123', endereco: 'Luanda' };
  const rascunho = await repo.guardarRascunho({
    cliente: dadosCliente,
    linhas,
    dataEmissao,
    localPrestacao: 'Luanda — Angola',
    formaPagamento: 'Transferência bancária',
  });
  return repo.emitirFatura(rascunho.fatura.id);
}

test('empresa: validação bloqueia dados incompletos', async () => {
  const repo = new Repositorio(criarPersistenciaMemoria());
  await repo.iniciar();
  const resultado = await repo.guardarEmpresa({ nome: '', nif: '', endereco: '', regimeIva: 'geral' });
  assert.equal(resultado.ok, false);
  assert.ok(resultado.problemas.some((p) => p.campo === 'nome'));
});

test('facturação: rascunho não consome número e a emissão numera em sequência', async () => {
  const repo = await repoPronto();

  const rascunho = await repo.guardarRascunho({
    cliente: { nome: 'Cliente Um', nif: '5417000111' },
    linhas: LINHAS,
    dataEmissao: '2026-03-05',
    localPrestacao: 'Luanda',
  });
  assert.equal(rascunho.ok, true);
  assert.equal(rascunho.fatura.estado, ESTADO.RASCUNHO);
  assert.equal(rascunho.fatura.numero, null);
  assert.equal(repo.preverNumero('serie-ft', '2026-03-05').numero, 'FT/2026/0001');

  const primeira = await emitir(repo);
  assert.equal(primeira.ok, true);
  assert.equal(primeira.fatura.numero, 'FT/2026/0001');
  assert.equal(primeira.fatura.estado, ESTADO.EMITIDA);
  assert.match(primeira.fatura.hash, /^[0-9a-f]{64}$/);
  assert.equal(primeira.fatura.hashAnterior, null);
  assert.equal(primeira.fatura.totais.total, 285000);

  const segunda = await emitir(repo);
  assert.equal(segunda.fatura.numero, 'FT/2026/0002');
  assert.equal(segunda.fatura.hashAnterior, primeira.fatura.hash);
  assert.equal(repo.preverNumero('serie-ft', '2026-03-06').numero, 'FT/2026/0003');
});

test('facturação: novo ano reinicia a sequência e não reutiliza números', async () => {
  const repo = await repoPronto();
  await emitir(repo, { dataEmissao: '2026-12-30' });
  const vinda = await emitir(repo, { dataEmissao: '2027-01-02' });
  assert.equal(vinda.fatura.numero, 'FT/2027/0001');
  const recente = repo.faturas.find((f) => f.numero === 'FT/2026/0001');
  assert.ok(recente);
});

test('anulação: mantém o número, exige motivo e não liberta a sequência', async () => {
  const repo = await repoPronto();
  const primeira = await emitir(repo);
  const semMotivo = await repo.anularFatura(primeira.fatura.id, 'erro');
  assert.equal(semMotivo.ok, false);

  const anulada = await repo.anularFatura(primeira.fatura.id, 'Preço unitário incorrecto na linha 1');
  assert.equal(anulada.ok, true);
  assert.equal(anulada.fatura.estado, ESTADO.ANULADA);
  assert.equal(anulada.fatura.numero, 'FT/2026/0001');
  assert.equal(anulada.fatura.cancelamento.motivo, 'Preço unitário incorrecto na linha 1');
  assert.equal(anulada.fatura.hash, primeira.fatura.hash, 'a anulação não altera a impressão digital');

  const segunda = await emitir(repo);
  assert.equal(segunda.fatura.numero, 'FT/2026/0002', 'o número anulado não volta a ser usado');

  const repetida = await repo.anularFatura(primeira.fatura.id, 'Repetir a anulação agora');
  assert.equal(repetida.ok, false);
});

test('integridade: cadeia válida e detecção de adulteração', async () => {
  const repo = await repoPronto();
  await emitir(repo);
  await emitir(repo);
  const ok = await repo.verificarIntegridade();
  assert.equal(ok.ok, true);

  const alvo = repo.dados.faturas.find((f) => f.estado === ESTADO.EMITIDA);
  alvo.totais = { ...alvo.totais, total: 1 };
  const falha = await repo.verificarIntegridade();
  assert.equal(falha.ok, false);
  assert.match(falha.falhas[0].motivo, /alterado/);
});

test('emissão: documento inválido não é emitido nem consome número', async () => {
  const repo = await repoPronto();
  const rascunho = await repo.guardarRascunho({
    cliente: { nome: '' },
    linhas: [{ descricao: '', quantidade: 0, precoUnitario: 0 }],
    dataEmissao: '2026-03-05',
  });
  const resultado = await repo.emitirFatura(rascunho.fatura.id);
  assert.equal(resultado.ok, false);
  assert.equal(repo.preverNumero('serie-ft', '2026-03-05').numero, 'FT/2026/0001');
});

test('clientes: arquivar em vez de apagar quando há facturas emitidas', async () => {
  const repo = await repoPronto();
  const cliente = await repo.guardarCliente({ nome: 'Cliente Fixo', nif: '5417000999' });
  const resultado = await emitir(repo, { cliente: { ...cliente.cliente } });
  assert.equal(resultado.ok, true);

  const remocao = await repo.eliminarCliente(cliente.cliente.id);
  assert.equal(remocao.ok, true);
  assert.equal(remocao.arquivado, true);
  assert.equal(repo.pesquisaClientes('').some((c) => c.id === cliente.cliente.id), false);

  const outro = await repo.guardarCliente({ nome: 'Cliente Sem Facturas' });
  const remocaoLimpa = await repo.eliminarCliente(outro.cliente.id);
  assert.equal(remocaoLimpa.arquivado, false);
  assert.equal(repo.clientePorId(outro.cliente.id), null);
});

test('rascunhos podem ser eliminados, documentos emitidos não', async () => {
  const repo = await repoPronto();
  const rascunho = await repo.guardarRascunho({
    cliente: { nome: 'Temporário' },
    linhas: LINHAS,
    dataEmissao: '2026-03-05',
    localPrestacao: 'Luanda',
  });
  assert.equal((await repo.eliminarRascunho(rascunho.fatura.id)).ok, true);

  const emitida = await emitir(repo);
  const tentativa = await repo.eliminarRascunho(emitida.fatura.id);
  assert.equal(tentativa.ok, false);
});

test('duplicar: novo rascunho com o mesmo conteúdo, sem número', async () => {
  const repo = await repoPronto();
  const emitida = await emitir(repo);
  const copia = await repo.duplicarFatura(emitida.fatura.id);
  assert.equal(copia.ok, true);
  assert.equal(copia.fatura.estado, ESTADO.RASCUNHO);
  assert.equal(copia.fatura.numero, null);
  assert.equal(copia.fatura.linhas.length, emitida.fatura.linhas.length);
  assert.notEqual(copia.fatura.id, emitida.fatura.id);
});

test('backup: exportar e reimportar preserva documentos e numeração', async () => {
  const repo = await repoPronto();
  const emitida = await emitir(repo);
  await repo.registarExportacaoBackup();
  const pacote = repo.exportarBackup();
  assert.equal(pacote.aplicacao, 'A&F');
  assert.equal(pacote.dados.faturas.length, 1);

  const outro = new Repositorio(criarPersistenciaMemoria());
  await outro.iniciar();
  const importacao = await outro.importarBackup(JSON.stringify(pacote));
  assert.equal(importacao.ok, true);
  assert.equal(outro.dados.faturas[0].numero, emitida.fatura.numero);
  assert.equal(outro.preverNumero('serie-ft', '2026-03-05').numero, 'FT/2026/0002');
  assert.equal(outro.dados.configuracao.onboardingConcluido, true);
});

test('backup: rejeita ficheiros estranhos e versões futuras', async () => {
  const repo = await repoPronto();
  assert.equal((await repo.importarBackup('não é json')).ok, false);
  assert.equal((await repo.importarBackup(JSON.stringify({ aplicacao: 'Outra' }))).ok, false);
  assert.equal(
    (await repo.importarBackup(JSON.stringify({ aplicacao: 'A&F', esquema: 99, dados: {} }))).ok,
    false,
  );
});

test('auditoria: operações relevantes ficam registadas', async () => {
  const repo = await repoPronto();
  const emitida = await emitir(repo);
  await repo.anularFatura(emitida.fatura.id, 'Documento emitido por engano');
  const tipos = repo.dados.auditoria.map((entrada) => entrada.tipo);
  assert.ok(tipos.includes('empresa.actualizar'));
  assert.ok(tipos.includes('documento.emitir'));
  assert.ok(tipos.includes('documento.anular'));
  const registo = repo.dados.auditoria.find((e) => e.tipo === 'documento.anular');
  assert.match(registo.resumo, /FT\/2026\/0001/);
});

test('estatísticas: mês e ano consideram apenas documentos válidos', async () => {
  const repo = await repoPronto();
  await emitir(repo);
  const anulada = await emitir(repo);
  await repo.anularFatura(anulada.fatura.id, 'Factura duplicada');
  const stats = repo.estatisticas({ mes: '2026-03', ano: 2026 });
  assert.equal(stats.facturasMes, 1);
  assert.equal(stats.totalMes, 285000);
  assert.equal(stats.anuladas, 1);
  assert.equal(stats.totalAno, 285000);
  assert.equal(stats.ivaMes, 35000);
});

test('migração: estados da v0.3 ganham série de notas de crédito e continuam íntegros', async () => {
  const armazenamento = criarPersistenciaMemoria();
  const primeiro = new Repositorio(armazenamento);
  await primeiro.iniciar();
  await primeiro.guardarEmpresa(EMPRESA, { concluirOnboarding: true });
  const emitida = await emitir(primeiro);

  // Simula um estado gravado pela versão anterior: sem tipo, sem série de NC
  // e com a impressão digital calculada sobre o conjunto de campos v1.
  const dados = JSON.parse(JSON.stringify(primeiro.dados));
  dados.configuracao.series = dados.configuracao.series.filter((serie) => serie.tipo !== 'nota-credito');
  dados.faturas = dados.faturas.map((fatura) => {
    const { tipo, hashVersao, ...resto } = fatura;
    return resto;
  });
  const { calcularHashDocumento } = await import('../assets/js/core/integrity.js');
  dados.faturas[0].hash = await calcularHashDocumento(dados.faturas[0]);

  await armazenamento.gravar('af.estado.actual', dados);

  const segundo = new Repositorio(armazenamento);
  await segundo.iniciar();

  assert.ok(segundo.seriesDoTipo('nota-credito').some((serie) => serie.codigo === 'NC'));
  const verificacao = await segundo.verificarIntegridade();
  assert.equal(verificacao.ok, true, JSON.stringify(verificacao.falhas));

  // O documento antigo continua a poder ser corrigido por nota de crédito.
  const nota = await segundo.criarNotaCredito({
    facturaOrigemId: emitida.fatura.id,
    linhas: [{ descricao: 'Correcção', quantidade: 1000, precoUnitario: 1000, descontoBp: 0, taxaBp: 0 }],
    motivo: 'Correcção após migração',
  });
  assert.equal(nota.ok, true, (nota.problemas || []).map((p) => p.mensagem).join(' | '));
});
