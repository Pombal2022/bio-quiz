#!/usr/bin/env node
/**
 * Servidor estático mínimo para desenvolvimento.
 *
 * Serve a pasta do projecto com os tipos MIME correctos (incluindo
 * `manifest.webmanifest`), sem cache — útil porque a aplicação não tem build.
 *
 *   node tools/servidor-dev.mjs            # http://localhost:4173
 *   PORT=8080 node tools/servidor-dev.mjs
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(fileURLToPath(new URL('..', import.meta.url)));
const PORTA = Number(process.env.PORT) || 4173;
const ENDERECO = process.env.HOST || '0.0.0.0';

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
};

async function responder(pedido, resposta) {
  try {
    const url = new URL(pedido.url, `http://${pedido.headers.host || 'localhost'}`);
    let caminho = decodeURIComponent(url.pathname);
    if (caminho.endsWith('/')) caminho += 'index.html';
    const absoluto = normalize(join(RAIZ, caminho));
    if (!absoluto.startsWith(RAIZ + sep) && absoluto !== RAIZ) {
      resposta.writeHead(403).end('Proibido');
      return;
    }
    let informacao = await stat(absoluto);
    let destino = absoluto;
    if (informacao.isDirectory()) {
      destino = join(absoluto, 'index.html');
      informacao = await stat(destino);
    }
    const conteudo = await readFile(destino);
    resposta.writeHead(200, {
      'Content-Type': TIPOS[extname(destino).toLowerCase()] || 'application/octet-stream',
      'Content-Length': conteudo.length,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    resposta.end(conteudo);
  } catch (erro) {
    if (erro.code === 'ENOENT') {
      resposta.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Não encontrado');
      return;
    }
    resposta.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' }).end(`Erro: ${erro.message}`);
  }
}

createServer(responder).listen(PORTA, ENDERECO, () => {
  console.log(`A&F — servidor de desenvolvimento em http://localhost:${PORTA} (a escutar em ${ENDERECO}:${PORTA})`);
  console.log(`Pasta servida: ${RAIZ}`);
});
