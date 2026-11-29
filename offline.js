// ============================================================
// BIO QUIZ PRO v31 - Modo Offline + PWA
// ============================================================

(function () {
  function mostrarStatus() {
    let el = document.getElementById('status-net');
    if (!el) return;

    if (navigator.onLine) {
      el.style.background = '#14532d';
      el.textContent = '🟢 Online';
      el.classList.remove('hidden');
      setTimeout(() => { el.classList.add('hidden'); }, 2500);
      guardarPerguntasOffline();
    } else {
      el.style.background = '#92400e';
      el.textContent = '🟠 Offline — a usar perguntas guardadas';
      el.classList.remove('hidden');
    }
  }

  function guardarPerguntasOffline() {
    try {
      if (typeof getBanco === 'function') {
        const todas = getBanco();
        if (todas && todas.length) {
          localStorage.setItem('bancoOffline', JSON.stringify(todas));
          localStorage.setItem('bancoOfflineData', new Date().toISOString());
        }
      }
    } catch (e) {}
  }

  function carregarOffline() {
    try {
      const salvo = localStorage.getItem('bancoOffline');
      if (salvo) {
        const lista = JSON.parse(salvo);
        if (lista.length) {
          window._bancoOffline = lista;
        }
      }
    } catch (e) {}
  }

  function guardarProgresso(nome, pontos) {
    try {
      let hist = JSON.parse(localStorage.getItem('historicoOffline') || '[]');
      hist.push({
        nome,
        pontos,
        data: new Date().toISOString(),
        online: navigator.onLine
      });
      localStorage.setItem('historicoOffline', JSON.stringify(hist.slice(-50)));
    } catch (e) {}
  }

  window.guardarProgresso = guardarProgresso;
  window.guardarPerguntasOffline = guardarPerguntasOffline;

  window.addEventListener('online', mostrarStatus);
  window.addEventListener('offline', mostrarStatus);

  document.addEventListener('DOMContentLoaded', () => {
    carregarOffline();

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./service-worker.js')
        .then(() => console.log('SW registado'))
        .catch(() => {});
    }

    mostrarStatus();
    // Guarda periodicamente
    setInterval(guardarPerguntasOffline, 15000);
  });
})();
