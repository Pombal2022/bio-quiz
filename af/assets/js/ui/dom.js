/** Utilitários de DOM, ícones, notificações e diálogos. */

export function esc(valor) {
  return String(valor ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Cria um elemento a partir de uma string HTML (um único elemento raiz). */
export function criar(html) {
  const modelo = document.createElement('template');
  modelo.innerHTML = String(html).trim();
  return modelo.content.firstElementChild;
}

const CAMINHOS = {
  inicio: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
  factura: '<path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
  cliente: '<circle cx="9" cy="8" r="3.2"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.2a3 3 0 0 1 0 5.6"/><path d="M17.5 14.2A6 6 0 0 1 21.5 20"/>',
  artigo: '<path d="m12 2 9 5v10l-9 5-9-5V7z"/><path d="m3 7 9 5 9-5"/><path d="M12 12v10"/>',
  definicoes: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  auditoria: '<path d="M12 2 4 5.5v6c0 5 3.4 8.6 8 10.5 4.6-1.9 8-5.5 8-10.5v-6z"/><path d="m9 12 2 2 4-4"/>',
  ajuda: '<circle cx="12" cy="12" r="9.5"/><path d="M9.3 9a2.8 2.8 0 0 1 5.4 1c0 1.8-2.7 2.2-2.7 4"/><path d="M12 17.5h.01"/>',
  mais: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>',
  adicionar: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  lupa: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  descarregar: '<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>',
  imprimir: '<path d="M7 8V3h10v5"/><rect x="3.5" y="8" width="17" height="8" rx="2"/><path d="M7 16h10v5H7z"/>',
  anular: '<circle cx="12" cy="12" r="9.5"/><path d="m6 6 12 12"/>',
  duplicar: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H5.5A2.5 2.5 0 0 0 3 5.5v7A2.5 2.5 0 0 0 5.5 15"/>',
  editar: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  apagar: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v5"/><path d="M14 11v5"/>',
  alerta: '<path d="M10.3 3.9 2.5 17.5A2 2 0 0 0 4.2 20.5h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 16.5h.01"/>',
  info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6"/><path d="M12 7.5h.01"/>',
  verificado: '<path d="m4 12 5 5L20 6"/>',
  voltar: '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
  copia: '<path d="M4 7V5.5A2.5 2.5 0 0 1 6.5 3H8"/><path d="M20 17v1.5a2.5 2.5 0 0 1-2.5 2.5H16"/><rect x="8" y="8" width="10" height="10" rx="2"/><path d="M4 11v6"/><path d="M11 4h6"/>',
  sair: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 17l-5-5 5-5"/><path d="M5 12h11"/>',
  guardar: '<path d="M5 3h11l4 4v14H5z"/><path d="M8 3v6h8V3"/><path d="M8 14h8v7H8z"/>',
  relatorio: '<path d="M4 4v16h16"/><rect x="7.5" y="12" width="3" height="5" rx="0.8"/><rect x="12.5" y="8.5" width="3" height="8.5" rx="0.8"/><rect x="17.5" y="4.5" width="3" height="12.5" rx="0.8"/>',
  reiniciar: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
};

export function icone(nome, classe = '') {
  const caminho = CAMINHOS[nome] || CAMINHOS.info;
  return `<svg class="${classe}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${caminho}</svg>`;
}

/* ------------------------------------------------------------------- notificações */

export function notificar(mensagem, tipo = 'info', duracao = 4200) {
  const zona = document.getElementById('notificacoes');
  if (!zona) return;
  const classes = tipo === 'erro' ? 'toast toast--erro' : tipo === 'sucesso' ? 'toast toast--sucesso' : 'toast';
  const simbolo = tipo === 'erro' ? 'alerta' : tipo === 'sucesso' ? 'verificado' : 'info';
  const elemento = criar(`<div class="${classes}" role="status">${icone(simbolo)}<span>${esc(mensagem)}</span></div>`);
  zona.appendChild(elemento);
  const remover = () => {
    elemento.style.opacity = '0';
    elemento.style.transform = 'translateY(6px)';
    elemento.style.transition = 'opacity 160ms ease, transform 160ms ease';
    setTimeout(() => elemento.remove(), 180);
  };
  const temporizador = setTimeout(remover, duracao);
  elemento.addEventListener('click', () => {
    clearTimeout(temporizador);
    remover();
  });
}

/* ----------------------------------------------------------------------- diálogos */

/**
 * Abre um diálogo modal.
 * @param {{titulo:string, descricao?:string, corpo:string, acoes?:Array, largo?:boolean, aoFechar?:Function}} opcoes
 */
export function abrirDialogo({ titulo, descricao = '', corpo = '', acoes = [], largo = false, aoFechar = null }) {
  const dialogo = document.createElement('dialog');
  if (largo) dialogo.className = 'dialogo--largo';
  const botoes = acoes
    .map((acao, indice) => {
      const classe = acao.tipo === 'perigo' ? 'botao botao--perigo' : acao.tipo === 'primario' ? 'botao' : 'botao botao--secundario';
      return `<button type="button" class="${classe}" data-acao="${indice}">${acao.icone ? icone(acao.icone) : ''}${esc(acao.rotulo)}</button>`;
    })
    .join('');
  dialogo.innerHTML = `
    <div class="dialogo__cabecalho">
      <h2 class="dialogo__titulo">${esc(titulo)}</h2>
      ${descricao ? `<p class="dialogo__descricao">${esc(descricao)}</p>` : ''}
    </div>
    <div class="dialogo__corpo">${corpo}</div>
    ${botoes ? `<div class="dialogo__acoes">${botoes}</div>` : ''}
  `;
  document.body.appendChild(dialogo);

  const fechar = (resultado = null) => {
    dialogo.close();
    dialogo.remove();
    if (aoFechar) aoFechar(resultado);
  };

  dialogo.addEventListener('click', (evento) => {
    const botao = evento.target.closest('[data-acao]');
    if (!botao) {
      // Clique no backdrop (fora do conteúdo) fecha.
      if (evento.target === dialogo) fechar(null);
      return;
    }
    const acao = acoes[Number(botao.dataset.acao)];
    if (!acao) return;
    if (acao.accao) {
      const resultado = acao.accao({ dialogo, corpo: dialogo.querySelector('.dialogo__corpo'), fechar });
      if (resultado === false) return;
    }
    if (acao.fechar !== false) fechar(acao.valor ?? true);
  });

  dialogo.addEventListener('cancel', (evento) => {
    evento.preventDefault();
    fechar(null);
  });

  dialogo.showModal();
  const primeiroCampo = dialogo.querySelector('input, select, textarea');
  if (primeiroCampo) setTimeout(() => primeiroCampo.focus(), 40);
  return { dialogo, fechar, corpo: dialogo.querySelector('.dialogo__corpo') };
}

export function confirmarAcao({ titulo, mensagem, textoConfirmar = 'Confirmar', perigo = true, textoCancelar = 'Cancelar' }) {
  return new Promise((resolve) => {
    abrirDialogo({
      titulo,
      corpo: `<p class="limitado">${esc(mensagem)}</p>`,
      acoes: [
        { rotulo: textoCancelar, accao: () => resolve(false) },
        { rotulo: textoConfirmar, tipo: perigo ? 'perigo' : 'primario', accao: () => resolve(true) },
      ],
      aoFechar: (resultado) => {
        if (resultado === null) resolve(false);
      },
    });
  });
}

/* ------------------------------------------------------------------- ficheiros */

export function descarregarFicheiro(conteudo, nome, tipo = 'application/octet-stream') {
  const blob = conteudo instanceof Blob ? conteudo : new Blob([conteudo], { type: tipo });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = nome;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export async function abrirPdfEmNovaJanela(bytes) {
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const janela = window.open(url, '_blank', 'noopener');
  if (!janela) {
    URL.revokeObjectURL(url);
    notificar('O navegador bloqueou a nova janela. Use «Descarregar PDF».', 'erro');
    return false;
  }
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  return true;
}

export async function copiarTexto(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    notificar('Copiado.', 'sucesso', 2000);
  } catch {
    notificar('Não foi possível copiar automaticamente.', 'erro');
  }
}

/* -------------------------------------------------------------- formulários simples */

/** Lê os campos [data-campo] de um formulário para um objecto. */
export function lerCampos(raiz) {
  const dados = {};
  raiz.querySelectorAll('[data-campo]').forEach((campo) => {
    const chave = campo.dataset.campo;
    if (campo.type === 'checkbox') dados[chave] = campo.checked;
    else dados[chave] = campo.value;
  });
  return dados;
}

export function campo({ rotulo, nome, valor = '', tipo = 'text', ajuda = '', placeholder = '', obrigatorio = false, opcoes = null, atributos = '' }) {
  const id = `campo-${nome}-${Math.random().toString(36).slice(2, 8)}`;
  const comum = `id="${id}" name="${esc(nome)}" data-campo="${esc(nome)}" ${obrigatorio ? 'required' : ''} ${atributos}`;
  let controlo;
  if (opcoes) {
    controlo = `<select class="seleccao" ${comum}>${opcoes
      .map((o) => `<option value="${esc(o.valor)}" ${String(o.valor) === String(valor) ? 'selected' : ''}>${esc(o.rotulo)}</option>`)
      .join('')}</select>`;
  } else if (tipo === 'textarea') {
    controlo = `<textarea class="area-texto" ${comum} placeholder="${esc(placeholder)}">${esc(valor)}</textarea>`;
  } else {
    controlo = `<input class="entrada" type="${tipo}" value="${esc(valor)}" placeholder="${esc(placeholder)}" ${comum} />`;
  }
  return `
    <div class="campo">
      <label class="campo__rotulo" for="${id}">${esc(rotulo)}</label>
      ${controlo}
      ${ajuda ? `<span class="campo__ajuda">${esc(ajuda)}</span>` : ''}
    </div>
  `;
}

/** Mostra erros de validação num contentor, marcando os campos. */
export function mostrarProblemas(contentor, problemas = []) {
  contentor.querySelectorAll('.campo__erro').forEach((n) => n.remove());
  contentor.querySelectorAll('[aria-invalid]').forEach((n) => n.removeAttribute('aria-invalid'));
  const erros = problemas.filter((p) => p.nivel === 'erro');
  const avisos = problemas.filter((p) => p.nivel === 'aviso');
  for (const problema of [...erros, ...avisos]) {
    if (!problema.campo) continue;
    const alvo = contentor.querySelector(`[data-campo="${problema.campo}"]`);
    if (alvo) {
      if (problema.nivel === 'erro') alvo.setAttribute('aria-invalid', 'true');
      const nota = document.createElement('span');
      nota.className = 'campo__erro';
      nota.textContent = problema.mensagem;
      alvo.closest('.campo')?.appendChild(nota);
    }
  }
  return { erros, avisos };
}
