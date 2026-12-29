/**
 * Agregações para o relatório mensal e o mapa de IVA.
 *
 * Funções puras sobre a lista de documentos: não tocam no repositório nem no
 * DOM, para poderem ser testadas em separado. Apenas documentos emitidos
 * contam; as notas de crédito abatem (são "negativas").
 */

export const MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

export function nomeMes(numero) {
  return MESES[Number(numero) - 1] || '';
}

/** Mês (1–12) de uma data ISO `aaaa-mm-dd`. */
function mesDeData(iso) {
  const valor = Number(String(iso || '').slice(5, 7));
  return Number.isFinite(valor) && valor >= 1 && valor <= 12 ? valor : null;
}

function anoDeData(iso) {
  const valor = Number(String(iso || '').slice(0, 4));
  return Number.isFinite(valor) ? valor : null;
}

const vazio = () => ({ facturas: 0, notas: 0, base: 0, imposto: 0, total: 0, recibos: 0, recebido: 0 });

function acumular(alvo, documento, sinal) {
  alvo.base += sinal * (documento.totais?.base || 0);
  alvo.imposto += sinal * (documento.totais?.imposto || 0);
  alvo.total += sinal * (documento.totais?.total || 0);
  if (documento.tipo === 'nota-credito') alvo.notas += 1;
  else alvo.facturas += 1;
}

/**
 * Resumo mês a mês de um exercício.
 * Devolve `{ meses: [ …12 entradas… ], totais, porTaxa, clientes, documentos }`.
 */
export function resumoDoAno(documentos = [], ano) {
  const exercicio = Number(ano);
  const meses = Array.from({ length: 12 }, (_, indice) => ({
    mes: indice + 1,
    chave: `${exercicio}-${String(indice + 1).padStart(2, '0')}`,
    rotulo: MESES[indice],
    ...vazio(),
  }));
  const totais = vazio();
  const porTaxa = new Map();
  const clientes = new Map();
  let contagem = 0;

  for (const documento of documentos) {
    if (documento.estado !== 'emitida') continue;
    if (anoDeData(documento.dataEmissao) !== exercicio) continue;
    const numeroMes = mesDeData(documento.dataEmissao);
    if (!numeroMes) continue;
    contagem += 1;

    // Recibos não alteram facturação nem IVA: só o dinheiro recebido.
    if (documento.tipo === 'recibo') {
      const valor = documento.totais?.total || 0;
      meses[numeroMes - 1].recibos += 1;
      meses[numeroMes - 1].recebido += valor;
      totais.recibos += 1;
      totais.recebido += valor;
      continue;
    }

    const sinal = documento.tipo === 'nota-credito' ? -1 : 1;
    acumular(meses[numeroMes - 1], documento, sinal);
    acumular(totais, documento, sinal);

    // IVA por taxa, líquido de créditos.
    for (const grupo of documento.totais?.porTaxa || []) {
      const chave = String(grupo.taxaBp);
      const actual = porTaxa.get(chave) || { taxaBp: grupo.taxaBp, base: 0, imposto: 0 };
      actual.base += sinal * grupo.base;
      actual.imposto += sinal * grupo.imposto;
      porTaxa.set(chave, actual);
    }

    // Clientes por valor líquido facturado.
    const chaveCliente = documento.clienteId || documento.cliente?.nif || 'sem-cliente';
    const cliente = clientes.get(chaveCliente) || {
      id: chaveCliente,
      nome: documento.cliente?.nome || 'Sem cliente',
      total: 0,
      documentos: 0,
    };
    cliente.total += sinal * (documento.totais?.total || 0);
    if (documento.tipo !== 'nota-credito') cliente.documentos += 1;
    clientes.set(chaveCliente, cliente);
  }

  return {
    ano: exercicio,
    meses,
    totais,
    documentos: contagem,
    porTaxa: [...porTaxa.values()].sort((a, b) => b.taxaBp - a.taxaBp),
    clientes: [...clientes.values()]
      .filter((cliente) => cliente.total > 0)
      .sort((a, b) => b.total - a.total),
  };
}

/** Meses com movimento (para índices e listas). */
export function mesesComMovimento(resumo) {
  return resumo.meses.filter((mes) => mes.facturas || mes.notas);
}

/** Anos que têm documentos emitidos, do mais recente para o mais antigo. */
export function anosDisponiveis(documentos = [], anoActual = null) {
  const anos = new Set();
  for (const documento of documentos) {
    if (documento.estado !== 'emitida') continue;
    const ano = anoDeData(documento.dataEmissao);
    if (ano) anos.add(ano);
  }
  if (anoActual) anos.add(Number(anoActual));
  return [...anos].sort((a, b) => b - a);
}

const CABECALHO_CSV = [
  'Mês',
  'Facturas emitidas',
  'Notas de crédito',
  'Base tributável (Kz)',
  'IVA (Kz)',
  'Total líquido (Kz)',
  'Recibos',
  'Recebido (Kz)',
];

const decimal = (centimos) => (centimos / 100).toFixed(2).replace('.', ',');

/** Linhas do mapa mensal prontas para CSV (cabeçalho + 12 meses + total). */
export function linhasCsvResumo(resumo) {
  const linhas = resumo.meses.map((mes) => [
    `${mes.rotulo} ${resumo.ano}`,
    mes.facturas,
    mes.notas,
    decimal(mes.base),
    decimal(mes.imposto),
    decimal(mes.total),
    mes.recibos,
    decimal(mes.recebido),
  ]);
  linhas.push([
    `Total ${resumo.ano}`,
    resumo.totais.facturas,
    resumo.totais.notas,
    decimal(resumo.totais.base),
    decimal(resumo.totais.imposto),
    decimal(resumo.totais.total),
    resumo.totais.recibos,
    decimal(resumo.totais.recebido),
  ]);
  return { cabecalho: CABECALHO_CSV, linhas };
}
