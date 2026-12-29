/**
 * A&F — ponto de entrada da aplicação.
 * Constrói a moldura (navegação), liga o encaminhador de endereços e monta as vistas.
 */
import { APP } from './app-config.js';
import { Repositorio } from './data/repositorio.js';
import { criarPersistenciaPredefinida } from './data/persistencia.js';
import { esc, icone, notificar } from './ui/dom.js';
import { vistaOnboarding } from './ui/views/onboarding.js';
import { vistaDashboard } from './ui/views/dashboard.js';
import { vistaClientes } from './ui/views/clientes.js';
import { vistaProdutos } from './ui/views/produtos.js';
import { vistaFacturas } from './ui/views/facturas.js';
import { vistaEditor } from './ui/views/editor.js';
import { vistaDetalhe } from './ui/views/detalhe.js';
import { vistaNotaCredito } from './ui/views/nota-credito.js';
import { vistaRecibo } from './ui/views/recibo.js';
import { vistaDefinicoes } from './ui/views/definicoes.js';
import { vistaRelatorios } from './ui/views/relatorios.js';
import { vistaAuditoria } from './ui/views/auditoria.js';
import { vistaAjuda } from './ui/views/ajuda.js';
import { vistaMais } from './ui/views/mais.js';

const MENU = [
  { href: '#/', rotulo: 'Início', icone: 'inicio', chave: 'inicio' },
  { href: '#/facturas', rotulo: 'Facturas', icone: 'factura', chave: 'facturas' },
  { href: '#/clientes', rotulo: 'Clientes', icone: 'cliente', chave: 'clientes' },
  { href: '#/produtos', rotulo: 'Artigos', icone: 'artigo', chave: 'produtos' },
  { href: '#/relatorios', rotulo: 'Relatórios', icone: 'relatorio', chave: 'relatorios' },
];

const MENU_GESTAO = [
  { href: '#/definicoes', rotulo: 'Definições', icone: 'definicoes', chave: 'definicoes' },
  { href: '#/auditoria', rotulo: 'Auditoria', icone: 'auditoria', chave: 'auditoria' },
  { href: '#/ajuda', rotulo: 'Conformidade', icone: 'ajuda', chave: 'ajuda' },
];

const ROTAS = [
  { padrao: /^#\/?$/, vista: vistaDashboard, titulo: 'Início', chave: 'inicio' },
  { padrao: /^#\/facturas\/nova$/, vista: (ctx) => vistaEditor(ctx, {}), titulo: 'Nova factura', chave: 'facturas' },
  { padrao: /^#\/facturas\/([^/]+)\/editar$/, vista: (ctx, m) => vistaEditor(ctx, { id: m[1] }), titulo: 'Editar rascunho', chave: 'facturas' },
  { padrao: /^#\/facturas\/([^/]+)\/nota-credito$/, vista: (ctx, m) => vistaNotaCredito(ctx, { id: m[1] }), titulo: 'Nota de crédito', chave: 'facturas' },
  { padrao: /^#\/facturas\/([^/]+)\/recibo$/, vista: (ctx, m) => vistaRecibo(ctx, { id: m[1] }), titulo: 'Registar pagamento', chave: 'facturas' },
  { padrao: /^#\/facturas\/([^/]+)$/, vista: (ctx, m) => vistaDetalhe(ctx, { id: m[1] }), titulo: 'Factura', chave: 'facturas' },
  { padrao: /^#\/facturas$/, vista: vistaFacturas, titulo: 'Facturas', chave: 'facturas' },
  { padrao: /^#\/clientes$/, vista: vistaClientes, titulo: 'Clientes', chave: 'clientes' },
  { padrao: /^#\/produtos$/, vista: vistaProdutos, titulo: 'Artigos', chave: 'produtos' },
  { padrao: /^#\/relatorios$/, vista: vistaRelatorios, titulo: 'Relatórios', chave: 'relatorios' },
  { padrao: /^#\/definicoes$/, vista: vistaDefinicoes, titulo: 'Definições', chave: 'definicoes' },
  { padrao: /^#\/auditoria$/, vista: vistaAuditoria, titulo: 'Auditoria', chave: 'auditoria' },
  { padrao: /^#\/ajuda$/, vista: vistaAjuda, titulo: 'Conformidade', chave: 'ajuda' },
  { padrao: /^#\/mais$/, vista: vistaMais, titulo: 'Mais', chave: 'mais' },
];

const elementoApp = document.getElementById('app');
let repo = null;
let moldura = null;
let chaveActiva = 'inicio';

function ir(endereco) {
  if (location.hash === endereco) renderizarVista();
  else location.hash = endereco;
}

const ctx = {
  get repo() {
    return repo;
  },
  ir,
  recarregar: () => renderizarVista(),
};

function linkMenu(item, chave) {
  return `<a class="menu__link" href="${item.href}" data-chave="${item.chave}">
    ${icone(item.icone)}<span>${esc(item.rotulo)}</span>
  </a>`;
}

function construirMoldura() {
  const config = repo.configuracao;
  const conteudo = document.createElement('div');
  conteudo.className = 'app';
  conteudo.innerHTML = `
    <aside class="barra-lateral">
      <a class="marca" href="#/">
        <span class="marca__simbolo">A&amp;F</span>
        <span class="marca__texto">
          <span class="marca__nome">A&amp;F</span>
          <span class="marca__subtitulo">Facturação · Angola</span>
        </span>
      </a>
      <div class="empresa-cartao" data-empresa>
        <strong>${esc(config.empresa.nome || 'Empresa por configurar')}</strong>
        <span>${config.empresa.nif ? `NIF ${esc(config.empresa.nif)}` : 'NIF por preencher'}</span>
        <span class="selo-preparacao">${esc(APP.modoRotulo)}</span>
      </div>
      <nav class="menu" aria-label="Menu principal">
        ${MENU.map((item) => linkMenu(item)).join('')}
        <div class="menu__separador">Gestão</div>
        ${MENU_GESTAO.map((item) => linkMenu(item)).join('')}
      </nav>
      <div class="barra-lateral__rodape">
        <div>A&amp;F ${esc(APP.versao)}</div>
        <a href="#/ajuda">Modo de preparação — ler antes de facturar</a>
      </div>
    </aside>

    <div class="area">
      <header class="topo-mobile">
        <a class="marca" href="#/">
          <span class="marca__simbolo">A&amp;F</span>
          <span class="marca__texto">
            <span class="marca__nome">A&amp;F</span>
            <span class="marca__subtitulo">${esc(config.empresa.nome || 'Facturação')}</span>
          </span>
        </a>
        <a class="botao botao--pequeno" href="#/facturas/nova">${icone('adicionar')} Factura</a>
      </header>
      ${config.demonstracao ? `
        <div class="faixa-demo" role="status">
          ${icone('info')}
          <span><strong>Dados de demonstração.</strong> Empresa e documentos fictícios — não emita documentos reais nesta instalação.</span>
          <a href="#/definicoes">Limpar e começar do zero</a>
        </div>` : ''}
      <main id="vista" class="vista" tabindex="-1"></main>
    </div>

    <nav class="barra-inferior" aria-label="Navegação rápida">
      ${[...MENU, { href: '#/mais', rotulo: 'Mais', icone: 'mais', chave: 'mais' }]
        .map((item) => `<a class="barra-inferior__link" href="${item.href}" data-chave="${item.chave}">${icone(item.icone)}<span>${esc(item.rotulo)}</span></a>`)
        .join('')}
    </nav>
  `;
  conteudo.dataset.demo = String(Boolean(config.demonstracao));
  elementoApp.replaceChildren(conteudo);
  moldura = conteudo;
}

function actualizarIdentidade() {
  const alvo = moldura?.querySelector('[data-empresa]');
  if (!alvo) return;
  const empresa = repo.empresa;
  alvo.innerHTML = `
    <strong>${esc(empresa.nome || 'Empresa por configurar')}</strong>
    <span>${empresa.nif ? `NIF ${esc(empresa.nif)}` : 'NIF por preencher'}</span>
    <span class="selo-preparacao">${esc(APP.modoRotulo)}</span>
  `;
  const subtitulo = moldura.querySelector('.topo-mobile .marca__subtitulo');
  if (subtitulo) subtitulo.textContent = empresa.nome || 'Facturação';
}

function marcarNavegacao(chave) {
  chaveActiva = chave;
  moldura?.querySelectorAll('[data-chave]').forEach((link) => {
    if (link.dataset.chave === chave) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function avisoPreparacao() {
  // Mostrado uma vez por sessão, para não saturar a navegação.
  if (sessionStorage.getItem('af.aviso-preparacao') === '1') return;
  sessionStorage.setItem('af.aviso-preparacao', '1');
  setTimeout(() => notificar('Modo de preparação: os documentos não têm valor fiscal até validação da AGT.', 'info', 6500), 900);
}

function renderizar() {
  if (!repo.configuracao.onboardingConcluido) {
    moldura = null;
    elementoApp.replaceChildren(vistaOnboarding(ctx));
    document.title = 'Configuração inicial · A&F';
    elementoApp.removeAttribute('aria-busy');
    return;
  }
  if (!moldura) construirMoldura();
  renderizarVista();
  avisoPreparacao();
}

function renderizarVista() {
  if (!repo.configuracao.onboardingConcluido) {
    renderizar();
    return;
  }
  // A faixa de demonstração faz parte da moldura: reconstruir quando o modo muda.
  if (moldura && moldura.dataset.demo !== String(repo.emDemonstracao)) moldura = null;
  if (!moldura) construirMoldura();
  const endereco = location.hash || '#/';
  const rota = ROTAS.find((candidata) => candidata.padrao.test(endereco));
  const vista = moldura.querySelector('#vista');
  if (!vista) return;

  let elemento;
  if (!rota) {
    elemento = document.createElement('div');
    elemento.innerHTML = `
      <div class="cabecalho-vista"><div>
        <h1 class="cabecalho-vista__titulo">Página não encontrada</h1>
        <p class="cabecalho-vista__descricao">O endereço não existe nesta aplicação.</p>
      </div></div>
      <a class="botao botao--secundario" href="#/">${icone('voltar')} Voltar ao início</a>
    `;
    document.title = 'Página não encontrada · A&F';
    marcarNavegacao('');
  } else {
    const correspondencia = rota.padrao.exec(endereco);
    try {
      elemento = rota.vista(ctx, correspondencia);
    } catch (erro) {
      console.error('[A&F] falha ao montar a vista', erro);
      elemento = document.createElement('div');
      elemento.innerHTML = `<div class="aviso aviso--erro">${icone('alerta')}<div>
        <strong>Não foi possível abrir esta página.</strong> ${esc(erro.message || '')}
      </div></div>`;
    }
    document.title = `${rota.titulo} · A&F`;
    marcarNavegacao(rota.chave);
  }

  vista.replaceChildren(elemento);
  window.scrollTo(0, 0);
  elementoApp.removeAttribute('aria-busy');
}

async function iniciar() {
  try {
    const persistencia = await criarPersistenciaPredefinida();
    repo = await new Repositorio(persistencia).iniciar();
    if (persistencia.tipo !== 'indexeddb') {
      console.warn('[A&F] persistência', persistencia.tipo);
    }
    repo.subscrever((evento) => {
      if (evento?.tipo === 'configuracao' || evento?.tipo === 'importacao') actualizarIdentidade();
    });
    window.addEventListener('hashchange', () => {
      renderizarVista();
    });
    renderizar();
  } catch (erro) {
    console.error('[A&F] arranque falhou', erro);
    elementoApp.innerHTML = `
      <div class="arranque">
        <div class="arranque__marca">A<span>&amp;</span>F</div>
        <p class="arranque__texto">Não foi possível iniciar a aplicação: ${esc(erro.message || 'erro desconhecido')}</p>
        <p class="arranque__texto pequeno">Se isto acontecer em modo privado, experimente um navegador normal ou active o armazenamento local.</p>
      </div>
    `;
    elementoApp.removeAttribute('aria-busy');
  }
}

iniciar();

/* Service worker: offline apenas em produção (HTTPS), nunca no ambiente de pré-visualização. */
if ('serviceWorker' in navigator && location.protocol === 'https:' && !location.hostname.endsWith('.e2b.app')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch((erro) => console.warn('[A&F] service worker', erro));
  });
}
