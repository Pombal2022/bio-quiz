/**
 * Teste de integração da interface com jsdom.
 *
 * Percorre o fluxo real da aplicação no DOM: configuração inicial, clientes,
 * artigos, emissão de factura, PDF, anulação, auditoria, definições e cópia de
 * segurança. É o teste que apanha erros de ligação entre vistas e repositório.
 *
 * Requer jsdom (`npm install`). Se não estiver disponível, os testes são
 * ignorados para não bloquear quem só quer correr os testes do núcleo.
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

const espera = (ms = 50) => new Promise((resolve) => setTimeout(resolve, ms));

test('interface: fluxo completo de facturação', { skip: JSDOM ? false : 'jsdom não está instalado' }, async (t) => {
  const html = readFileSync(join(raiz, 'index.html'), 'utf8');
  const dom = new JSDOM(html, { url: 'http://localhost/', pretendToBeVisual: true });
  const { window } = dom;

  global.window = window;
  global.document = window.document;
  global.location = window.location;
  global.localStorage = window.localStorage;
  global.sessionStorage = window.sessionStorage;
  Object.defineProperty(global, 'navigator', { value: window.navigator, configurable: true });
  global.HTMLElement = window.HTMLElement;
  global.Element = window.Element;
  global.Node = window.Node;
  global.Event = window.Event;
  global.CustomEvent = window.CustomEvent;
  global.Blob = window.Blob;
  global.structuredClone = globalThis.structuredClone;
  global.indexedDB = undefined;
  const descarregamentos = [];
  URL.createObjectURL = (blob) => {
    descarregamentos.push(blob);
    return 'blob:teste';
  };
  URL.revokeObjectURL = () => {};
  window.scrollTo = () => {};
  window.HTMLDialogElement.prototype.showModal = function mostrar() {
    this.open = true;
  };
  window.HTMLDialogElement.prototype.close = function fechar() {
    this.open = false;
  };

  const erros = [];
  const erroOriginal = console.error;
  console.error = (...argumentos) => {
    const texto = argumentos.map(String).join(' ');
    // O jsdom não implementa navegação de downloads nem scroll; ignoramos isso.
    if (!/Not implemented: navigation/.test(texto)) erros.push(texto);
    erroOriginal(...argumentos);
  };

  const q = (selector, alvo = window.document) => alvo.querySelector(selector);
  const ql = (selector, alvo = window.document) => [...alvo.querySelectorAll(selector)];
  const textoVista = () => window.document.getElementById('app').textContent.replace(/\s+/g, ' ');
  function escrever(elemento, valor) {
    elemento.value = valor;
    elemento.dispatchEvent(new window.Event('input', { bubbles: true }));
    elemento.dispatchEvent(new window.Event('change', { bubbles: true }));
  }
  async function navegar(hash) {
    window.location.hash = hash;
    await espera(120);
  }
  function ultimoBotao(dialogo) {
    const botoes = ql('[data-acao]', dialogo);
    return botoes[botoes.length - 1];
  }

  await t.test('arranca na configuração inicial', async () => {
    await import('../assets/js/main.js');
    await espera(250);
    assert.ok(q('.onboarding'), 'a vista de configuração inicial deve aparecer');
    assert.equal(q('[data-campo="nome"]') !== null, true);
  });

  await t.test('configura a empresa em dois passos', async () => {
    escrever(q('[data-campo="nome"]'), 'Pomba Serviços, Lda.');
    escrever(q('[data-campo="nif"]'), '5417123456');
    escrever(q('[data-campo="endereco"]'), 'Rua da Missão, n.º 12');
    escrever(q('[data-campo="municipio"]'), 'Luanda');
    escrever(q('[data-campo="email"]'), 'geral@pomba.ao');
    q('[data-acao="continuar"]').click();
    await espera(120);

    assert.ok(q('[data-campo="serieCodigo"]'), 'segundo passo deve pedir a série');
    const selectTaxa = q('[data-campo="taxaPredefinidaBp"]');
    assert.ok(selectTaxa.options.length >= 3, 'as taxas de IVA devem estar disponíveis');
    escrever(selectTaxa, '1400');
    escrever(q('[data-campo="diasVencimento"]'), '30');
    q('[data-acao="continuar"]').click();
    await espera(320);

    assert.equal(q('.onboarding'), null, 'a configuração inicial termina');
    assert.ok(q('.barra-lateral'), 'a moldura da aplicação aparece');
    assert.match(textoVista(), /Pomba Serviços/);
    assert.match(textoVista(), /Faturado em/);
  });

  await t.test('cria cliente e artigo', async () => {
    await navegar('#/clientes');
    q('[data-acao="novo"]').click();
    await espera(80);
    let dialogo = q('dialog');
    escrever(q('[data-campo="nome"]', dialogo), 'Kianda Logística, Lda.');
    escrever(q('[data-campo="nif"]', dialogo), '5417000123');
    ultimoBotao(dialogo).click();
    await espera(250);
    assert.match(textoVista(), /Kianda Logística/);
    assert.equal(q('dialog'), null, 'o diálogo fecha depois de guardar');

    await navegar('#/produtos');
    q('[data-acao="novo"]').click();
    await espera(80);
    dialogo = q('dialog');
    escrever(q('[data-campo="descricao"]', dialogo), 'Consultoria mensal');
    escrever(q('[data-campo="preco"]', dialogo), '250.000,00');
    ultimoBotao(dialogo).click();
    await espera(250);
    assert.match(textoVista(), /Consultoria mensal/);
  });

  await t.test('preenche e emite factura com IVA', async () => {
    await navegar('#/facturas/nova');
    escrever(q('[data-campo="clienteNome"]'), 'Kianda Logística, Lda.');
    escrever(q('[data-campo-linha="descricao"]'), 'Consultoria mensal de gestão');
    escrever(q('[data-campo-linha="quantidade"]'), '1');
    escrever(q('[data-campo-linha="preco"]'), '250.000,00');
    await espera(80);

    const resumo = q('[data-resumo]').textContent.replace(/\s+/g, ' ');
    assert.match(resumo, /14%/, 'a taxa de IVA por omissão deve ser aplicada');
    assert.match(resumo, /285\.000,00/, 'total com IVA de 14%');

    q('[data-acao="emitir"]').click();
    await espera(120);
    const confirmacao = q('dialog');
    assert.match(confirmacao.textContent, /Emitir factura\?/);
    ultimoBotao(confirmacao).click();
    await espera(420);

    assert.match(window.location.hash, /^#\/facturas\/[^/]+$/);
    assert.match(textoVista(), /FT\/2026\/0001/);
  });

  await t.test('gera o PDF da factura', async () => {
    q('[data-acao="pdf"]').click();
    await espera(160);
    const pdf = descarregamentos.at(-1);
    assert.ok(pdf, 'foi gerado um ficheiro');
    assert.equal(pdf.type, 'application/pdf');
    assert.ok(pdf.size > 1000, 'o PDF tem conteúdo');
  });

  await t.test('emite nota de crédito parcial sobre a factura', async () => {
    const hashFactura = window.location.hash;
    await navegar(`${hashFactura}/nota-credito`);
    assert.match(textoVista(), /Nota de crédito/);
    assert.match(textoVista(), /Corrige a factura FT\/2026\/0001/);

    escrever(q('[data-campo="motivo"]'), 'Devolução parcial acordada com o cliente');
    escrever(q('[data-quantidade]'), '0,5');
    await espera(80);
    assert.match(q('[data-resumo]').textContent.replace(/\s+/g, ' '), /142\.500,00/);

    q('[data-acao="emitir"]').click();
    await espera(120);
    const dialogo = q('dialog');
    assert.match(dialogo.textContent, /Emitir nota de crédito\?/);
    ultimoBotao(dialogo).click();
    await espera(500);

    assert.match(window.location.hash, /^#\/facturas\/[^/]+$/);
    const vista = textoVista();
    assert.match(vista, /NC\/2026\/0001/);
    assert.match(vista, /142\.500,00/);
    assert.match(vista, /Devolução parcial acordada/);
  });

  await t.test('a factura mostra o crédito associado e o saldo', async () => {
    await navegar('#/facturas');
    const facturaLink = ql('a.linha-lista').find((a) => /FT\/2026\/0001/.test(a.textContent));
    facturaLink.click();
    await espera(200);
    const vista = textoVista();
    assert.match(vista, /Cobrança/);
    assert.match(vista, /NC\/2026\/0001/);
    assert.match(vista, /142\.500,00/);
  });

  await t.test('regista o pagamento do valor em falta', async () => {
    q('a[href$="/recibo"]').click();
    await espera(220);
    assert.match(textoVista(), /Registar pagamento/);
    assert.match(textoVista(), /142\.500,00/, 'valor em falta pré-preenchido');

    escrever(q('[data-campo="referencia"]'), 'TRF-2026-0451');
    q('[data-acao="emitir"]').click();
    await espera(120);
    const dialogo = q('dialog');
    assert.match(dialogo.textContent, /Emitir recibo\?/);
    ultimoBotao(dialogo).click();
    await espera(500);

    const vista = textoVista();
    assert.match(vista, /RC\/2026\/0001/);
    assert.match(vista, /Recibo de pagamento/);
    assert.match(vista, /TRF-2026-0451/);
  });

  await t.test('a factura fica paga e mostra o recibo', async () => {
    await navegar('#/facturas');
    ql('a.linha-lista').find((a) => /FT\/2026\/0001/.test(a.textContent)).click();
    await espera(220);
    const vista = textoVista();
    assert.match(vista, /Paga/);
    assert.match(vista, /RC\/2026\/0001/);
    assert.match(vista, /Por receber\s*Kz 0,00/);
  });

  await t.test('exporta CSV com facturas e notas de crédito', async () => {
    await navegar('#/facturas');
    q('[data-acao="exportar"]').click();
    await espera(150);
    const csv = await descarregamentos.at(-1).text();
    assert.match(csv, /Tipo;Número;Estado/);
    assert.match(csv, /Factura;FT\/2026\/0001/);
    assert.match(csv, /Nota de crédito;NC\/2026\/0001/);
    assert.match(csv, /Recibo;RC\/2026\/0001/);
  });

  await t.test('relatórios mostram o mapa mensal e exportam CSV', async () => {
    await navegar('#/relatorios');
    const vista = textoVista();
    assert.match(vista, /Mapa mensal/);
    assert.match(vista, /IVA por taxa/);
    // Factura 285.000,00 menos nota de crédito de 142.500,00.
    assert.match(q('tfoot').textContent.replace(/\s+/g, ' '), /142\.500,00/);

    q('[data-acao="exportar"]').click();
    await espera(150);
    const csv = await descarregamentos.at(-1).text();
    assert.match(csv, /Mês;Facturas emitidas/);
    assert.match(csv, /Total \d{4}/);
    assert.match(csv, /142500,00/);
  });

  await t.test('anula o recibo, a nota de crédito e por fim a factura', async () => {
    await navegar('#/facturas');
    ql('a.linha-lista').find((a) => /RC\/2026\/0001/.test(a.textContent)).click();
    await espera(220);
    q('[data-acao="anular"]').click();
    await espera(80);
    const dialogoRecibo = q('dialog');
    assert.match(dialogoRecibo.textContent, /Anular recibo/);
    escrever(q('[data-campo="motivo"]', dialogoRecibo), 'Transferência devolvida pelo banco');
    ultimoBotao(dialogoRecibo).click();
    await espera(420);
    assert.match(textoVista(), /Anulada/);

    await navegar('#/facturas');
    ql('a.linha-lista').find((a) => /NC\/2026\/0001/.test(a.textContent)).click();
    await espera(220);
    q('[data-acao="anular"]').click();
    await espera(80);
    const dialogoNota = q('dialog');
    assert.match(dialogoNota.textContent, /Anular nota de crédito/);
    escrever(q('[data-campo="motivo"]', dialogoNota), 'Nota emitida com valor errado');
    ultimoBotao(dialogoNota).click();
    await espera(420);
    assert.match(textoVista(), /Anulada/);

    await navegar('#/facturas');
    ql('a.linha-lista').find((a) => /FT\/2026\/0001/.test(a.textContent)).click();
    await espera(220);
    q('[data-acao="anular"]').click();
    await espera(80);
    const dialogoFactura = q('dialog');
    escrever(q('[data-campo="motivo"]', dialogoFactura), 'Preço incorrecto na segunda linha');
    ultimoBotao(dialogoFactura).click();
    await espera(420);
    assert.match(textoVista(), /Anulada/);
    assert.match(textoVista(), /Preço incorrecto na segunda linha/);
  });

  await t.test('auditoria verifica a cadeia e mostra registos', async () => {
    await navegar('#/auditoria');
    assert.match(textoVista(), /Séries e sequências/);
    q('[data-acao="verificar"]').click();
    await espera(250);
    assert.match(textoVista(), /Cadeia verificada/);
    assert.match(textoVista(), /anulada/);
  });

  await t.test('definições exportam cópia de segurança', async () => {
    await navegar('#/definicoes');
    assert.match(textoVista(), /Séries de numeração/);
    q('[data-acao="exportar"]').click();
    await espera(220);
    const guardado = JSON.parse(window.localStorage.getItem('af.estado.actual'));
    assert.ok(guardado.configuracao.seguranca.ultimaCopiaEm, 'a exportação fica registada');
    assert.equal(guardado.faturas.length, 3);
    const factura = guardado.faturas.find((f) => f.tipo === 'factura');
    const nota = guardado.faturas.find((f) => f.tipo === 'nota-credito');
    const recibo = guardado.faturas.find((f) => f.tipo === 'recibo');
    assert.equal(factura.numero, 'FT/2026/0001');
    assert.equal(factura.estado, 'anulada');
    assert.equal(nota.numero, 'NC/2026/0001');
    assert.equal(nota.estado, 'anulada');
    assert.equal(nota.documentoRelacionado.numero, 'FT/2026/0001');
    assert.equal(recibo.numero, 'RC/2026/0001');
    assert.equal(recibo.estado, 'anulada');
    assert.equal(recibo.documentoRelacionado.numero, 'FT/2026/0001');
  });

  await t.test('ajuda e mais mostram o estado de conformidade', async () => {
    await navegar('#/ajuda');
    assert.match(textoVista(), /modo de preparação/i);
    await navegar('#/mais');
    assert.match(textoVista(), /Conformidade e limites/);
  });

  await t.test('sem erros de JavaScript durante o percurso', () => {
    assert.deepEqual(erros, []);
  });

  console.error = erroOriginal;
});
