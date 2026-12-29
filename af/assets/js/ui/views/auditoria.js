import { criar, esc, icone, notificar } from '../dom.js';
import { aviso, cabecalhoVista, cartao, linhaAuditoria, vazio } from '../componentes.js';
import { auditarSequencia } from '../../core/numbering.js';
import { formatarKz } from '../../core/money.js';
import { formatarDataHora } from '../../core/format.js';
import { ESTADO } from '../../data/repositorio.js';

export function vistaAuditoria(ctx) {
  const { repo } = ctx;
  const estado = { pesquisa: '', resultadoIntegridade: null };

  const raiz = criar(`
    <div>
      ${cabecalhoVista({
        titulo: 'Auditoria e integridade',
        descricao: 'Registo do que aconteceu na aplicação, controlo das sequências e verificação da cadeia de documentos.',
        acoes: `<button class="botao" data-acao="verificar">${icone('auditoria')} Verificar cadeia</button>`,
      })}
      <div data-zona-conteudo></div>
    </div>
  `);

  function sequencias() {
    const grupos = new Map();
    for (const fatura of repo.documentosEmitidos()) {
      const chave = `${fatura.serieCodigo}/${fatura.ano}`;
      if (!grupos.has(chave)) grupos.set(chave, []);
      grupos.get(chave).push(fatura.sequencia);
    }
    return [...grupos.entries()].map(([chave, numeros]) => {
      const [codigo, ano] = chave.split('/');
      const resultado = auditarSequencia(numeros);
      return { chave, codigo, ano, total: numeros.length, ...resultado };
    });
  }

  function render() {
    const series = sequencias();
    const auditoria = repo.dados.auditoria.filter((entrada) => {
      if (!estado.pesquisa) return true;
      return `${entrada.tipo} ${entrada.resumo}`.toLowerCase().includes(estado.pesquisa.toLowerCase());
    }).slice(0, 150);

    const zona = raiz.querySelector('[data-zona-conteudo]');
    zona.innerHTML = `
      <div class="grelha" style="gap:16px">
        <div class="grelha grelha--2">
          ${cartao({
            titulo: 'Séries e sequências',
            descricao: 'A numeração tem de ser contínua e cronológica por série e por ano.',
            corpo: series.length
              ? `<div class="definicoes-lista">${series.map((serie) => `
                  <div class="definicoes-lista__linha">
                    <span>Série ${esc(serie.codigo)} · ${esc(serie.ano)} (${serie.total} documento(s))</span>
                    ${serie.ok
                      ? '<span class="selo selo--emitida">sem falhas</span>'
                      : `<span class="selo selo--anulada">${serie.emFalta.length + serie.duplicados.length} falha(s)</span>`}
                  </div>
                  ${!serie.ok ? `<div class="pequeno muted" style="padding-bottom:8px">
                    ${serie.emFalta.length ? `Em falta: ${serie.emFalta.join(', ')}. ` : ''}
                    ${serie.duplicados.length ? `Duplicados: ${serie.duplicados.join(', ')}.` : ''}
                  </div>` : ''}
                `).join('')}</div>`
              : vazio({ iconeNome: 'factura', titulo: 'Sem documentos emitidos', texto: 'A auditoria de sequências começa quando emitir a primeira factura.' }),
          })}

          ${cartao({
            titulo: 'Verificação de integridade',
            descricao: 'Compara a impressão digital guardada com o conteúdo actual de cada documento.',
            corpo: estado.resultadoIntegridade
              ? (estado.resultadoIntegridade.ok
                  ? aviso('info', `<strong>Cadeia verificada.</strong> ${repo.documentosEmitidos().length} documento(s) sem alterações detectadas.`)
                  : aviso('erro', `<strong>${estado.resultadoIntegridade.falhas.length} problema(s) detectado(s).</strong><ul style="margin:8px 0 0;padding-left:18px">${estado.resultadoIntegridade.falhas.map((f) => `<li>${esc(f.numero || f.id)} — ${esc(f.motivo)}</li>`).join('')}</ul>`))
              : `<p class="pequeno muted" style="margin-bottom:12px">A verificação recalcula o SHA-256 de todos os documentos emitidos e confirma o encadeamento entre eles.</p>
                 <button class="botao botao--secundario" data-acao="verificar">${icone('auditoria')} Verificar agora</button>`,
            rodape: repo.configuracao.seguranca.ultimaVerificacaoEm
              ? `<span class="pequeno muted">Última verificação: ${formatarDataHora(repo.configuracao.seguranca.ultimaVerificacaoEm)}</span>`
              : '',
          })}
        </div>

        ${cartao({
          titulo: 'Registo de operações',
          descricao: `Últimos ${auditoria.length} acontecimentos guardados neste dispositivo.`,
          corpo: `
            <div style="margin:-18px -20px -20px">
              <div class="filtros">
                <div class="pesquisa">
                  ${icone('lupa')}
                  <input class="entrada" data-pesquisa placeholder="Filtrar por operação (ex.: anular, emitir, backup)" value="${esc(estado.pesquisa)}" />
                </div>
              </div>
              ${auditoria.length
                ? `<div class="lista">${auditoria.map(linhaAuditoria).join('')}</div>`
                : vazio({ iconeNome: 'auditoria', titulo: 'Sem registos', texto: 'As operações são registadas automaticamente.' })}
            </div>
          `,
        })}
      </div>
    `;

    zona.querySelector('[data-pesquisa]')?.addEventListener('input', (evento) => {
      estado.pesquisa = evento.target.value;
      const posicao = evento.target.selectionStart;
      render();
      const campoPesquisa = zona.querySelector('[data-pesquisa]');
      campoPesquisa.focus();
      campoPesquisa.setSelectionRange(posicao, posicao);
    });
    zona.querySelectorAll('[data-acao="verificar"]').forEach((botao) => {
      botao.addEventListener('click', verificar);
    });
  }

  async function verificar() {
    const resultado = await repo.verificarIntegridade();
    estado.resultadoIntegridade = resultado;
    notificar(resultado.ok ? 'Integridade confirmada.' : 'Foi detectada uma inconsistência.', resultado.ok ? 'sucesso' : 'erro');
    render();
  }

  raiz.querySelector('[data-acao="verificar"]').addEventListener('click', verificar);
  render();
  return raiz;
}
