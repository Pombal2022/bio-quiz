// ============================================================
// BIO QUIZ PRO v31 - Sistema de Códigos e Preços
// ============================================================

const PLANOS = {
  "PAC1-BASE":     { nome: "Pacote 1 - Base",              preco: 2000, dias: 30,  prefixo: "BASE" },
  "PAC2-COMPLETO": { nome: "Pacote 2 - Completo",          preco: 2500, dias: 30,  prefixo: "COMP" },
  "PAC3-EXAME":    { nome: "Pacote 3 - Exame",             preco: 3000, dias: 30,  prefixo: "EXAM" },
  "PAC4-MINSA":    { nome: "Pacote 4 - MINSA Completo",    preco: 3500, dias: 30,  prefixo: "MINSA" },
  "PAC5-TUDO":     { nome: "Pacote 5 - Tudo",              preco: 4000, dias: 30,  prefixo: "TUDO" },
  "PAC6-TRIM":     { nome: "Pacote 6 - Trimestral",        preco: 4500, dias: 90,  prefixo: "TRIM" },
  "PAC7-ANUAL":    { nome: "Pacote 7 - Anual / Escola",    preco: 5000, dias: 365, prefixo: "ANUAL" },
  "MINSA-ENF-M":   { nome: "MINSA Enfermagem",             preco: 2500, dias: 30,  prefixo: "ENF" },
  "MINSA-ANA-M":   { nome: "MINSA Análises Clínicas",      preco: 2500, dias: 30,  prefixo: "ANA" },
  "MINSA-MED-M":   { nome: "MINSA Carreira Médica",        preco: 3500, dias: 30,  prefixo: "MED" },
  "PRIM-M":        { nome: "Primário",                     preco: 2000, dias: 30,  prefixo: "PRIM" },
  "ICICLO-M":      { nome: "I Ciclo",                      preco: 2000, dias: 30,  prefixo: "ICIC" },
  "IICICLO-M":     { nome: "II Ciclo",                     preco: 2500, dias: 30,  prefixo: "IICI" },
  "SUP-M":         { nome: "Superior",                     preco: 3000, dias: 30,  prefixo: "SUP" }
};

function getCodigos() {
  try {
    return JSON.parse(localStorage.getItem('codigos_bioquiz') || '[]');
  } catch (e) {
    return [];
  }
}

function salvarCodigos(arr) {
  localStorage.setItem('codigos_bioquiz', JSON.stringify(arr));
}

function gerarCodigoUnico(prefixo) {
  const rand = Math.floor(1000 + Math.random() * 9000);
  const letras = Math.random().toString(36).substring(2, 5).toUpperCase();
  return (prefixo || 'BIO') + '-' + letras + rand;
}

function gerarCodigo() {
  const nome = ($('cod-nome')?.value || '').trim();
  const whats = ($('cod-whats')?.value || '').trim();
  const planoKey = $('cod-plano')?.value;

  if (!nome) {
    alert('Escreve o nome do aluno.');
    return;
  }
  if (!planoKey || !PLANOS[planoKey]) {
    alert('Escolhe um plano.');
    return;
  }

  const plano = PLANOS[planoKey];
  const agora = new Date();
  const expira = new Date(agora.getTime() + plano.dias * 24 * 60 * 60 * 1000);

  const codigo = {
    codigo: gerarCodigoUnico(plano.prefixo),
    nome: nome,
    whats: whats,
    plano: plano.nome,
    planoKey: planoKey,
    preco: plano.preco,
    criado: agora.toISOString(),
    expira: expira.toISOString(),
    ativo: true
  };

  const arr = getCodigos();
  arr.push(codigo);
  salvarCodigos(arr);

  // Mostrar resultado
  const box = $('codigo-gerado');
  if (box) {
    box.classList.remove('hidden');
    $('codigo-texto').textContent = codigo.codigo;
    $('codigo-detalhe').innerHTML = `
      <strong>${codigo.nome}</strong><br>
      ${codigo.plano} · ${codigo.preco} Kz<br>
      Válido até: ${expira.toLocaleDateString('pt-PT')}
    `;
  }

  listarCodigos();
  atualizarVendas();
}

function validarCodigo(senha) {
  if (!senha) return false;
  if (senha.toUpperCase() === 'DEMO') return true;
  const arr = getCodigos();
  const c = arr.find(x => x.codigo === senha.toUpperCase() && x.ativo);
  if (!c) return false;
  if (c.expira && new Date(c.expira) < new Date()) return false;
  return true;
}

function listarCodigos(filtro) {
  const el = $('lista-codigos');
  if (!el) return;

  let arr = getCodigos();
  const agora = new Date();

  if (filtro === 'ativo') {
    arr = arr.filter(c => c.ativo && (!c.expira || new Date(c.expira) >= agora));
  } else if (filtro === 'expirado') {
    arr = arr.filter(c => c.expira && new Date(c.expira) < agora);
  }

  if (!arr.length) {
    el.innerHTML = '<p style="color:#94a3b8;text-align:center">Nenhum código ainda.</p>';
    return;
  }

  el.innerHTML = arr.slice().reverse().map(c => {
    const expirado = c.expira && new Date(c.expira) < agora;
    const status = !c.ativo ? '🚫' : (expirado ? '⏰' : '✅');
    return `
      <div class="card" style="margin-bottom:8px;font-size:13px">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <strong>${c.codigo}</strong>
          <span>${status}</span>
        </div>
        <div style="color:#94a3b8;margin-top:4px">
          ${c.nome} · ${c.plano} · ${c.preco} Kz<br>
          Expira: ${c.expira ? new Date(c.expira).toLocaleDateString('pt-PT') : '—'}
        </div>
        <div style="margin-top:8px;display:flex;gap:6px">
          <button class="btn btn-azul" style="padding:8px;font-size:12px;margin:0" onclick="copiarTexto('${c.codigo}')">Copiar</button>
          <button class="btn btn-vermelho" style="padding:8px;font-size:12px;margin:0" onclick="apagarCodigo('${c.codigo}')">Apagar</button>
        </div>
      </div>
    `;
  }).join('');
}

function filtrarCodigos(tipo) {
  listarCodigos(tipo);
}

function apagarCodigo(cod) {
  if (!confirm('Apagar este código?')) return;
  let arr = getCodigos().filter(c => c.codigo !== cod);
  salvarCodigos(arr);
  listarCodigos();
  atualizarVendas();
}

function apagarCodigos() {
  if (!confirm('Apagar TODOS os códigos? Esta ação não pode ser desfeita.')) return;
  salvarCodigos([]);
  listarCodigos();
  atualizarVendas();
}

function atualizarVendas() {
  const arr = getCodigos();
  const total = arr.reduce((s, c) => s + (c.preco || 0), 0);
  const ativos = arr.filter(c => c.ativo && (!c.expira || new Date(c.expira) >= new Date())).length;

  ['vendas-total', 'vendas-total2'].forEach(id => {
    const el = $(id);
    if (el) el.textContent = total.toLocaleString('pt-PT') + ' Kz';
  });
  ['vendas-qtd', 'vendas-qtd2'].forEach(id => {
    const el = $(id);
    if (el) el.textContent = arr.length;
  });
  const elAtivos = $('vendas-ativos');
  if (elAtivos) elAtivos.textContent = ativos;
}

function copiarTexto(txt) {
  navigator.clipboard.writeText(txt).then(() => alert('Copiado!')).catch(() => {
    prompt('Copia manualmente:', txt);
  });
}

function copiarCodigo() {
  const t = $('codigo-texto')?.textContent;
  if (t) copiarTexto(t);
}

function enviarCodigoWhats() {
  const cod = $('codigo-texto')?.textContent;
  const detalhe = $('codigo-detalhe')?.innerText || '';
  if (!cod) return;
  const msg = encodeURIComponent(`🧬 BIO QUIZ PRO\n\nA tua senha: *${cod}*\n${detalhe}\n\nEntra em: https://pombal2022.github.io/bio-quiz/`);
  window.open('https://wa.me/244?text=' + msg, '_blank');
}

function exportarCodigos() {
  const arr = getCodigos();
  const txt = JSON.stringify(arr, null, 2);
  navigator.clipboard.writeText(txt).then(() => alert('Códigos exportados para a área de transferência!'));
}

function copiarTextoVenda() {
  const t = $('texto-venda')?.innerText || 'BIO QUIZ PRO - Estuda para MED, MINSA e MESCTI. Funciona offline. Compra tua senha no WhatsApp!';
  copiarTexto(t);
}

// Para a app cliente
window.getCodigos = getCodigos;
window.validarCodigo = validarCodigo;
