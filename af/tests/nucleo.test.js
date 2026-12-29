import test from 'node:test';
import assert from 'node:assert/strict';

import {
  agruparMilhares,
  formatarKz,
  formatarNumero,
  formatarQuantidade,
  formatarPercentagem,
  lerCentimos,
  lerMilesimos,
  paraCampoNumero,
} from '../assets/js/core/money.js';
import { calcularLinha, calcularTotais, motivoIsencaoPorRegime } from '../assets/js/core/taxes.js';
import {
  contadorDepoisDeEmitir,
  auditarSequencia,
  formatarNumeroDocumento,
  proximaSequencia,
} from '../assets/js/core/numbering.js';
import { jsonCanonico, calcularHashDocumento, verificarCadeia } from '../assets/js/core/integrity.js';
import { validarDocumento, validarEmpresa, validarNif } from '../assets/js/core/validation.js';
import { adicionarDias, formatarData, iniciais } from '../assets/js/core/format.js';

test('dinheiro: leitura de valores no formato angolano', () => {
  assert.equal(lerCentimos('1.234,56'), 123456);
  assert.equal(lerCentimos('1234,5'), 123450);
  assert.equal(lerCentimos('1 234 567,89'), 123456789);
  assert.equal(lerCentimos('1234.56'), 123456);
  assert.equal(lerCentimos('1.234'), 123400);
  assert.equal(lerCentimos('Kz 2.500'), 250000);
  assert.equal(lerCentimos(''), 0);
  assert.equal(lerCentimos('-45,20'), -4520);
  assert.equal(lerCentimos('0,005'), 1);
});

test('dinheiro: formatação', () => {
  assert.equal(formatarNumero(123456), '1.234,56');
  assert.equal(formatarNumero(5), '0,05');
  assert.equal(formatarNumero(-123456), '-1.234,56');
  assert.equal(formatarKz(1049175), 'Kz 10.491,75');
  assert.equal(agruparMilhares(1234567), '1.234.567');
  assert.equal(formatarQuantidade(4500), '4,5');
  assert.equal(formatarQuantidade(1000), '1');
  assert.equal(formatarPercentagem(1400), '14%');
  assert.equal(formatarPercentagem(500), '5%');
  assert.equal(paraCampoNumero(123456), '1234,56');
  assert.equal(lerMilesimos('1,25'), 1250);
});

test('impostos: linha com desconto e taxa', () => {
  const linha = { quantidade: 3000, precoUnitario: 25000, descontoBp: 500, taxaBp: 1400 };
  const calculo = calcularLinha(linha);
  assert.equal(calculo.bruto, 75000); // 3 × 250,00 Kz
  assert.equal(calculo.desconto, 3750); // 5%
  assert.equal(calculo.base, 71250);
  assert.equal(calculo.imposto, 9975); // 14% de 712,50
  assert.equal(calculo.total, 81225);
});

test('impostos: totais agregados por taxa e soma coerente', () => {
  const linhas = [
    { quantidade: 1000, precoUnitario: 10000, descontoBp: 0, taxaBp: 1400 },
    { quantidade: 1000, precoUnitario: 10000, descontoBp: 0, taxaBp: 500 },
    { quantidade: 10000, precoUnitario: 450, descontoBp: 0, taxaBp: 1400 },
  ];
  const totais = calcularTotais(linhas);
  assert.equal(totais.base, 20000 + 4500);
  assert.equal(totais.porTaxa.length, 2);
  assert.equal(totais.porTaxa.find((g) => g.taxaBp === 1400).imposto, 1400 + 630);
  assert.equal(totais.porTaxa.find((g) => g.taxaBp === 500).imposto, 500);
  assert.equal(totais.total, totais.base + totais.imposto);
  assert.match(motivoIsencaoPorRegime('exclusao'), /Regime de Exclusão/);
});

test('numeração: formato, sequência anual e reinício de exercício', () => {
  assert.equal(formatarNumeroDocumento({ codigo: 'FT', ano: 2026, sequencia: 1, largura: 4 }), 'FT/2026/0001');
  assert.equal(formatarNumeroDocumento({ codigo: 'fr', ano: 2026, sequencia: 42, largura: 5 }), 'FR/2026/00042');
  assert.equal(proximaSequencia(null, 2026), 1);
  assert.equal(proximaSequencia({ ano: 2026, ultimaSequencia: 7 }, 2026), 8);
  assert.equal(proximaSequencia({ ano: 2025, ultimaSequencia: 7 }, 2026), 1);
  assert.deepEqual(contadorDepoisDeEmitir({ ano: 2026, ultimaSequencia: 7 }, 2026, 8), { ano: 2026, ultimaSequencia: 8 });
  assert.deepEqual(contadorDepoisDeEmitir(null, 2026, 1), { ano: 2026, ultimaSequencia: 1 });
});

test('numeração: auditoria detecta falhas e duplicados', () => {
  const semFalhas = auditarSequencia([1, 2, 3]);
  assert.equal(semFalhas.ok, true);
  const comFalhas = auditarSequencia([1, 2, 5]);
  assert.equal(comFalhas.ok, false);
  assert.deepEqual(comFalhas.emFalta, [3, 4]);
  const duplicado = auditarSequencia([1, 1, 2]);
  assert.equal(duplicado.ok, false);
  assert.deepEqual(duplicado.duplicados, [1]);
});

test('integridade: JSON canónico e hash estável', async () => {
  assert.equal(jsonCanonico({ b: 1, a: [2, { d: 4, c: 3 }] }), '{"a":[2,{"c":3,"d":4}],"b":1}');
  const documento = {
    tipo: 'factura',
    numero: 'FT/2026/0001',
    serie: 'FT',
    ano: 2026,
    sequencia: 1,
    dataEmissao: '2026-03-05',
    emitente: { nome: 'A&F, Lda.', nif: '5417123456', endereco: 'Luanda' },
    cliente: { nome: 'Kianda, Lda.', nif: '5417000123', endereco: 'Luanda' },
    linhas: [{ descricao: 'Serviço', quantidade: 1000, precoUnitario: 10000, descontoBp: 0, taxaBp: 1400 }],
    totais: { base: 10000, imposto: 1400, total: 11400 },
    moeda: 'AOA',
    hashAnterior: null,
  };
  const h1 = await calcularHashDocumento(documento);
  const h2 = await calcularHashDocumento(JSON.parse(JSON.stringify(documento)));
  assert.equal(h1, h2);
  assert.match(h1, /^[0-9a-f]{64}$/);

  const adulterado = { ...documento, totais: { ...documento.totais, total: 99999 } };
  assert.notEqual(await calcularHashDocumento(adulterado), h1);
});

test('integridade: cadeia detecta adulteração e remoção', async () => {
  const base = {
    tipo: 'factura',
    serie: 'FT',
    ano: 2026,
    dataEmissao: '2026-03-05',
    emitente: { nome: 'A&F', nif: '1', endereco: 'Luanda' },
    cliente: { nome: 'Cliente', nif: '2', endereco: 'Luanda' },
    linhas: [],
    totais: { base: 1000, imposto: 0, total: 1000 },
    moeda: 'AOA',
    hashAnterior: null,
  };
  const doc1 = { ...base, id: 'a', numero: 'FT/2026/0001', sequencia: 1 };
  doc1.hash = await calcularHashDocumento(doc1);
  const doc2 = { ...base, id: 'b', numero: 'FT/2026/0002', sequencia: 2, hashAnterior: doc1.hash };
  doc2.hash = await calcularHashDocumento(doc2);

  assert.equal((await verificarCadeia([doc1, doc2])).ok, true);

  const alterado = { ...doc2, totais: { base: 1000, imposto: 0, total: 5000 } };
  const resultado = await verificarCadeia([doc1, alterado]);
  assert.equal(resultado.ok, false);

  const semPrimeiro = await verificarCadeia([doc2]);
  assert.equal(semPrimeiro.ok, false);
});

test('validação: empresa, NIF e documento', () => {
  const empresaIncompleta = validarEmpresa({ nome: '', nif: '', endereco: '', regimeIva: 'geral' });
  assert.ok(empresaIncompleta.some((p) => p.nivel === 'erro' && p.campo === 'nome'));
  assert.ok(empresaIncompleta.some((p) => p.nivel === 'erro' && p.campo === 'endereco'));

  assert.equal(validarNif('5417123456').length, 0);
  assert.equal(validarNif('123')[0].nivel, 'aviso');
  assert.equal(validarNif('')[0].nivel, 'erro');

  const documento = {
    cliente: { nome: 'Cliente' },
    dataEmissao: '2026-03-05',
    linhas: [{ descricao: 'Serviço', quantidade: 1000, precoUnitario: 1000 }],
    localPrestacao: 'Luanda',
  };
  assert.equal(validarDocumento(documento).filter((p) => p.nivel === 'erro').length, 0);
  const vazio = validarDocumento({ cliente: {}, linhas: [] });
  assert.ok(vazio.filter((p) => p.nivel === 'erro').length >= 3);
});

test('datas e texto', () => {
  assert.equal(formatarData('2026-03-05'), '05/03/2026');
  assert.equal(adicionarDias('2026-03-05', 30), '2026-04-04');
  assert.equal(adicionarDias('2026-12-31', 1), '2027-01-01');
  assert.equal(iniciais('A&F Consultoria e Serviços, Lda.'), 'AC');
  assert.equal(iniciais('Kianda'), 'K');
});
