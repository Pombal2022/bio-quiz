/**
 * Exportação CSV.
 *
 * Formato pensado para abrir directamente no Excel em português: separador
 * ponto e vírgula, decimais com vírgula, BOM UTF-8 e fim de linha CRLF.
 */
import { formatarNumero } from './money.js';
import { formatarData } from './format.js';

const SEPARADOR = ';';

/** Escapa uma célula (aspas duplicadas, quebras de linha e o separador). */
export function escaparCelula(valor) {
  if (valor === null || valor === undefined) return '';
  const texto = String(valor).replace(/\r?\n/g, ' ').trim();
  if (texto.includes(SEPARADOR) || texto.includes('"') || texto.includes('\n')) {
    return `"${texto.replace(/"/g, '""')}"`;
  }
  return texto;
}

export function criarCsv(cabecalho, linhas, { separador = SEPARADOR } = {}) {
  const conteudo = [cabecalho, ...linhas]
    .map((linha) => linha.map(escaparCelula).join(separador))
    .join('\r\n');
  return `\uFEFF${conteudo}\r\n`;
}

/** Valor decimal com vírgula, sem símbolo de moeda: 123456 → "1234,56". */
export function valorCsv(centimos) {
  return formatarNumero(centimos || 0, 2).replace(/\./g, '').replace(',', ',');
}

const CABECALHO = [
  'Tipo',
  'Número',
  'Estado',
  'Data de emissão',
  'Vencimento',
  'Série',
  'Exercício',
  'Cliente',
  'NIF do cliente',
  'Base tributável (Kz)',
  'IVA (Kz)',
  'Total (Kz)',
  'Documento relacionado',
  'Motivo / anulação',
  'Impressão digital',
];

const ESTADOS = {
  emitida: 'Emitida',
  anulada: 'Anulada',
  rascunho: 'Rascunho',
};

const TIPOS = {
  factura: 'Factura',
  'nota-credito': 'Nota de crédito',
  recibo: 'Recibo',
  orcamento: 'Orçamento',
};

/** Converte documentos do repositório em linhas CSV. */
export function documentosParaCsv(documentos = []) {
  const linhas = documentos.map((documento) => [
    TIPOS[documento.tipo] || documento.tipo || '',
    documento.numero || 'Rascunho',
    ESTADOS[documento.estado] || documento.estado || '',
    formatarData(documento.dataEmissao),
    documento.dataVencimento ? formatarData(documento.dataVencimento) : '',
    documento.serieCodigo || '',
    documento.ano ? String(documento.ano) : '',
    documento.cliente?.nome || '',
    documento.cliente?.nif || '',
    documento.estado === 'rascunho' ? '' : (documento.totais?.base || 0) / 100,
    documento.estado === 'rascunho' ? '' : (documento.totais?.imposto || 0) / 100,
    documento.estado === 'rascunho' ? '' : (documento.totais?.total || 0) / 100,
    documento.documentoRelacionado?.numero || '',
    documento.cancelamento?.motivo || documento.motivo || '',
    documento.hash || '',
  ].map((valor) => (typeof valor === 'number' ? valor.toFixed(2).replace('.', ',') : valor)));
  return { cabecalho: CABECALHO, linhas };
}

export function csvDeDocumentos(documentos) {
  const { cabecalho, linhas } = documentosParaCsv(documentos);
  return criarCsv(cabecalho, linhas);
}
