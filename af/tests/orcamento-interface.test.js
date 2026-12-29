/**
 * Teste de interface (jsdom) das funcionalidades novas da v1.2:
 * orçamentos, conversão em factura, retenção na fonte, lembrete de cobrança
 * e antiguidade de saldos.
 *
 * Requer jsdom (`npm install`); sem ele o teste é ignorado.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');

let JSDOM = null;
try {
  ({ JSDOM } = await import('jsdom'));
} catch {
  // jsdom não instalado
}

const espera = (ms = 120) => new Promise((r) => setTimeout(r, ms));

test('interface: orçamentos, retenção e cobranças', { skip: JSDOM ? false : 'jsdom não está instalado' }, async () => {
  const html = readFileSync(join(raiz, 'index.html'), 'utf8');
  const dom = new JSDOM(html, { url: 'http://localhost/', pretendToBeVisual: true });
  const { window } = dom;
  global.window = window;
  global.document = window.document;
  global.location = window.location;
  global.localStorage = window.localStorage;
  global.sessionStorage = window.sessionStorage;
  Object.defineProperty(global, 'navigator', { value: window.navigator, configurable: true });
  for (const k of ['HTMLElement', 'Element', 'Node', 'Event', 'CustomEvent', 'Blob', 'File', 'FormData']) {
    if (window[k]) global[k] = window[k];
  }
  URL.createObjectURL = () => 'blob:teste';
  URL.revokeObjectURL = () => {};
  window.scrollTo = () => {};
  window.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  window.HTMLDialogElement.prototype.close = function () { this.open = false; };

    const erros = [];
  const original = console.error;
  console.error = (...a) => { const t = a.map(String).join(' '); if (!/Not implemented: navigation/.test(t)) erros.push(t); original(...a); };

  const espera = (ms = 120) => new Promise((r) => setTimeout(r, ms));
  const q = (s, alvo = window.document) => alvo.querySelector(s);
  const ql = (s, alvo = window.document) => [...alvo.querySelectorAll(s)];
  const texto = () => window.document.getElementById('app').textContent.replace(/\s+/g, ' ');
  const escrever = (el, v) => {
    el.value = v;
    el.dispatchEvent(new window.Event('input', { bubbles: true }));
    el.dispatchEvent(new window.Event('change', { bubbles: true }));
  };
  const navegar = async (h) => { window.location.hash = h; await espera(160); };
  const ok = [];
  const falha = (m) => assert.fail(m);
  async function confirmar() {
    await espera(150);
    const d = q('dialog');
    if (!d) return false;
    const botoes = ql('[data-acao]', d);
    botoes[botoes.length - 1].click();
    await espera(400);
    return true;
  }

  await import('../assets/js/main.js');
  await espera(300);

  // onboarding
  escrever(q('[data-campo="nome"]'), 'Pomba Serviços, Lda.');
  escrever(q('[data-campo="nif"]'), '5417123456');
  escrever(q('[data-campo="endereco"]'), 'Rua da Missão, n.º 12');
  escrever(q('[data-campo="municipio"]'), 'Luanda');
  escrever(q('[data-campo="email"]'), 'geral@pomba.ao');
  q('[data-acao="continuar"]').click();
  await espera(120);
  escrever(q('[data-campo="taxaPredefinidaBp"]'), '1400');
  escrever(q('[data-campo="diasVencimento"]'), '30');
  q('[data-acao="continuar"]').click();
  await espera(350);
  ok.push('onboarding');

  // cliente rápido pelo editor de orçamento
  await navegar('#/orcamentos');
  if (!/Orçamentos/.test(texto())) falha('lista de orçamentos não abre');
  if (!q('a[href="#/orcamentos/novo"]')) falha('sem botão de novo orçamento');
  ok.push('lista de orçamentos vazia');

  await navegar('#/orcamentos/novo');
  if (!/Novo orçamento|Orçamento/.test(texto())) falha('editor de orçamento não abre');
  if (!/Emitir orçamento/.test(texto())) falha('editor sem botão "Emitir orçamento"');
  if (q('[data-campo="retencaoBp"]')) falha('orçamento não deve ter retenção');
  if (!q('[data-campo="dataVencimento"]')) falha('orçamento deve ter validade');
  escrever(q('[data-campo="clienteNome"]'), 'Kianda Logística, Lda.');
  escrever(q('[data-campo="clienteNif"]'), '5417000123');
  escrever(q('[data-campo="clienteEndereco"]'), 'Luanda');
  const linha = q('[data-linha]');
  escrever(q('[data-campo-linha="descricao"]', linha), 'Serviço de manutenção');
  escrever(q('[data-campo-linha="quantidade"]', linha), '1');
  escrever(q('[data-campo-linha="preco"]', linha), '250.000,00');
  escrever(q('[data-campo="dataVencimento"]'), '2026-04-30');
  escrever(q('[data-campo="localPrestacao"]'), 'Luanda — Angola');
  q('[data-acao="emitir"]').click();
  await confirmar();
  if (window.location.hash === '#/orcamentos/novo') {
    falha('orçamento não foi emitido');
  }
  ok.push('orçamento emitido OR/…/0001');

  // detalhe do orçamento
  const idOrcamento = window.location.hash.split('/')[2];
  if (q('[data-acao="converter"]') === null) falha('falta botão Converter em factura');
  if (/Retenção na fonte/.test(texto())) falha('orçamento não deve mostrar retenção');
  ok.push('detalhe do orçamento');

  // converter
  q('[data-acao="converter"]').click();
  await espera(600);
  const dialogo = q('dialog');
  if (dialogo) {
    const botoes = ql('[data-acao]', dialogo);
    botoes[botoes.length - 1].click();
    await espera(500);
  }
  if (!/Rascunho/.test(texto())) falha(`conversão não levou ao rascunho de factura: ${texto().slice(0, 240)}`);
  if (!/Rascunho/.test(texto())) falha('rascunho convertido sem aviso de rascunho');
  ok.push('conversão → rascunho de factura');

  // retenção: nova factura com 6,5%
  await navegar('#/facturas/nova');
  if (!q('[data-campo="retencaoBp"]')) falha('factura deve ter retenção');
  escrever(q('[data-campo="clienteNome"]'), 'Kianda Logística, Lda.');
  const l2 = q('[data-linha]');
  escrever(q('[data-campo-linha="descricao"]', l2), 'Consultoria');
  escrever(q('[data-campo-linha="quantidade"]', l2), '1');
  escrever(q('[data-campo-linha="preco"]', l2), '1.000.000,00');
  escrever(q('[data-campo="retencaoBp"]'), '650');
  await espera(100);
  if (!/Retenção na fonte/.test(texto())) falha('editor não mostra a retenção no resumo');
  if (!/A receber do cliente/.test(texto())) falha('editor não mostra o valor a receber');
  if (!/1\.080\.000,00|65\.000,00/.test(texto())) falha(`valores de retenção não aparecem: ${texto().slice(-400)}`);
  q('[data-acao="emitir"]').click();
  await confirmar();
  if (!/Retenção na fonte/.test(texto())) falha('detalhe não mostra retenção');
  if (!/A receber/.test(texto())) falha('detalhe não mostra valor a receber');
  ok.push('factura com retenção 6,5%');

  // lembrete de cobrança
  if (!q('[data-acao="lembrete"]')) falha('falta botão de lembrete');
  q('[data-acao="lembrete"]').click();
  await espera(250);
  const dlg = q('dialog');
  if (!dlg) falha('lembrete não abriu diálogo');
  else {
    const area = q('textarea', dlg);
    if (!area || !/Kianda/.test(area.value) || !/FT\//.test(area.value)) falha(`texto do lembrete incompleto: ${area?.value}`);
    if (!/WhatsApp/.test(dlg.textContent)) falha('sem opção de WhatsApp');
    ok.push('lembrete de cobrança');
    dlg.close();
  }

  // relatórios: antiguidade de saldos
  await navegar('#/relatorios');
  if (!/Antiguidade de saldos/.test(texto())) falha('relatórios sem antiguidade de saldos');
  if (!/Total por receber/.test(texto())) falha('tabela de antiguidade sem total');
  ok.push('antiguidade de saldos');

  // página "Mais" tem orçamentos?
  await navegar('#/mais');
  if (!/Orçamentos/.test(texto())) falha('página Mais sem entrada para orçamentos');
  ok.push('entrada em Mais');

  // CSV não deve incluir orçamentos? (lista de orçamentos não exporta)
  await navegar('#/orcamentos');
  if (q('[data-acao="exportar"]')) falha('lista de orçamentos não deve exportar CSV');

  // O painel continua a abrir depois de todas estas operações.
  await navegar('#/');
  assert.match(texto(), /Visão geral|Olá,/);

  assert.ok(ok.length >= 8, `etapas verificadas: ${ok.join(' | ')}`);
  assert.deepEqual(erros.slice(0, 3), [], 'sem erros inesperados na consola');
});
