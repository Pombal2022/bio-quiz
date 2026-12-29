import { criar, descarregarFicheiro, esc, icone, notificar } from '../dom.js';
import { cabecalhoVista, cartao, linhaFactura, vazio } from '../componentes.js';
import { formatarKz } from '../../core/money.js';
import { hojeIso, normalizarPesquisa } from '../../core/format.js';
import { csvDeDocumentos } from '../../core/csv.js';
import { ESTADO } from '../../data/repositorio.js';

const FILTROS = [
  { id: 'todas', rotulo: 'Todas' },
  { id: ESTADO.EMITIDA, rotulo: 'Emitidas' },
  { id: ESTADO.ANULADA, rotulo: 'Anuladas' },
  { id: ESTADO.RASCUNHO, rotulo: 'Rascunhos' },
];

export function vistaFacturas(ctx, opcoes = {}) {
  const { repo } = ctx;
  const tipoVista = opcoes.tipo || 'todos';
  const estado = { pesquisa: '', filtro: 'todas', tipo: tipoVista };
  const raiz = criar(`
    <div>
      ${cabecalhoVista({
        titulo: tipoVista === 'orcamento' ? 'Orçamentos' : 'Facturas',
        descricao: tipoVista === 'orcamento'
          ? 'Propostas de preço para o cliente aprovar antes da factura.'
          : 'Documentos emitidos, anulados e rascunhos por emitir.',
        acoes: `
          ${tipoVista === 'orcamento'
            ? '<a class="botao botao--secundario" href="#/facturas">Facturas</a>'
            : `<a class="botao botao--secundario" href="#/orcamentos">Orçamentos</a>
               <button class="botao botao--secundario" data-acao="exportar">${icone('descarregar')} Exportar CSV</button>`}
          <a class="botao" href="${tipoVista === 'orcamento' ? '#/orcamentos/novo' : '#/facturas/nova'}">
            ${icone('adicionar')} ${tipoVista === 'orcamento' ? 'Novo orçamento' : 'Nova factura'}
          </a>
        `,
      })}
      <div data-zona-lista></div>
    </div>
  `);

  function filtrar() {
    const termo = normalizarPesquisa(estado.pesquisa);
    return repo.faturas.filter((fatura) => {
      if (estado.filtro !== 'todas' && fatura.estado !== estado.filtro) return false;
      if (estado.tipo !== 'todos' && fatura.tipo !== estado.tipo) return false;
      // A lista de facturas mostra facturas, notas de crédito e recibos;
      // orçamentos têm a sua própria lista.
      if (estado.tipo === 'todos' && fatura.tipo === 'orcamento') return false;
      if (!termo) return true;
      const alvo = normalizarPesquisa(`${fatura.numero || 'rascunho'} ${fatura.cliente?.nome || ''} ${fatura.cliente?.nif || ''}`);
      return alvo.includes(termo);
    });
  }

  function renderLista() {
    const lista = filtrar();
    const total = lista
      .filter((f) => f.estado === ESTADO.EMITIDA)
      .reduce((soma, f) => soma + (f.totais?.total || 0), 0);
    const zona = raiz.querySelector('[data-zona-lista]');

    zona.innerHTML = cartao({
      titulo: `${lista.length} documento(s)`,
      descricao: lista.length ? `Total emitido nesta vista: ${formatarKz(total)}` : '',
      corpo: `
        <div style="margin:-18px -20px -20px">
          <div class="filtros">
            <div class="pesquisa">
              ${icone('lupa')}
              <input class="entrada" data-pesquisa placeholder="Pesquisar por número, cliente ou NIF" value="${esc(estado.pesquisa)}" />
            </div>
            <div class="chips" role="group" aria-label="Filtrar por estado">
              ${FILTROS.map((filtro) => `
                <button class="chip" data-filtro="${filtro.id}" aria-pressed="${estado.filtro === filtro.id}">${filtro.rotulo}</button>
              `).join('')}
            </div>
            <select class="seleccao" data-tipo style="max-width:220px" aria-label="Filtrar por tipo de documento">
              <option value="todos" ${estado.tipo === 'todos' ? 'selected' : ''}>Todos os documentos</option>
              <option value="factura" ${estado.tipo === 'factura' ? 'selected' : ''}>Só facturas</option>
              <option value="orcamento" ${estado.tipo === 'orcamento' ? 'selected' : ''}>Só orçamentos</option>
              <option value="nota-credito" ${estado.tipo === 'nota-credito' ? 'selected' : ''}>Só notas de crédito</option>
              <option value="recibo" ${estado.tipo === 'recibo' ? 'selected' : ''}>Só recibos</option>
            </select>
          </div>
          ${lista.length
            ? `<div class="lista">${lista.map((fatura) => linhaFactura(
              fatura,
              formatarKz(fatura.totais?.total || 0),
              fatura.tipo === 'factura' ? repo.estadoPagamento(fatura) : null,
            )).join('')}</div>`
            : vazio({
                iconeNome: 'factura',
                titulo: repo.faturas.length ? 'Nada encontrado com estes filtros' : 'Ainda não há facturas',
                texto: repo.faturas.length
                  ? 'Experimente limpar a pesquisa ou escolher outro estado.'
                  : 'Crie a primeira factura: pode guardá-la como rascunho e emitir depois.',
                acao: '<a class="botao" href="#/facturas/nova">Nova factura</a>',
              })}
        </div>
      `,
    });

    zona.querySelector('[data-pesquisa]')?.addEventListener('input', (evento) => {
      estado.pesquisa = evento.target.value;
      const posicao = evento.target.selectionStart;
      renderLista();
      const campo = zona.querySelector('[data-pesquisa]');
      campo.focus();
      campo.setSelectionRange(posicao, posicao);
    });
    zona.querySelectorAll('[data-filtro]').forEach((botao) => {
      botao.addEventListener('click', () => {
        estado.filtro = botao.dataset.filtro;
        renderLista();
      });
    });
    zona.querySelector('[data-tipo]')?.addEventListener('change', (evento) => {
      estado.tipo = evento.target.value;
      renderLista();
    });
  }

  raiz.querySelector('[data-acao="exportar"]')?.addEventListener('click', () => {
    const lista = filtrar();
    if (!lista.length) {
      notificar('Não há documentos para exportar nesta vista.', 'erro');
      return;
    }
    descarregarFicheiro(csvDeDocumentos(lista), `af-documentos-${hojeIso()}.csv`, 'text/csv;charset=utf-8');
    notificar(`${lista.length} documento(s) exportados para CSV.`, 'sucesso');
  });

  renderLista();
  return raiz;
}
