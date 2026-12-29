/**
 * Cálculo de linhas e totais de documentos de venda.
 *
 * Convenções (inteiros, sem vírgula flutuante):
 *   - preço unitário: cêntimos
 *   - quantidade: milésimos (1000 = 1 unidade)
 *   - desconto e taxa: pontos base (10000 = 100%, 1400 = 14%)
 *
 * O imposto é calculado por linha e depois agregado por taxa, que é como os
 * documentos fiscais angolanos apresentam o resumo de IVA. O arredondamento é
 * feito uma única vez por linha (meio para cima) para que a soma das linhas
 * seja sempre igual ao total do documento.
 */

import { dividirArredondando } from './money.js';

export const BP_100 = 10000;

export function calcularLinha(linha) {
  const quantidade = Math.max(0, Math.round(Number(linha.quantidade) || 0));
  const precoUnitario = Math.max(0, Math.round(Number(linha.precoUnitario) || 0));
  const descontoBp = Math.min(BP_100, Math.max(0, Math.round(Number(linha.descontoBp) || 0)));
  const taxaBp = Math.max(0, Math.round(Number(linha.taxaBp) || 0));

  const bruto = dividirArredondando(quantidade * precoUnitario, 1000);
  const desconto = dividirArredondando(bruto * descontoBp, BP_100);
  const base = bruto - desconto;
  const imposto = dividirArredondando(base * taxaBp, BP_100);

  return { bruto, desconto, base, imposto, total: base + imposto };
}

export function calcularTotais(linhas = []) {
  let bruto = 0;
  let desconto = 0;
  let base = 0;
  let imposto = 0;
  const porTaxa = new Map();

  for (const linha of linhas) {
    const calc = calcularLinha(linha);
    bruto += calc.bruto;
    desconto += calc.desconto;
    base += calc.base;
    imposto += calc.imposto;
    const chave = Math.round(Number(linha.taxaBp) || 0);
    const grupo = porTaxa.get(chave) || { taxaBp: chave, base: 0, imposto: 0 };
    grupo.base += calc.base;
    grupo.imposto += calc.imposto;
    porTaxa.set(chave, grupo);
  }

  return {
    bruto,
    desconto,
    base,
    imposto,
    total: base + imposto,
    porTaxa: [...porTaxa.values()].sort((a, b) => a.taxaBp - b.taxaBp),
  };
}

/**
 * Retenção na fonte: valor retido ao fornecedor pelo cliente.
 * `retencaoBp` em pontos base (6,5% = 650).
 */
export function calcularRetencao(base, retencaoBp = 0) {
  const pontos = Math.max(0, Math.round(Number(retencaoBp) || 0));
  return Math.round((Math.max(0, Math.round(Number(base) || 0)) * pontos) / 10000);
}

/** Valor que o cliente paga depois de descontar a retenção. */
export function valorDepoisDeRetencao(total, base, retencaoBp = 0) {
  const retencao = calcularRetencao(base, retencaoBp);
  return { retencao, valor: Math.max(0, Math.round(Number(total) || 0) - retencao) };
}

/** Texto do motivo de não liquidação, conforme o regime de IVA da empresa. */
export function motivoIsencaoPorRegime(regimeIva) {
  switch (regimeIva) {
    case 'exclusao':
      return 'IVA — Regime de Exclusão (art. 4.º do Código do IVA). Não há liquidação de imposto.';
    case 'simplificado':
      return 'Regime Simplificado do IVA: imposto apurado sobre o valor recebido, nos termos do Código do IVA.';
    default:
      return '';
  }
}

/** Conjunto de taxas por omissão, configurável nas definições da empresa. */
export const TAXAS_PREDEFINIDAS = [
  { id: 'iva-geral', rotulo: 'IVA — taxa geral', taxaBp: 1400, ativa: true },
  { id: 'iva-industrial', rotulo: 'IVA — equipamento industrial', taxaBp: 500, ativa: true },
  { id: 'iva-cabinda', rotulo: 'IVA — regime de Cabinda', taxaBp: 100, ativa: true },
  { id: 'isento', rotulo: 'Isento / não sujeito', taxaBp: 0, ativa: true },
];

/** Taxa por omissão consoante o regime de IVA declarado pela empresa. */
export function taxaPadraoPorRegime(regimeIva) {
  return regimeIva === 'geral' ? 1400 : 0;
}
