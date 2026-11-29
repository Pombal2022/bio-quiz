// ============================================================
// BIO QUIZ PRO v31 - Lógica principal melhorada
// ============================================================

let nivelAtual = 1;
let perguntasAtuais = [];
let idx = 0;
let pontos = 0;
let acertos = 0;
let timer = null;
let tempoRest = 30;
let erradas = [];
let planoSel = '';
let streak = 0;
let maxStreak = 0;

// ---------- UTIL ----------
function $(id) { return document.getElementById(id); }
function show(id) {
  ['tela-inicio','tela-selecao','tela-quiz','tela-fim','tela-revisao'].forEach(t => {
    const el = $(t);
    if (el) el.classList.toggle('hidden', t !== id);
  });
}
function opt(sel, txt, val) {
  const o = document.createElement('option');
  o.textContent = txt;
  o.value = val !== undefined ? val : txt;
  sel.appendChild(o);
  return o;
}

// ---------- SELEÇÃO ----------
function encherSelects() {
  const sc = $('sel-ciclo');
  if (!sc) return;
  sc.innerHTML = '';
  opt(sc, 'Todos os ciclos', 'Todos');
  Object.keys(MAPA || {}).forEach(c => opt(sc, c));
  mudarCiclo();
}

function mudarCiclo() {
  const ciclo = $('sel-ciclo').value;
  const sa = $('sel-area');
  sa.innerHTML = '';
  if (ciclo === 'Todos') {
    opt(sa, 'Todas', 'Todas');
  } else {
    opt(sa, 'Todas as áreas', 'Todas');
    Object.keys(MAPA[ciclo] || {}).forEach(a => opt(sa, a));
  }
  mudarArea();
}

function mudarArea() {
  const ciclo = $('sel-ciclo').value;
  const area = $('sel-area').value;
  const sd = $('sel-disc');
  sd.innerHTML = '';
  if (ciclo === 'Todos' || area === 'Todas') {
    opt(sd, 'Todas', 'Todas');
  } else {
    opt(sd, 'Todas as disciplinas', 'Todas');
    (MAPA[ciclo]?.[area] || []).forEach(d => opt(sd, d));
  }
  atualizarInfo();
}

function escolherNivel(n) {
  nivelAtual = n;
  document.querySelectorAll('.nivel-btn').forEach(b => {
    b.classList.toggle('ativo', Number(b.dataset.n) === n);
  });
  atualizarInfo();
}

function atualizarInfo() {
  const ciclo = $('sel-ciclo')?.value || 'Todos';
  const area  = $('sel-area')?.value || 'Todas';
  const disc  = $('sel-disc')?.value || 'Todas';
  const total = getBanco().filter(p =>
    (ciclo === 'Todos' || p.ciclo === ciclo) &&
    (area === 'Todas' || p.area === area) &&
    (disc === 'Todas' || p.disc === disc) &&
    p.nivel === nivelAtual
  ).length;
  const el = $('info-sel');
  if (el) {
    el.innerHTML = total > 0
      ? `📚 <strong>${total}</strong> perguntas disponíveis neste filtro (Nível ${nivelAtual})`
      : `⚠️ Nenhuma pergunta encontrada com estes filtros.`;
  }
}

// ---------- LOGIN / CÓDIGO ----------
function validarCodigo(senha) {
  if (!senha) return false;
  if (senha === 'DEMO') return true;
  try {
    const arr = getCodigos();
    const c = arr.find(x => x.codigo === senha && x.ativo);
    if (!c) return false;
    if (c.expira && new Date(c.expira) < new Date()) return false;
    return true;
  } catch (e) {
    return false;
  }
}

function comecar() {
  const nome = ($('nome').value || '').trim();
  const senha = ($('codigo-acesso').value || '').trim().toUpperCase();
  const msg = $('codigo-msg');

  if (!nome) {
    msg.textContent = 'Escreve o teu nome.';
    return;
  }
  if (!senha) {
    msg.textContent = 'Escreve a tua senha / código.';
    return;
  }
  if (!validarCodigo(senha)) {
    msg.textContent = 'Senha inválida ou expirada.';
    return;
  }

  msg.textContent = '';
  localStorage.setItem('aluno_nome', nome);
  localStorage.setItem('aluno_senha', senha);
  show('tela-selecao');
  encherSelects();
}

// ---------- QUIZ ----------
function iniciarQuiz() {
  const ciclo = $('sel-ciclo').value;
  const area  = $('sel-area').value;
  const disc  = $('sel-disc').value;
  const qtd   = parseInt($('sel-qtd').value) || 15;

  let lista = getBanco().filter(p =>
    (ciclo === 'Todos' || p.ciclo === ciclo) &&
    (area === 'Todas' || p.area === area) &&
    (disc === 'Todas' || p.disc === disc) &&
    p.nivel === nivelAtual
  );

  if (lista.length === 0) {
    alert('Não existem perguntas com estes filtros. Escolhe outro nível ou disciplina.');
    return;
  }

  // Embaralhar e cortar
  lista = lista.sort(() => Math.random() - 0.5).slice(0, Math.min(qtd, lista.length));

  perguntasAtuais = lista;
  idx = 0;
  pontos = 0;
  acertos = 0;
  erradas = [];
  streak = 0;
  maxStreak = 0;

  show('tela-quiz');
  mostrarPergunta();
}

function mostrarPergunta() {
  if (idx >= perguntasAtuais.length) {
    fim();
    return;
  }

  const p = perguntasAtuais[idx];
  const total = perguntasAtuais.length;

  $('contador').textContent = `${idx + 1} / ${total}`;
  $('pontos-live').innerHTML = `<strong>${pontos}</strong> pts`;
  $('prog-bar').style.width = ((idx / total) * 100) + '%';
  $('cab-q').textContent = `${p.disc || ''} · Nível ${p.nivel}`;
  $('pergunta-texto').textContent = p.q;

  const box = $('opcoes-box');
  box.innerHTML = '';
  (p.o || []).forEach((op, i) => {
    const b = document.createElement('button');
    b.className = 'opcao';
    b.textContent = String.fromCharCode(65 + i) + ')  ' + op;
    b.onclick = () => responder(i, b);
    box.appendChild(b);
  });

  $('exp-box').classList.add('hidden');
  $('btn-proxima').classList.add('hidden');

  tempoRest = 30;
  $('tempo').textContent = '⏰ 30s';
  clearInterval(timer);
  timer = setInterval(() => {
    tempoRest--;
    $('tempo').textContent = '⏰ ' + tempoRest + 's';
    if (tempoRest <= 0) {
      clearInterval(timer);
      responder(-1, null);
    }
  }, 1000);
}

function responder(escolha, btn) {
  clearInterval(timer);
  const p = perguntasAtuais[idx];
  const opcoes = document.querySelectorAll('#opcoes-box .opcao');

  opcoes.forEach((b, j) => {
    b.disabled = true;
    if (j === p.c) b.classList.add('certa');
    else if (j === escolha) b.classList.add('errada');
  });

  const acertou = escolha === p.c;
  if (acertou) {
    pontos += 10;
    acertos++;
    streak++;
    if (streak > maxStreak) maxStreak = streak;
  } else {
    streak = 0;
    erradas.push({
      pergunta: p.q,
      certa: p.o[p.c],
      tua: escolha >= 0 ? p.o[escolha] : '(tempo esgotado)',
      explicacao: p.e || ''
    });
  }

  $('pontos-live').innerHTML = `<strong>${pontos}</strong> pts`;

  const exp = $('exp-box');
  exp.classList.remove('hidden');
  exp.innerHTML = (acertou
    ? '✅ <strong>Certa!</strong> +10 pts'
    : '❌ <strong>Errada.</strong> Resposta certa: <strong>' + String.fromCharCode(65 + p.c) + ') ' + p.o[p.c] + '</strong>')
    + (p.e ? '<br><br>💡 ' + p.e : '');

  $('btn-proxima').classList.remove('hidden');
}

function proxima() {
  idx++;
  if (idx >= perguntasAtuais.length) fim();
  else mostrarPergunta();
}

function fim() {
  clearInterval(timer);
  $('prog-bar').style.width = '100%';
  show('tela-fim');

  const total = perguntasAtuais.length;
  const perc = total ? Math.round((acertos / total) * 100) : 0;
  const nome = localStorage.getItem('aluno_nome') || 'Aluno';

  let emoji = '💪';
  let msg = 'Continua a treinar!';
  if (perc >= 90) { emoji = '🏆'; msg = 'Excelente! Estás pronto para o exame!'; }
  else if (perc >= 70) { emoji = '🔥'; msg = 'Muito bom! Quase lá!'; }
  else if (perc >= 50) { emoji = '👍'; msg = 'Bom trabalho. Revisa as erradas.'; }

  $('resultado-final').innerHTML = `
    <div class="resultado-grande">${emoji}</div>
    <h2 style="text-align:center;margin-bottom:4px">${nome}</h2>
    <p style="text-align:center;color:var(--muted);margin-bottom:16px">${msg}</p>
    <div class="stats-grid">
      <div class="stat-card"><div class="num" style="color:var(--green)">${pontos}</div><div class="label">Pontos</div></div>
      <div class="stat-card"><div class="num">${perc}%</div><div class="label">Precisão</div></div>
      <div class="stat-card"><div class="num">${acertos}/${total}</div><div class="label">Acertos</div></div>
      <div class="stat-card"><div class="num" style="color:var(--orange)">${maxStreak}</div><div class="label">Melhor Streak</div></div>
    </div>
    ${erradas.length ? `<p style="text-align:center;color:var(--muted);font-size:13px;margin-top:8px">${erradas.length} pergunta(s) errada(s) — podes rever abaixo</p>` : ''}
  `;

  // Ranking local
  try {
    let ranking = JSON.parse(localStorage.getItem('rankingBio') || '[]');
    ranking.push({ nome, pontos, perc, data: new Date().toLocaleDateString('pt-PT') });
    ranking.sort((a, b) => b.pontos - a.pontos);
    ranking = ranking.slice(0, 30);
    localStorage.setItem('rankingBio', JSON.stringify(ranking));
  } catch (e) {}

  if (typeof guardarProgresso === 'function') {
    guardarProgresso(nome, pontos);
  }
}

function revisarErradas() {
  if (!erradas.length) {
    alert('Não erraste nenhuma! 🎉');
    return;
  }
  show('tela-revisao');
  const box = $('lista-erradas');
  box.innerHTML = erradas.map((e, i) => `
    <div class="card" style="margin-bottom:12px">
      <div style="font-size:12px;color:var(--muted);margin-bottom:6px">#${i + 1}</div>
      <div style="font-weight:600;margin-bottom:8px">${e.pergunta}</div>
      <div style="color:var(--red);font-size:14px;margin-bottom:4px">Tua resposta: ${e.tua}</div>
      <div style="color:var(--green);font-size:14px;margin-bottom:8px">Certa: ${e.certa}</div>
      ${e.explicacao ? `<div style="font-size:13px;color:var(--muted);border-top:1px solid var(--border);padding-top:8px">💡 ${e.explicacao}</div>` : ''}
    </div>
  `).join('');
}

function voltarFim() { show('tela-fim'); }
function jogarOutraVez() { show('tela-selecao'); atualizarInfo(); }
function voltarInicio() { show('tela-inicio'); }

function comprarWhatsApp() {
  const msg = encodeURIComponent('Olá! Quero comprar BIO QUIZ PRO. Qual o melhor plano para mim?');
  window.open('https://wa.me/244931323434?text=' + msg, '_blank');
}

// ---------- INIT ----------
window.addEventListener('DOMContentLoaded', () => {
  encherSelects();
  // Pré-preencher nome se já existir
  const nomeSalvo = localStorage.getItem('aluno_nome');
  if (nomeSalvo && $('nome')) $('nome').value = nomeSalvo;
});
