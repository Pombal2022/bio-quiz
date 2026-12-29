/**
 * Numeração de documentos.
 *
 * Regras implementadas no MVP (controlos internos, não certificação):
 *  - a sequência é contínua, cronológica, por série e por ano económico;
 *  - o número só é atribuído no momento da emissão (rascunhos não consomem números);
 *  - um número consumido nunca é reutilizado, mesmo que o documento seja anulado;
 *  - a série e o ano fazem parte do número (ex.: FT/2026/0001).
 */

export const LARGURA_MINIMA = 3;
export const LARGURA_MAXIMA = 8;

export function normalizarCodigoSerie(codigo) {
  return String(codigo || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 8);
}

export function normalizarLargura(largura) {
  const valor = Math.round(Number(largura) || 4);
  return Math.min(LARGURA_MAXIMA, Math.max(LARGURA_MINIMA, valor));
}

export function anoDe(dataIso) {
  const data = dataIso ? new Date(dataIso) : new Date();
  const ano = Number.isNaN(data.getTime()) ? new Date().getFullYear() : data.getFullYear();
  return ano;
}

/** Formata o número de um documento: FT + 2026 + 1 (largura 4) => "FT/2026/0001". */
export function formatarNumeroDocumento({ codigo, ano, sequencia, largura = 4 }) {
  const prefixo = normalizarCodigoSerie(codigo) || 'FT';
  const anoNum = Math.max(2000, Math.round(Number(ano) || new Date().getFullYear()));
  const seq = Math.max(1, Math.round(Number(sequencia) || 1));
  return `${prefixo}/${anoNum}/${String(seq).padStart(normalizarLargura(largura), '0')}`;
}

/**
 * Dado o contador guardado para uma série, devolve a sequência que seria
 * atribuída a um documento emitido no ano indicado.
 *
 * O contador tem a forma { ano, ultimaSequencia }. Quando o ano muda, a
 * sequência recomeça em 1 (novo exercício), sem reutilizar números antigos.
 */
export function proximaSequencia(contador, ano) {
  if (!contador || contador.ano !== ano) return 1;
  return Math.max(0, Math.round(Number(contador.ultimaSequencia) || 0)) + 1;
}

export function contadorDepoisDeEmitir(contadorAnterior, ano, sequencia) {
  return { ano, ultimaSequencia: Math.max(Number(contadorAnterior?.ultimaSequencia) || 0, sequencia) };
}

/**
 * Verifica a integridade da sequência de uma série/ano.
 * Devolve { ok, emFalta: [...], duplicados: [...] }.
 */
export function auditarSequencia(numeros) {
  const ordenados = [...numeros].sort((a, b) => a - b);
  const duplicados = [];
  const emFalta = [];
  for (let i = 0; i < ordenados.length; i += 1) {
    if (i > 0 && ordenados[i] === ordenados[i - 1]) duplicados.push(ordenados[i]);
    if (i > 0 && ordenados[i] > ordenados[i - 1] + 1) {
      for (let n = ordenados[i - 1] + 1; n < ordenados[i]; n += 1) emFalta.push(n);
    }
  }
  return { ok: duplicados.length === 0 && emFalta.length === 0, emFalta, duplicados };
}
