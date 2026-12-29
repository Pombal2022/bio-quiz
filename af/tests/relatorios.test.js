import test from 'node:test';
import assert from 'node:assert/strict';

import {
  anosDisponiveis,
  linhasCsvResumo,
  mesesComMovimento,
  nomeMes,
  resumoDoAno,
} from '../assets/js/core/relatorios.js';
import { Repositorio } from '../assets/js/data/repositorio.js';
import { criarPersistenciaMemoria } from '../assets/js/data/persistencia.js';

const doc = (extra) => ({
  id: extra.id || Math.random().toString(36).slice(2),
  tipo: 'factura',
  estado: 'emitida',
  dataEmissao: '2026-03-10',
  clienteId: 'c1',
  cliente: { nome: 'Cliente A' },
  totais: { base: 100000, imposto: 14000, total: 114000, porTaxa: [{ taxaBp: 1400, base: 100000, imposto: 14000 }] },
  ...extra,
});

test('relatórios: resumo mensal soma facturas e abate notas de crédito', () => {
  const documentos = [
    doc({ dataEmissao: '2026-01-15', totais: { base: 200000, imposto: 28000, total: 228000, porTaxa: [{ taxaBp: 1400, base: 200000, imposto: 28000 }] } }),
    doc({ dataEmissao: '2026-01-20', totais: { base: 50000, imposto: 0, total: 50000, porTaxa: [{ taxaBp: 0, base: 50000, imposto: 0 }] } }),
    doc({
      tipo: 'nota-credito',
      dataEmissao: '2026-01-28',
      totais: { base: 20000, imposto: 2800, total: 22800, porTaxa: [{ taxaBp: 1400, base: 20000, imposto: 2800 }] },
    }),
    doc({ dataEmissao: '2026-03-02' }),
    doc({ dataEmissao: '2026-03-03', estado: 'anulada' }),
    doc({ dataEmissao: '2025-12-31' }),
  ];

  const resumo = resumoDoAno(documentos, 2026);
  assert.equal(resumo.meses.length, 12);
  assert.equal(resumo.documentos, 4, 'só documentos emitidos do ano');
  assert.equal(resumo.meses[0].facturas, 2);
  assert.equal(resumo.meses[0].notas, 1);
  assert.equal(resumo.meses[0].total, 228000 + 50000 - 22800);
  assert.equal(resumo.meses[2].total, 114000);
  assert.equal(resumo.totais.facturas, 3);
  assert.equal(resumo.totais.notas, 1);
  assert.equal(resumo.totais.total, 228000 + 50000 - 22800 + 114000);

  // IVA por taxa, líquido.
  const taxaGeral = resumo.porTaxa.find((grupo) => grupo.taxaBp === 1400);
  assert.equal(taxaGeral.base, 200000 + 100000 - 20000);
  assert.equal(taxaGeral.imposto, 28000 + 14000 - 2800);
  const isento = resumo.porTaxa.find((grupo) => grupo.taxaBp === 0);
  assert.equal(isento.imposto, 0);

  // Clientes: as notas abatem mas não contam como factura.
  assert.equal(resumo.clientes.length, 1);
  assert.equal(resumo.clientes[0].documentos, 3);
  assert.equal(resumo.clientes[0].total, resumo.totais.total);

  assert.equal(mesesComMovimento(resumo).length, 2);
  assert.equal(nomeMes(1), 'Janeiro');
  assert.equal(nomeMes(13), '');
});

test('relatórios: anos disponíveis incluem o ano actual mesmo sem documentos', () => {
  const anos = anosDisponiveis([doc({ dataEmissao: '2024-05-05' }), doc({ dataEmissao: '2025-05-05', estado: 'anulada' })], 2026);
  assert.deepEqual(anos, [2026, 2024]);
});

test('relatórios: CSV usa vírgula decimal e linha de total', () => {
  const resumo = resumoDoAno([doc({ dataEmissao: '2026-02-10' })], 2026);
  const { cabecalho, linhas } = linhasCsvResumo(resumo);
  assert.equal(linhas.length, 13);
  assert.equal(cabecalho[0], 'Mês');
  assert.equal(linhas[1][0], 'Fevereiro 2026');
  assert.equal(linhas[1][1], 1);
  assert.equal(linhas[1][5], '1140,00');
  assert.equal(linhas[12][0], 'Total 2026');
  assert.equal(linhas[12][5], '1140,00');
});

test('demonstração: carrega empresa, cadastros, documentos e nota de crédito', async () => {
  const repo = new Repositorio(criarPersistenciaMemoria());
  await repo.iniciar();
  assert.equal(repo.emDemonstracao, false);

  const resultado = await repo.carregarDemonstracao();
  assert.equal(resultado.ok, true);
  assert.equal(repo.configuracao.onboardingConcluido, true);
  assert.equal(repo.emDemonstracao, true);
  assert.equal(repo.dados.clientes.length, 4);
  assert.equal(repo.dados.produtos.length, 5);

  const documentos = repo.faturas;
  assert.ok(documentos.some((d) => d.estado === 'rascunho'));
  assert.ok(documentos.some((d) => d.estado === 'anulada'));
  const nota = documentos.find((d) => d.tipo === 'nota-credito');
  assert.ok(nota, 'a demonstração inclui uma nota de crédito');
  assert.ok(nota.documentoRelacionado?.numero);

  // A cadeia de integridade fica válida e o relatório do ano tem movimento.
  const verificacao = await repo.verificarIntegridade();
  assert.equal(verificacao.ok, true, JSON.stringify(verificacao.falhas));
  const resumo = resumoDoAno(documentos, Number(new Date().getFullYear()));
  assert.ok(documentos.some((d) => d.tipo === 'orcamento' && d.estado === 'emitida'),
    'a demonstração inclui um orçamento emitido');
  assert.ok(documentos.some((d) => d.tipo === 'factura' && d.retencao > 0),
    'a demonstração inclui uma factura com retenção na fonte');
  assert.equal(resumo.documentos, 7, '4 facturas + 1 nota de crédito + 2 recibos');
  assert.equal(resumo.totais.facturas, 4);
  // O orçamento emitido fica fora da contagem de facturação (7 e não 8).
  assert.equal(resumo.totais.notas, 1);
  assert.equal(resumo.totais.recibos, 2);
  assert.ok(resumo.totais.total > 0);
  assert.ok(resumo.totais.recebido > 0);
  assert.ok(resumo.totais.recebido < resumo.totais.total, 'ainda há valores por receber');

  // Reiniciar com empresa mantida preserva a configuração e limpa documentos.
  await repo.reiniciar({ manterEmpresa: true });
  assert.equal(repo.emDemonstracao, false);
  assert.equal(repo.faturas.length, 0);
  assert.match(repo.empresa.nome, /Kianda Serviços/);
  assert.equal(repo.configuracao.onboardingConcluido, true);
  assert.equal(repo.configuracao.faturacao.localPrestacao, 'Luanda — Angola');

  // Reiniciar sem manter volta à configuração inicial.
  await repo.reiniciar();
  assert.equal(repo.configuracao.onboardingConcluido, false);
  assert.equal(repo.empresa.nome, '');
  assert.equal(repo.dados.auditoria.length, 1);
});

test('demonstração: a versão anterior aos dados fictícios continua recuperável', async () => {
  const repo = new Repositorio(criarPersistenciaMemoria());
  await repo.iniciar();
  await repo.guardarEmpresa({
    nome: 'Empresa Real, Lda.',
    nif: '5417000000',
    endereco: 'Rua 1',
    municipio: 'Luanda',
    provincia: 'Luanda',
    telefone: '+244 900 000 000',
    email: 'real@empresa.ao',
    regimeIva: 'geral',
  }, { concluirOnboarding: true });

  await repo.carregarDemonstracao();
  assert.equal(repo.emDemonstracao, true);
  assert.match(repo.empresa.nome, /Kianda Serviços/);

  const restauracao = await repo.restaurarAnterior();
  assert.equal(restauracao.ok, true);
  assert.equal(repo.emDemonstracao, false);
  assert.equal(repo.empresa.nome, 'Empresa Real, Lda.');
  assert.equal(repo.faturas.length, 0);
});
