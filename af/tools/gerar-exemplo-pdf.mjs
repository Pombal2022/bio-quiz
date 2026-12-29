#!/usr/bin/env node
/**
 * Gera uma factura de exemplo (dados fictícios) para revisão de layout.
 *
 *   node tools/gerar-exemplo-pdf.mjs
 *   → docs/exemplo-factura.pdf
 *
 * O documento sai sempre com a marca de «documento de preparação»: não é, nem
 * pode ser confundido com, uma factura válida para efeitos fiscais.
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { gerarPdfFatura } from '../assets/js/pdf/fatura-pdf.js';
import { calcularRetencao, calcularTotais } from '../assets/js/core/taxes.js';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');

const linhas = [
  { descricao: 'Consultoria em gestão financeira — acompanhamento mensal, relatórios e apoio à decisão', quantidade: 3000, precoUnitario: 25000, descontoBp: 500, taxaBp: 1400 },
  { descricao: 'Formação em Excel avançado (turma de 10 colaboradores)', quantidade: 1000, precoUnitario: 450000, descontoBp: 0, taxaBp: 1400 },
  { descricao: 'Deslocações e ajudas de custo', quantidade: 4500, precoUnitario: 12000, descontoBp: 0, taxaBp: 0 },
  { descricao: 'Cadeira ergonómica', quantidade: 2000, precoUnitario: 185000, descontoBp: 1000, taxaBp: 500 },
  { descricao: 'Papel A4 (resma)', quantidade: 10000, precoUnitario: 4500, descontoBp: 0, taxaBp: 1400 },
];

const documento = {
  id: 'exemplo',
  tipo: 'factura',
  estado: 'emitida',
  numero: 'FT/2026/0001',
  serieCodigo: 'FT',
  ano: 2026,
  sequencia: 1,
  dataEmissao: '2026-03-05',
  dataVencimento: '2026-04-04',
  cliente: {
    nome: 'Kianda Logística, Lda. (exemplo)',
    nif: '5417000123',
    endereco: 'Rua Rainha Ginga, n.º 45, 2.º andar',
  },
  localPrestacao: 'Luanda — Angola',
  formaPagamento: 'Transferência bancária',
  observacoes: 'Dados fictícios para revisão de layout. Pagamento até à data de vencimento.',
  linhas,
  totais: calcularTotais(linhas),
  retencaoBp: 650,
  retencao: calcularRetencao(calcularTotais(linhas).base, 650),
  moeda: 'AOA',
  hash: 'exemplo-sem-valor-fiscal'.repeat(3).slice(0, 64),
  hashAnterior: null,
  cancelamento: null,
  regimeIva: 'geral',
};

const empresa = {
  nome: 'A&F Demonstração, Lda.',
  nif: '5417123456',
  endereco: 'Av. 4 de Fevereiro, n.º 120',
  municipio: 'Luanda, Angola',
  telefone: '+244 222 000 000',
  email: 'exemplo@af.ao',
  regimeIva: 'geral',
};

const software = { nome: 'A&F', versao: '1.2.0' };
const bytes = gerarPdfFatura({ documento, empresa, software });
mkdirSync(join(raiz, 'docs'), { recursive: true });
const destino = join(raiz, 'docs', 'exemplo-factura.pdf');
writeFileSync(destino, bytes);
console.log(`escrito ${destino} (${bytes.length} bytes)`);

// Nota de crédito de exemplo, a corrigir parcialmente a factura acima.
const linhasCredito = [
  { descricao: 'Formação em Excel avançado — cancelada pelo cliente (1 de 10 vagas)', quantidade: 100, precoUnitario: 450000, descontoBp: 0, taxaBp: 1400 },
];
const nota = {
  ...documento,
  id: 'exemplo-nc',
  tipo: 'nota-credito',
  numero: 'NC/2026/0001',
  serieCodigo: 'NC',
  sequencia: 1,
  dataEmissao: '2026-03-12',
  dataVencimento: null,
  linhas: linhasCredito,
  totais: calcularTotais(linhasCredito),
  motivo: 'Cancelamento parcial da formação contratada na factura FT/2026/0001',
  documentoRelacionado: { id: documento.id, numero: documento.numero, dataEmissao: documento.dataEmissao, total: documento.totais.total },
  observacoes: 'O valor será abatido na próxima liquidação.',
  hash: 'exemplo-nota-credito-sem-valor-fiscal'.padEnd(64, '0'),
};
const bytesNota = gerarPdfFatura({ documento: nota, empresa, software });
const destinoNota = join(raiz, 'docs', 'exemplo-nota-credito.pdf');
writeFileSync(destinoNota, bytesNota);
console.log(`escrito ${destinoNota} (${bytesNota.length} bytes)`);

// Recibo de pagamento parcial da mesma factura.
const linhasRecibo = [
  { descricao: 'Recebimento da factura FT/2026/0001 (2026-03-05)', quantidade: 1000, precoUnitario: 14250000, descontoBp: 0, taxaBp: 0 },
];
const recibo = {
  ...documento,
  id: 'exemplo-rc',
  tipo: 'recibo',
  numero: 'RC/2026/0001',
  serieCodigo: 'RC',
  sequencia: 1,
  dataEmissao: '2026-03-18',
  dataVencimento: null,
  linhas: linhasRecibo,
  totais: calcularTotais(linhasRecibo),
  formaPagamento: 'Transferência bancária',
  referencia: 'TRF-2026-0451',
  motivo: '',
  documentoRelacionado: { id: documento.id, numero: documento.numero, dataEmissao: documento.dataEmissao, total: documento.totais.total },
  observacoes: 'Pagamento de 50% do valor facturado.',
  hash: 'exemplo-recibo-sem-valor-fiscal'.padEnd(64, '0'),
};
const bytesRecibo = gerarPdfFatura({ documento: recibo, empresa, software });
const destinoRecibo = join(raiz, 'docs', 'exemplo-recibo.pdf');
writeFileSync(destinoRecibo, bytesRecibo);
console.log(`escrito ${destinoRecibo} (${bytesRecibo.length} bytes)`);

// Orçamento de exemplo: proposta que ainda não é factura.
const linhasOrcamento = [
  { descricao: 'Aluguer de equipamento industrial — grua 25 t (por mês)', quantidade: 2000, precoUnitario: 900000, descontoBp: 0, taxaBp: 500 },
  { descricao: 'Transporte e montagem no local', quantidade: 1000, precoUnitario: 350000, descontoBp: 0, taxaBp: 1400 },
  { descricao: 'Formação da equipa do cliente (2 sessões)', quantidade: 2000, precoUnitario: 120000, descontoBp: 500, taxaBp: 1400 },
];
const orcamento = {
  ...documento,
  id: 'exemplo-or',
  tipo: 'orcamento',
  numero: 'OR/2026/0001',
  serieCodigo: 'OR',
  sequencia: 1,
  dataEmissao: '2026-03-20',
  dataVencimento: '2026-04-19',
  linhas: linhasOrcamento,
  totais: calcularTotais(linhasOrcamento),
  retencaoBp: 0,
  retencao: 0,
  formaPagamento: 'Transferência bancária',
  observacoes: 'Proposta válida até 19/04/2026. Prazo de montagem: 5 dias úteis após adjudicação.',
  hash: 'exemplo-orcamento-sem-valor-fiscal'.padEnd(64, '0'),
};
const bytesOrcamento = gerarPdfFatura({ documento: orcamento, empresa, software });
const destinoOrcamento = join(raiz, 'docs', 'exemplo-orcamento.pdf');
writeFileSync(destinoOrcamento, bytesOrcamento);
console.log(`escrito ${destinoOrcamento} (${bytesOrcamento.length} bytes)`);
