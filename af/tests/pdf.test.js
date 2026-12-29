import test from 'node:test';
import assert from 'node:assert/strict';

import { PDF, codificarWinAnsi, medirTexto, quebrarTexto } from '../assets/js/pdf/pdf.js';
import { gerarPdfFatura, nomeFicheiroPdf } from '../assets/js/pdf/fatura-pdf.js';
import { Repositorio } from '../assets/js/data/repositorio.js';
import { criarPersistenciaMemoria } from '../assets/js/data/persistencia.js';
import { calcularTotais } from '../assets/js/core/taxes.js';

const EMPRESA = {
  nome: 'Pomba Serviços, Lda.',
  nif: '5417123456',
  endereco: 'Rua da Missão, n.º 12',
  municipio: 'Luanda',
  telefone: '+244 923 111 222',
  email: 'geral@pomba.ao',
  regimeIva: 'geral',
};

function documentoExemplo(extra = {}) {
  const linhas = [
    { descricao: 'Serviço de consultoria — acompanhamento mensal com relatórios', quantidade: 3000, precoUnitario: 25000, descontoBp: 500, taxaBp: 1400 },
    { descricao: 'Formação em Excel avançado', quantidade: 1000, precoUnitario: 450000, descontoBp: 0, taxaBp: 1400 },
    { descricao: 'Deslocações', quantidade: 4500, precoUnitario: 12000, descontoBp: 0, taxaBp: 0 },
  ];
  return {
    id: 'doc-1',
    tipo: 'factura',
    estado: 'emitida',
    numero: 'FT/2026/0001',
    serieCodigo: 'FT',
    ano: 2026,
    sequencia: 1,
    dataEmissao: '2026-03-05',
    dataVencimento: '2026-04-04',
    cliente: { nome: 'Kianda Logística, Lda.', nif: '5417000123', endereco: 'Rua Rainha Ginga, n.º 45' },
    localPrestacao: 'Luanda — Angola',
    formaPagamento: 'Transferência bancária',
    observacoes: 'Pagamento até à data de vencimento.',
    linhas,
    totais: calcularTotais(linhas),
    moeda: 'AOA',
    hash: 'a'.repeat(64),
    hashAnterior: null,
    cancelamento: null,
    ...extra,
  };
}

function textoDoPdf(bytes) {
  // Os operadores de texto do PDF são hexadecimais WinAnsi: decodificamos para
  // verificar o conteúdo real do documento.
  const bruto = Buffer.from(bytes).toString('latin1');
  const pedacos = [...bruto.matchAll(/<([0-9a-fA-F]{2,})>\s*Tj/g)].map((m) => m[1]);
  return pedacos
    .map((hex) => Buffer.from(hex, 'hex').toString('latin1'))
    .join(' ');
}

test('pdf: estrutura básica válida', () => {
  const pdf = new PDF({ titulo: 'Teste' });
  pdf.novaPagina();
  pdf.texto('Olá Angola — Kz 1.234,56', 50, 50, { tamanho: 12 });
  pdf.rect(50, 80, 100, 20, { cor: '#0E5C4A' });
  pdf.linha(50, 120, 500, 120);
  const bytes = pdf.construir();
  const texto = Buffer.from(bytes).toString('latin1');

  assert.ok(texto.startsWith('%PDF-1.4'));
  assert.ok(texto.trimEnd().endsWith('%%EOF'));
  assert.ok(texto.includes('/Type /Catalog'));
  assert.ok(texto.includes('/Type /Pages'));
  assert.ok(texto.includes('/BaseFont /Helvetica'));
  assert.ok(texto.includes('/Encoding /WinAnsiEncoding'));
  assert.ok(texto.includes('xref'));

  // Todos os objectos referenciados existem.
  const totalObjectos = (texto.match(/\n\d+ 0 obj/g) || []).length;
  const referencias = [...texto.matchAll(/(\d+) 0 R/g)].map((m) => Number(m[1]));
  for (const referencia of referencias) {
    assert.ok(referencia >= 1 && referencia <= totalObjectos, `referência ${referencia} inexistente`);
  }
  // A tabela xref aponta para o início de cada objecto.
  const linhasXref = texto.slice(texto.lastIndexOf('xref')).split('\n').slice(2);
  const deslocamentos = linhasXref
    .filter((linha) => /^\d{10} \d{5} n/.test(linha))
    .map((linha) => Number(linha.slice(0, 10)));
  deslocamentos.forEach((deslocamento, indice) => {
    assert.match(texto.slice(deslocamento, deslocamento + 20), new RegExp(`^${indice + 1} 0 obj`));
  });
});

test('pdf: acentos e símbolos em WinAnsi', () => {
  assert.deepEqual(codificarWinAnsi('ção'), [231, 227, 111]);
  assert.equal(codificarWinAnsi('€')[0], 0x80);
  assert.equal(codificarWinAnsi('—')[0], 0x97);
  assert.equal(codificarWinAnsi('中')[0], 63); // carácter não suportado -> "?"
  assert.ok(medirTexto('MMMM', 10) > medirTexto('iiii', 10));
  assert.deepEqual(quebrarTexto('uma duas três', 20, 10), ['uma', 'duas', 'três']);
});

test('pdf: factura contém os dados essenciais', () => {
  const bytes = gerarPdfFatura({
    documento: documentoExemplo(),
    empresa: EMPRESA,
    software: { nome: 'A&F', versao: '0.3.0' },
  });
  const conteudo = textoDoPdf(bytes);

  assert.ok(conteudo.includes('FACTURA'));
  assert.ok(conteudo.includes('FT/2026/0001'));
  assert.ok(conteudo.includes('Kianda Logística, Lda.'));
  assert.ok(conteudo.includes('5417000123'));
  assert.ok(conteudo.includes('TOTAL A PAGAR'));
  assert.ok(conteudo.includes('NÃO validado pela AGT'));
  assert.ok(conteudo.includes('30/03/2026') || conteudo.includes('05/03/2026'));
  assert.ok(conteudo.includes('Processado por computador.'));
});

test('pdf: factura anulada fica marcada e mantém o número', () => {
  const bytes = gerarPdfFatura({
    documento: documentoExemplo({
      estado: 'anulada',
      cancelamento: { motivo: 'Erro no preço', data: '2026-03-06T10:12:00Z' },
    }),
    empresa: EMPRESA,
    software: { nome: 'A&F', versao: '0.3.0' },
  });
  const conteudo = textoDoPdf(bytes);
  assert.ok(conteudo.includes('ANULADA'));
  assert.ok(conteudo.includes('Erro no preço'));
  assert.ok(conteudo.includes('FT/2026/0001'));
});

test('pdf: nota de crédito identifica a factura corrigida e o motivo', () => {
  const nota = documentoExemplo({
    tipo: 'nota-credito',
    numero: 'NC/2026/0001',
    serieCodigo: 'NC',
    dataVencimento: null,
    motivo: 'Cancelamento parcial da formação contratada',
    documentoRelacionado: { id: 'doc-1', numero: 'FT/2026/0001', dataEmissao: '2026-03-05', total: 1 },
  });
  const texto = textoDoPdf(gerarPdfFatura({ documento: nota, empresa: EMPRESA, software: { nome: 'A&F', versao: '0.4.0' } }));

  assert.match(texto, /NOTA DE CR[EÉ]DITO/);
  assert.match(texto, /TOTAL DO CR[EÉ]DITO/);
  assert.match(texto, /DOCUMENTO DE CORREC/);
  assert.match(texto, /Corrige a factura FT\/2026\/0001/);
  assert.match(texto, /Cancelamento parcial da forma/);
  assert.match(texto, /CLIENTE \(A CREDITAR\)/);
  assert.match(texto, /NC\/2026\/0001/);
  // Uma nota de crédito não tem "TOTAL A PAGAR" nem linha de vencimento.
  assert.ok(!/TOTAL A PAGAR/.test(texto));
});

test('pdf: recibo identifica a factura liquidada e a forma de pagamento', () => {
  const linhas = [
    { descricao: 'Recebimento da factura FT/2026/0001 (2026-03-05)', quantidade: 1000, precoUnitario: 14250000, descontoBp: 0, taxaBp: 0 },
  ];
  const recibo = documentoExemplo({
    tipo: 'recibo',
    numero: 'RC/2026/0001',
    serieCodigo: 'RC',
    dataVencimento: null,
    linhas,
    totais: calcularTotais(linhas),
    formaPagamento: 'Transferência bancária',
    referencia: 'TRF-2026-0451',
    documentoRelacionado: { id: 'doc-1', numero: 'FT/2026/0001', dataEmissao: '2026-03-05', total: 1 },
  });
  const texto = textoDoPdf(gerarPdfFatura({ documento: recibo, empresa: EMPRESA, software: { nome: 'A&F', versao: '1.2.0' } }));

  assert.match(texto, /RECIBO/);
  assert.match(texto, /TOTAL RECEBIDO/);
  assert.match(texto, /COMPROVATIVO DE PAGAMENTO/);
  assert.match(texto, /Recebido contra a factura FT\/2026\/0001/);
  assert.match(texto, /TRF-2026-0451/);
  assert.match(texto, /RECEBIDO DE/);
  assert.match(texto, /Factura liquidada/);
  assert.ok(!/TOTAL A PAGAR/.test(texto));
});

test('pdf: documento longo gera várias páginas com rodapé', () => {
  const linhas = Array.from({ length: 40 }, (_, indice) => ({
    descricao: `Linha de serviço número ${indice + 1} com uma descrição suficientemente longa para ocupar duas linhas no documento`,
    quantidade: 1000,
    precoUnitario: 10000,
    descontoBp: 0,
    taxaBp: 1400,
  }));
  const bytes = gerarPdfFatura({
    documento: documentoExemplo({ linhas, totais: calcularTotais(linhas) }),
    empresa: EMPRESA,
    software: { nome: 'A&F', versao: '0.3.0' },
  });
  const conteudo = textoDoPdf(bytes);
  assert.ok(conteudo.includes('Página 1 de'));
  assert.ok(conteudo.includes('Página 2 de'));
});

test('pdf: documento gerado pelo repositório (fluxo completo)', async () => {
  const repo = new Repositorio(criarPersistenciaMemoria());
  await repo.iniciar();
  await repo.guardarEmpresa(EMPRESA, { concluirOnboarding: true });
  const rascunho = await repo.guardarRascunho({
    cliente: { nome: 'Cliente Final, Lda.', nif: '5417000777', endereco: 'Benguela' },
    linhas: [{ descricao: 'Instalação eléctrica', quantidade: 1000, precoUnitario: 150000, descontoBp: 0, taxaBp: 1400 }],
    dataEmissao: '2026-05-10',
    localPrestacao: 'Benguela',
    formaPagamento: 'Multicaixa',
  });
  const emitida = await repo.emitirFatura(rascunho.fatura.id);
  assert.equal(emitida.ok, true);

  const bytes = gerarPdfFatura({
    documento: emitida.fatura,
    empresa: repo.empresa,
    software: repo.configuracao.software,
  });
  const conteudo = textoDoPdf(bytes);
  assert.ok(conteudo.includes('FT/2026/0001'));
  assert.ok(conteudo.includes(emitida.fatura.hash.slice(0, 20)));
  assert.equal(nomeFicheiroPdf(emitida.fatura), 'FT-2026-0001-Cliente-Final-Lda.pdf');
});

test('pdf: orçamento tem título próprio, validade e não é factura', () => {
  const orcamento = documentoExemplo({
    tipo: 'orcamento',
    numero: 'OR/2026/0001',
    serieCodigo: 'OR',
    estado: 'emitida',
    dataVencimento: '2026-04-30',
    retencao: 0,
    retencaoBp: 0,
  });
  const texto = textoDoPdf(gerarPdfFatura({ documento: orcamento, empresa: EMPRESA, software: { nome: 'A&F', versao: '1.2.0' } }));

  assert.match(texto, /ORÇAMENTO/);
  assert.match(texto, /TOTAL DO ORÇAMENTO/);
  assert.match(texto, /Validade/);
  assert.match(texto, /OR\/2026\/0001/);
  // Um orçamento nunca se apresenta como factura.
  assert.ok(!/TOTAL A PAGAR/.test(texto));
  assert.ok(!/FACTURADO A/.test(texto));
  assert.match(texto, /DOCUMENTO DE PREPARAÇÃO|não validado|prepara/i);
});

test('pdf: factura com retenção na fonte mostra o valor a receber', () => {
  const linhas = [
    { descricao: 'Consultoria mensal', quantidade: 1000, precoUnitario: 1000000, descontoBp: 0, taxaBp: 1400 },
  ];
  const totais = calcularTotais(linhas);
  const factura = documentoExemplo({
    linhas,
    totais,
    retencaoBp: 650,
    retencao: 65000,
  });
  const texto = textoDoPdf(gerarPdfFatura({ documento: factura, empresa: EMPRESA, software: { nome: 'A&F', versao: '1.2.0' } }));

  assert.match(texto, /Retenção na fonte \(6,5%\)/);
  assert.match(texto, /650,00/);
  assert.match(texto, /Valor a receber/);
  assert.match(texto, /Valor a receber \(total menos retenção\) Kz 10\.750,00/);
});
