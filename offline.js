// offline.js v28 COMPLETO - Offline + Atualiza quando online
(function(){
  function mostrarStatus(){
    let el = document.getElementById('status-net');
    if(!el){
      el = document.createElement('div');
      el.id = 'status-net';
      el.style.cssText = 'position:fixed;top:0;left:0;right:0;padding:6px;text-align:center;font-size:13px;font-weight:bold;z-index:9999';
      document.body.prepend(el);
    }
    if(navigator.onLine){
      el.style.background = '#14532d';
      el.textContent = '🟢 Online - A atualizar perguntas...';
      setTimeout(()=>{ el.style.display='none'; }, 3000);
      sincronizar();
    } else {
      el.style.display = 'block';
      el.style.background = '#92400e';
      el.textContent = '🟠 Offline - A jogar com perguntas guardadas. Vai atualizar quando houver internet.';
    }
  }
  function guardarPerguntasOffline(){
    try{
      if(typeof getBanco === 'function'){
        let todas = getBanco();
        if(todas && todas.length){
          localStorage.setItem('bancoOffline', JSON.stringify(todas));
          localStorage.setItem('bancoOfflineData', new Date().toISOString());
        }
      }
    }catch(e){}
  }
  function carregarOffline(){
    try{
      let salvo = localStorage.getItem('bancoOffline');
      if(salvo){
        let lista = JSON.parse(salvo);
        if(lista.length && typeof minhasPerguntas !== 'undefined' && minhasPerguntas.length === 0){
          window._bancoOffline = lista;
        }
      }
    }catch(e){}
  }
  let aSincronizar = false;
  function sincronizar(){
    if(aSincronizar) return;
    aSincronizar = true;
    fetch('./perguntas.js?v=' + Date.now(), {cache:'reload'}).catch(()=>{});
    fetch('./app.js?v=' + Date.now(), {cache:'reload'}).catch(()=>{});
    guardarPerguntasOffline();
    setTimeout(()=>{ aSincronizar = false; }, 10000);
  }
  function guardarProgresso(nome, pontos){
    try{
      let hist = JSON.parse(localStorage.getItem('historicoOffline') || '[]');
      hist.push({nome: nome, pontos: pontos, data: new Date().toISOString(), online: navigator.onLine});
      localStorage.setItem('historicoOffline', JSON.stringify(hist.slice(-50)));
    }catch(e){}
  }
  window.guardarProgresso = guardarProgresso;
  window.guardarPerguntasOffline = guardarPerguntasOffline;
  window.addEventListener('online', mostrarStatus);
  window.addEventListener('offline', mostrarStatus);
  document.addEventListener('DOMContentLoaded', ()=>{
    carregarOffline();
    if('serviceWorker' in navigator){
      navigator.serviceWorker.register('./sw.js').then(()=>{ console.log('Offline ativo'); }).catch(()=>{});
    }
    mostrarStatus();
    setInterval(guardarPerguntasOffline, 10000);
    window.addEventListener('online', ()=>{ setTimeout(()=>{ location.reload(); }, 1500); });
  });
})();
