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
    // Orçamentos não são facturação: ficam fora dos mapas.
    if (documento.tipo === 'orcamento') continue;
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
    if (documento.estado !== 'emitida' || documento.tipo === 'orcamento') continue;
    const ano = anoDeData(documento.dataEmissao);
    if (ano) anos.add(ano);
  }
  if (anoActual) anos.add(Number(anoActual));
  return [...anos].sort((a, b) => b - a);
}

/** Dias entre duas datas ISO (positivo = atraso). */
function diasEntre(isoA, isoB) {
  const a = Date.parse(`${isoA}T12:00:00Z`);
  const b = Date.parse(`${isoB}T12:00:00Z`);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 0;
  return Math.round((b - a) / 86400000);
}

export const BALDES_AGING = [
  { chave: 'a-vencer', rotulo: 'A vencer', maxDias: 0 },
  { chave: '1-30', rotulo: '1 a 30 dias', maxDias: 30 },
  { chave: '31-60', rotulo: '31 a 60 dias', maxDias: 60 },
  { chave: '61-90', rotulo: '61 a 90 dias', maxDias: 90 },
  { chave: '90-mais', rotulo: 'Mais de 90 dias', maxDias: null },
];

/**
 * Antiguidade de saldos: distribui o valor em dívida pelos intervalos de
 * atraso (com base no vencimento, ou na emissão quando não há vencimento).
 */
export function agingSaldos(linhas = [], hoje) {
  const baldes = BALDES_AGING.map((balde) => ({ ...balde, valor: 0, documentos: 0 }));
  let total = 0;

  for (const linha of linhas) {
    const fatura = linha.fatura || linha;
    const devido = Number(linha.devido ?? fatura.totais?.total ?? 0);
    if (devido <= 0) continue;
    const limite = fatura.dataVencimento || fatura.dataEmissao;
    const atraso = limite ? diasEntre(limite, hoje) : 0;
    const balde = atraso <= 0
      ? baldes[0]
      : baldes.find((candidato) => candidato.maxDias !== null && atraso <= candidato.maxDias) || baldes[baldes.length - 1];
    balde.valor += devido;
    balde.documentos += 1;
    total += devido;
  }

  return { baldes, total, documentos: linhas.filter((l) => Number(l.devido ?? 0) > 0).length };
}

/** Texto de lembrete de cobrança, pronto a enviar ao cliente. */
export function textoLembreteCobranca({ empresa, fatura, devido, vencimento, hoje }) {
  const valor = (devido / 100).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const dataVenc = vencimento ? vencimento.split('-').reverse().join('/') : null;
  const atraso = vencimento ? diasEntre(vencimento, hoje) : 0;
  const atrasoTexto = atraso > 0
    ? `venceu há ${atraso} dia${atraso === 1 ? '' : 's'}`
    : 'está por liquidar';

  return [
    `Bom dia, ${fatura.cliente?.nome || 'cliente'}.`,
    '',
    `Escrevemos da ${empresa.nome || 'empresa'} sobre a factura ${fatura.numero}` +
      `${dataVenc ? `, que ${atrasoTexto} (vencimento a ${dataVenc})` : `, ainda ${atrasoTexto}`}.`,
    `Valor em falta: ${valor} Kz.`,
    '',
    'Se o pagamento já foi feito, envie-nos por favor o comprovativo para regularizarmos o registo.',
    'Com os melhores cumprimentos,',
    empresa.nome || '',
    empresa.telefone || '',
  ].filter((linha) => linha !== undefined).join('\n');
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
