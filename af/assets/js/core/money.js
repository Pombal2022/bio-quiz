/**
 * Dinheiro e quantidades do A&F.
 *
 * Regra do projeto: nunca usar vírgula flutuante para dinheiro. Todos os
 * valores monetários circulam em cêntimos (inteiros) e as quantidades em
 * milésimos (inteiros). A conversão para/de texto acontece só nas fronteiras
 * (formulários e documentos).
 */

/** Arredondamento comercial (meio para cima) de uma divisão inteira. */
export function dividirArredondando(numerador, denominador) {
  if (denominador === 0) return 0;
  const sinal = Math.sign(numerador) * Math.sign(denominador) || 1;
  const n = Math.abs(numerador);
  const d = Math.abs(denominador);
  return sinal * Math.floor((n * 2 + d) / (d * 2));
}

/**
 * Normaliza texto numérico para uma string decimal com ponto ("1234.5").
 * Devolve null quando não há número utilizável.
 */
export function textoParaDecimal(valor) {
  if (typeof valor === 'number' && Number.isFinite(valor)) return String(valor);
  if (typeof valor !== 'string') return null;

  const limpo = valor.replace(/\u00a0/g, ' ').replace(/[^\d.,\-]/g, '');
  if (!limpo) return null;
  const negativo = limpo.trimStart().startsWith('-');
  const texto = limpo.replace(/-/g, '');
  if (!texto) return null;

  const ultimaVirgula = texto.lastIndexOf(',');
  const ultimoPonto = texto.lastIndexOf('.');
  const conta = (caracter) => (texto.match(new RegExp(`\\${caracter}`, 'g')) || []).length;
  let indiceDecimal = -1;

  if (ultimaVirgula >= 0 && ultimoPonto >= 0) {
    // Com os dois separadores, o último é o decimal.
    indiceDecimal = Math.max(ultimaVirgula, ultimoPonto);
  } else if (ultimaVirgula >= 0) {
    // Só vírgulas: é decimal, a menos que esteja a agrupar milhares (1,234,567).
    indiceDecimal = conta(',') > 1 ? -1 : ultimaVirgula;
  } else if (ultimoPonto >= 0) {
    const digitosDepois = texto.length - ultimoPonto - 1;
    // "1.234" (três dígitos) lê-se como mil duzentos e trinta e quatro;
    // "1234.56" e "12.5" lêem-se como decimais.
    const pareceMilhar = conta('.') === 1 && digitosDepois === 3 && ultimoPonto <= 3;
    indiceDecimal = pareceMilhar ? -1 : conta('.') > 1 ? -1 : ultimoPonto;
  }

  const inteiros = (indiceDecimal >= 0 ? texto.slice(0, indiceDecimal) : texto).replace(/[.,]/g, '');
  const decimais = indiceDecimal >= 0 ? texto.slice(indiceDecimal + 1).replace(/[.,]/g, '') : '';
  const numero = Number.parseFloat(`${inteiros || '0'}${decimais ? `.${decimais}` : ''}`);
  if (!Number.isFinite(numero)) return null;
  return negativo ? `-${numero}` : String(numero);
}

/** Converte texto do utilizador em cêntimos. Aceita "1.234,56", "1234.56", "1 234". */
export function lerCentimos(valor) {
  const decimal = textoParaDecimal(valor);
  if (decimal === null) return 0;
  return Math.round(Number.parseFloat(decimal) * 100);
}

/** Converte texto em milésimos de unidade (quantidades), com 3 casas. */
export function lerMilesimos(valor) {
  const decimal = textoParaDecimal(valor);
  if (decimal === null) return 0;
  return Math.round(Number.parseFloat(decimal) * 1000);
}

/** Agrupa milhares com ponto e usa vírgula decimal: 1234567 -> "1.234.567". */
export function agruparMilhares(inteiro) {
  const negativo = inteiro < 0;
  const digitos = String(Math.abs(inteiro));
  const partes = [];
  for (let i = digitos.length; i > 0; i -= 3) {
    partes.unshift(digitos.slice(Math.max(0, i - 3), i));
  }
  return (negativo ? '-' : '') + partes.join('.');
}

/** 123456 -> "1.234,56" */
export function formatarNumero(centimos, casasDecimais = 2) {
  const valor = Math.round(Number(centimos) || 0);
  const negativo = valor < 0;
  const absoluto = Math.abs(valor);
  let inteiro = Math.floor(absoluto / 100);
  let decimal = String(absoluto % 100).padStart(2, '0');
  if (casasDecimais === 0) {
    inteiro = Math.round(absoluto / 100);
    decimal = '';
  }
  const base = casasDecimais === 0 ? agruparMilhares(inteiro) : `${agruparMilhares(inteiro)},${decimal}`;
  return (negativo ? '-' : '') + base;
}

export const MOEDA = 'Kz';

/** 123456 -> "Kz 1.234,56" */
export function formatarKz(centimos) {
  return `${MOEDA} ${formatarNumero(centimos)}`;
}

/** 1500 (milésimos) -> "1,5" — remove zeros à direita mas mantém pelo menos 1 decimal quando necessário. */
export function formatarQuantidade(milesimos, casasDecimais = 3) {
  const valor = Math.round(Number(milesimos) || 0);
  const negativo = valor < 0;
  const absoluto = Math.abs(valor);
  const inteiro = Math.floor(absoluto / 1000);
  let decimal = String(absoluto % 1000).padStart(3, '0').slice(0, casasDecimais);
  decimal = decimal.replace(/0+$/, '');
  const base = decimal ? `${agruparMilhares(inteiro)},${decimal}` : agruparMilhares(inteiro);
  return (negativo ? '-' : '') + base;
}

/** Texto para um input de formulário: 123456 -> "1234,56" */
export function paraCampoNumero(centimos) {
  return (Math.round(Number(centimos) || 0) / 100).toFixed(2).replace('.', ',');
}

/** Texto para um input de quantidade: 1500 -> "1,5" */
export function paraCampoQuantidade(milesimos) {
  return formatarQuantidade(milesimos, 3).replace(/\./g, '');
}

/** Percentagem em pontos base (1400 = 14,00%) para texto "14%". */
export function formatarPercentagem(pontosBase) {
  const valor = (Number(pontosBase) || 0) / 100;
  return `${String(valor).replace('.', ',')}%`;
}
