/**
 * Service worker do A&F.
 *
 * Objectivo: a aplicação abrir mesmo sem rede (feira, obra, zona com internet
 * instável). Não há sincronização em segundo plano: os dados vivem no
 * IndexedDB do dispositivo.
 *
 * Ao adicionar ou remover ficheiros em assets/, actualize VERSION e a lista
 * PRECACHE — caso contrário o cliente antigo pode ficar preso a uma versão.
 */

const VERSION = 'af-v1.1.0-1';

const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/css/app.css',
  './assets/js/app-config.js',
  './assets/js/main.js',
  './assets/js/core/csv.js',
  './assets/js/core/format.js',
  './assets/js/core/integrity.js',
  './assets/js/core/money.js',
  './assets/js/core/relatorios.js',
  './assets/js/core/numbering.js',
  './assets/js/core/taxes.js',
  './assets/js/core/validation.js',
  './assets/js/data/persistencia.js',
  './assets/js/data/repositorio.js',
  './assets/js/pdf/fatura-pdf.js',
  './assets/js/pdf/metrics.js',
  './assets/js/pdf/pdf.js',
  './assets/js/ui/componentes.js',
  './assets/js/ui/dom.js',
  './assets/js/ui/pdf-utils.js',
  './assets/js/ui/views/ajuda.js',
  './assets/js/ui/views/auditoria.js',
  './assets/js/ui/views/clientes.js',
  './assets/js/ui/views/dashboard.js',
  './assets/js/ui/views/definicoes.js',
  './assets/js/ui/views/detalhe.js',
  './assets/js/ui/views/editor.js',
  './assets/js/ui/views/facturas.js',
  './assets/js/ui/views/mais.js',
  './assets/js/ui/views/nota-credito.js',
  './assets/js/ui/views/onboarding.js',
  './assets/js/ui/views/produtos.js',
  './assets/js/ui/views/recibo.js',
  './assets/js/ui/views/relatorios.js',
  './assets/img/icone.svg',
  './assets/img/icone-192.png',
  './assets/img/icone-512.png',
  './assets/img/icone-maskable-512.png',
];

self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches
      .open(VERSION)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((chaves) => Promise.all(chaves.filter((chave) => chave !== VERSION).map((chave) => caches.delete(chave))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (evento) => {
  if (evento.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (evento) => {
  const pedido = evento.request;
  if (pedido.method !== 'GET') return;

  const url = new URL(pedido.url);
  if (url.origin !== self.location.origin) return;

  // Navegação: rede primeiro, cache como rede de segurança (offline).
  if (pedido.mode === 'navigate') {
    evento.respondWith(
      fetch(pedido)
        .then((resposta) => {
          const copia = resposta.clone();
          caches.open(VERSION).then((cache) => cache.put('./index.html', copia));
          return resposta;
        })
        .catch(() => caches.match('./index.html').then((resposta) => resposta || caches.match('./'))),
    );
    return;
  }

  // Recursos: cache primeiro, com actualização em segundo plano.
  evento.respondWith(
    caches.match(pedido).then((emCache) => {
      const rede = fetch(pedido)
        .then((resposta) => {
          if (resposta && resposta.ok) {
            const copia = resposta.clone();
            caches.open(VERSION).then((cache) => cache.put(pedido, copia));
          }
          return resposta;
        })
        .catch(() => emCache);
      return emCache || rede;
    }),
  );
});
