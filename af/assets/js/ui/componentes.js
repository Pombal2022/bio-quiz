/** Peças de interface reutilizadas pelas vistas. */
import { esc, icone } from './dom.js';
import { formatarData, formatarDataHora } from '../core/format.js';
import { ESTADO } from '../data/repositorio.js';

const ROTULOS_TIPO = {
  'nota-credito': 'Nota de crédito',
  recibo: 'Recibo',
  orcamento: 'Orçamento',
};

export function seloTipo(tipo) {
  const rotulo = ROTULOS_TIPO[tipo];
  return rotulo ? `<span class="selo selo--tipo">${rotulo}</span>` : '';
}

export function seloEstado(estado) {
  if (estado === ESTADO.EMITIDA) return '<span class="selo selo--emitida">Emitida</span>';
  if (estado === ESTADO.ANULADA) return '<span class="selo selo--anulada">Anulada</span>';
  return '<span class="selo selo--rascunho">Rascunho</span>';
}

export function cabecalhoVista({ titulo, descricao = '', acoes = '' }) {
  return `
    <div class="cabecalho-vista">
      <div>
        <h1 class="cabecalho-vista__titulo">${esc(titulo)}</h1>
        ${descricao ? `<p class="cabecalho-vista__descricao">${descricao}</p>` : ''}
      </div>
      ${acoes ? `<div class="cabecalho-vista__acoes">${acoes}</div>` : ''}
    </div>
  `;
}

export function cartao({ titulo = '', descricao = '', corpo = '', rodape = '', accoes = '', atributos = '' }) {
  return `
    <section class="cartao" ${atributos}>
      ${titulo ? `<header class="cartao__cabecalho"><div><h2 class="cartao__titulo">${esc(titulo)}</h2>${descricao ? `<p class="cartao__descricao">${esc(descricao)}</p>` : ''}</div>${accoes}</header>` : ''}
      <div class="cartao__corpo">${corpo}</div>
      ${rodape ? `<footer class="cartao__rodape">${rodape}</footer>` : ''}
    </section>
  `;
}

export function vazio({ iconeNome = 'info', titulo, texto = '', acao = '' }) {
  return `
    <div class="vazio">
      ${icone(iconeNome)}
      <p class="vazio__titulo">${esc(titulo)}</p>
      ${texto ? `<p class="vazio__texto">${esc(texto)}</p>` : ''}
      ${acao}
    </div>
  `;
}

export function aviso(tipo, conteudo, { aoVivo = false } = {}) {
  const simbolo = tipo === 'erro' ? 'alerta' : tipo === 'atencao' ? 'alerta' : 'info';
  return `<div class="aviso aviso--${tipo}" ${aoVivo ? 'role="alert"' : ''}>${icone(simbolo)}<div>${conteudo}</div></div>`;
}

export function kpi({ rotulo, valor, nota = '', destaque = false }) {
  return `
    <div class="kpi ${destaque ? 'kpi--destaque' : ''}">
      <p class="kpi__rotulo">${esc(rotulo)}</p>
      <p class="kpi__valor">${esc(valor)}</p>
      ${nota ? `<p class="kpi__nota">${nota}</p>` : ''}
    </div>
  `;
}

/** Linha de uma lista de facturas. */
const SELOS_PAGAMENTO = {
  paga: { rotulo: 'Paga', classe: 'selo--paga' },
  parcial: { rotulo: 'Parcial', classe: 'selo--parcial' },
  'parcial-vencida': { rotulo: 'Parcial vencida', classe: 'selo--vencida' },
  pendente: { rotulo: 'Pendente', classe: 'selo--pendente' },
  vencida: { rotulo: 'Vencida', classe: 'selo--vencida' },
};

export function seloPagamento(estado) {
  const selo = SELOS_PAGAMENTO[estado];
  if (!selo) return '';
  return `<span class="selo ${selo.classe}">${selo.rotulo}</span>`;
}

export function linhaFactura(fatura, valorFormatado, pagamento = null) {
  const cancelada = fatura.estado === ESTADO.ANULADA;
  return `
    <a class="linha-lista" href="#/facturas/${esc(fatura.id)}">
      <div class="linha-lista__principal">
        <div class="linha-lista__titulo">
          <span>${esc(fatura.numero || 'Rascunho')}</span>
          ${seloEstado(fatura.estado)}
          ${seloTipo(fatura.tipo)}
          ${pagamento && fatura.estado === ESTADO.EMITIDA ? seloPagamento(pagamento.estado) : ''}
        </div>
        <div class="linha-lista__meta">
          <span>${esc(fatura.cliente?.nome || 'Sem cliente')}</span>
          <span>${formatarData(fatura.dataEmissao)}</span>
        </div>
      </div>
      <div class="linha-lista__valor ${cancelada ? 'muted' : ''}">
        ${esc(valorFormatado)}
        <small>${fatura.estado === ESTADO.RASCUNHO ? 'por emitir' : cancelada ? 'anulada' : 'total'}</small>
      </div>
    </a>
  `;
}

export function migalhas(itens = []) {
  return `<nav class="migalhas" aria-label="Navegação">${itens
    .map((item, indice) => {
      const sep = indice > 0 ? '<span aria-hidden="true">/</span>' : '';
      return item.href
        ? `${sep}<a href="${esc(item.href)}">${esc(item.rotulo)}</a>`
        : `${sep}<span>${esc(item.rotulo)}</span>`;
    })
    .join('')}</nav>`;
}

export function linhaAuditoria(entrada) {
  return `
    <div class="linha-lista" style="cursor: default;">
      <div class="linha-lista__principal">
        <div class="linha-lista__titulo">${esc(entrada.resumo)}</div>
        <div class="linha-lista__meta">
          <span>${esc(entrada.tipo)}</span>
          <span>${formatarDataHora(entrada.em)}</span>
        </div>
      </div>
    </div>
  `;
}
