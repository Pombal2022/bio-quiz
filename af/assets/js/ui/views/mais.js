import { criar, esc, icone } from '../dom.js';
import { cabecalhoVista, cartao } from '../componentes.js';
import { APP } from '../../app-config.js';

export function vistaMais(ctx) {
  const { repo } = ctx;
  const empresa = repo.empresa;
  const ligacoes = [
    { href: '#/orcamentos', icone: 'factura', titulo: 'Orçamentos', texto: 'Propostas de preço para o cliente aprovar antes de facturar.' },
    { href: '#/definicoes', icone: 'definicoes', titulo: 'Definições', texto: 'Empresa, séries, cópias de segurança.' },
    { href: '#/relatorios', icone: 'relatorio', titulo: 'Relatórios', texto: 'Mapa mensal de facturação e IVA, exportável para Excel.' },
    { href: '#/auditoria', icone: 'auditoria', titulo: 'Auditoria e integridade', texto: 'Sequências, registos e verificação dos documentos.' },
    { href: '#/ajuda', icone: 'ajuda', titulo: 'Conformidade e limites', texto: 'O que falta para a validação da AGT.' },
  ];

  return criar(`
    <div>
      ${cabecalhoVista({ titulo: 'Mais', descricao: 'Definições da aplicação e informação de conformidade.' })}
      <div class="grelha" style="gap:16px">
        ${cartao({
          corpo: `
            <div class="definicoes-lista">
              <div class="definicoes-lista__linha"><span>Empresa</span><strong>${esc(empresa.nome || 'por configurar')}</strong></div>
              <div class="definicoes-lista__linha"><span>NIF</span><strong class="mono">${esc(empresa.nif || '—')}</strong></div>
              <div class="definicoes-lista__linha"><span>Modo</span><strong>${esc(APP.modoRotulo)}</strong></div>
              <div class="definicoes-lista__linha"><span>Versão</span><strong>${esc(APP.versao)}</strong></div>
              <div class="definicoes-lista__linha"><span>Dados</span><strong>${repo.emDemonstracao ? 'demonstração' : 'reais'}</strong></div>
            </div>
          `,
        })}
        <div class="cartao">
          <div class="lista">
            ${ligacoes.map((ligacao) => `
              <a class="linha-lista" href="${ligacao.href}">
                <div class="linha-lista__principal">
                  <div class="linha-lista__titulo">${icone(ligacao.icone)} ${esc(ligacao.titulo)}</div>
                  <div class="linha-lista__meta"><span>${esc(ligacao.texto)}</span></div>
                </div>
              </a>
            `).join('')}
          </div>
        </div>
        <p class="pequeno muted">
          A&amp;F ${esc(APP.versao)} · ${esc(APP.descricao)}. Os dados ficam apenas neste dispositivo.
        </p>
      </div>
    </div>
  `);
}
