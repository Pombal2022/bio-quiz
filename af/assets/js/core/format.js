/** Utilitários de data, texto e identificadores. Sem dependências. */

const FUSO = 'Africa/Luanda';

export function novoId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Data de hoje no formato YYYY-MM-DD (fuso de Angola). */
export function hojeIso(data = new Date()) {
  const partes = new Intl.DateTimeFormat('sv-SE', {
    timeZone: FUSO,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(data);
  return partes;
}

export function agoraIso(data = new Date()) {
  return data.toISOString();
}

/** "2026-03-05" -> "05/03/2026" (sem deslocar o dia por causa do fuso). */
export function formatarData(iso) {
  if (!iso) return '—';
  const correspondencia = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso));
  if (correspondencia) {
    const [, ano, mes, dia] = correspondencia;
    return `${dia}/${mes}/${ano}`;
  }
  const data = new Date(iso);
  if (Number.isNaN(data.getTime())) return '—';
  return new Intl.DateTimeFormat('pt-PT', { timeZone: FUSO, day: '2-digit', month: '2-digit', year: 'numeric' }).format(data);
}

export function formatarDataHora(iso) {
  if (!iso) return '—';
  const data = new Date(iso);
  if (Number.isNaN(data.getTime())) return '—';
  return new Intl.DateTimeFormat('pt-PT', {
    timeZone: FUSO,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(data);
}

export function formatarHora(iso) {
  const data = new Date(iso);
  if (Number.isNaN(data.getTime())) return '—';
  return new Intl.DateTimeFormat('pt-PT', { timeZone: FUSO, hour: '2-digit', minute: '2-digit' }).format(data);
}

export function adicionarDias(dataIso, dias) {
  const correspondencia = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(dataIso));
  const base = correspondencia
    ? new Date(Date.UTC(Number(correspondencia[1]), Number(correspondencia[2]) - 1, Number(correspondencia[3])))
    : new Date();
  base.setUTCDate(base.getUTCDate() + Math.round(Number(dias) || 0));
  return base.toISOString().slice(0, 10);
}

const PALAVRAS_IGNORADAS = new Set([
  'lda', 'lda.', 'limitada', 'sa', 's.a.', 's.a', 'unipessoal', 'e', 'de', 'da', 'do', 'das', 'dos', '&',
]);

export function iniciais(nome) {
  const partes = String(nome || '')
    .replace(/[.,]/g, '')
    .trim()
    .split(/\s+/)
    .filter((p) => p.length > 1 && !PALAVRAS_IGNORADAS.has(p.toLowerCase()));
  const escolhidas = partes.slice(0, 2);
  return escolhidas
    .map((p) => p[0] || '')
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function normalizarPesquisa(texto) {
  return String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function primeiroDiaDoMes(iso = hojeIso()) {
  return `${iso.slice(0, 7)}-01`;
}

export function mesDe(iso) {
  return String(iso || '').slice(0, 7);
}
