/** Relatório anual: mapa mensal de facturação/IVA, IVA por taxa e clientes. */
import { criar, descarregarFicheiro, esc, icone, notificar } from '../dom.js';
import { aviso, cabecalhoVista, cartao, kpi, vazio } from '../componentes.js';
import { formatarKz, formatarPercentagem } from '../../core/money.js';
import { agingSaldos, anosDisponiveis, linhasCsvResumo, resumoDoAno } from '../../core/relatorios.js';
import { criarCsv } from '../../core/csv.js';
import { hojeIso } from '../../core/format.js';

export function vistaRelatorios(ctx) {
  const { repo } = ctx;
  const anoActual = Number(hojeIso().slice(0, 4));
  const anos = anosDisponiveis(repo.faturas, anoActual);
  let ano = anos.includes(anoActual) ? anoActual : anos[0] || anoActual;

  const raiz = criar(`
    <div>
      ${cabecalhoVista({
        titulo: 'Relatórios',
        descricao: 'Mapa mensal de facturação e IVA, com notas de crédito já abatidas.',
        acoes: `
          <label class="campo-inline">
            <span class="campo__rotulo">Exercício</span>
            <select class="seleccao" data-ano aria-label="Escolher exercício"></select>
          </label>
          <button class="botao botao--secundario" data-acao="exportar">${icone('descarregar')} Exportar CSV</button>
        `,
      })}
      <div data-conteudo></div>
    </div>
  `);

  const selectAno = raiz.querySelector('[data-ano]');
  selectAno.innerHTML = anos.map((valor) => `<option value="${valor}" ${valor === ano ? 'selected' : ''}>${valor}</option>`).join('');
  selectAno.addEventListener('change', (evento) => {
    ano = Number(evento.target.value);
    renderizar();
  });

  function tabelaMensal(resumo) {
    const linhas = resumo.meses.map((mes) => {
      const semMovimento = !mes.facturas && !mes.notas;
      return `
        <tr class="${semMovimento ? 'tabela__linha--vazia' : ''}">
          <td>${esc(mes.rotulo)}</td>
          <td class="agora">${mes.facturas || '—'}</td>
          <td class="agora">${mes.notas || '—'}</td>
          <td class="agora">${semMovimento ? '—' : formatarKz(mes.base)}</td>
          <td class="agora">${semMovimento ? '—' : formatarKz(mes.imposto)}</td>
          <td class="agora agora--forte">${semMovimento ? '—' : formatarKz(mes.total)}</td>
          <td class="agora">${mes.recibos || '—'}</td>
          <td class="agora">${mes.recebido ? formatarKz(mes.recebido) : '—'}</td>
        </tr>
      `;
    }).join('');

    return `
      <div class="tabela-envolvente">
        <table class="tabela tabela--relatorio">
          <thead>
            <tr>
              <th>Mês</th>
              <th class="agora">Facturas</th>
              <th class="agora">Notas de crédito</th>
              <th class="agora">Base tributável</th>
              <th class="agora">IVA</th>
              <th class="agora">Total líquido</th>
              <th class="agora">Recibos</th>
              <th class="agora">Recebido</th>
            </tr>
          </thead>
          <tbody>${linhas}</tbody>
          <tfoot>
            <tr>
              <td>Total ${resumo.ano}</td>
              <td class="agora">${resumo.totais.facturas}</td>
              <td class="agora">${resumo.totais.notas}</td>
              <td class="agora">${formatarKz(resumo.totais.base)}</td>
              <td class="agora">${formatarKz(resumo.totais.imposto)}</td>
              <td class="agora">${formatarKz(resumo.totais.total)}</td>
              <td class="agora">${resumo.totais.recibos}</td>
              <td class="agora">${formatarKz(resumo.totais.recebido)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    `;
  }

  function tabelaIva(resumo) {
    if (!resumo.porTaxa.length) {
      return '<p class="pequeno muted" style="margin:0">Sem IVA liquidado neste exercício.</p>';
    }
    return `
      <div class="tabela-envolvente">
        <table class="tabela">
          <thead>
            <tr><th>Taxa</th><th class="agora">Base</th><th class="agora">Imposto</th></tr>
          </thead>
          <tbody>
            ${resumo.porTaxa.map((grupo) => `
              <tr>
                <td>${grupo.taxaBp === 0 ? 'Isento / não sujeito' : formatarPercentagem(grupo.taxaBp)}</td>
                <td class="agora">${formatarKz(grupo.base)}</td>
                <td class="agora">${formatarKz(grupo.imposto)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function tabelaAging() {
    const situacao = agingSaldos(repo.faturasPorReceber());
    if (!situacao.documentos) {
      return '<p class="pequeno muted" style="margin:0">Nada por receber: todas as facturas estão liquidadas.</p>';
    }
    return `
      <div class="tabela-envolvente">
        <table class="tabela">
          <thead>
            <tr>
              <th>Intervalo</th>
              <th class="agora">Documentos</th>
              <th class="agora">Valor em dívida</th>
            </tr>
          </thead>
          <tbody>
            ${situacao.baldes.map((balde) => `
              <tr${balde.chave === '90-mais' && balde.valor ? ' class="tabela__linha--risco"' : ''}>
                <td>${esc(balde.rotulo)}</td>
                <td class="agora">${balde.documentos || '—'}</td>
                <td class="agora">${balde.valor ? formatarKz(balde.valor) : '—'}</td>
              </tr>
            `).join('')}
          </tbody>
          <tfoot>
            <tr>
              <td>Total por receber</td>
              <td class="agora">${situacao.documentos}</td>
              <td class="agora">${formatarKz(situacao.total)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    `;
  }

  function tabelaContas() {
    const contas = repo.contasCorrentes();
    if (!contas.length) {
      return '<p class="pequeno muted" style="margin:0">Sem facturas emitidas.</p>';
    }
    return `
      <div class="tabela-envolvente">
        <table class="tabela">
          <thead>
            <tr>
              <th>Cliente</th>
              <th class="agora">Facturado</th>
              <th class="agora">Creditado</th>
              <th class="agora">Recebido</th>
              <th class="agora">Em dívida</th>
              <th class="agora">Vencido</th>
            </tr>
          </thead>
          <tbody>
            ${contas.map((conta) => `
              <tr>
                <td>${esc(conta.nome)}</td>
                <td class="agora">${formatarKz(conta.facturado)}</td>
                <td class="agora">${conta.creditado ? `- ${formatarKz(conta.creditado)}` : '—'}</td>
                <td class="agora">${conta.recebido ? formatarKz(conta.recebido) : '—'}</td>
                <td class="agora agora--forte">${conta.emDivida ? formatarKz(conta.emDivida) : '—'}</td>
                <td class="agora"${conta.vencido ? ' style="color:var(--vermelho)"' : ''}>${conta.vencido ? formatarKz(conta.vencido) : '—'}</td>
              </tr>
            `).join('')}
          </tbody>
          <tfoot>
            <tr>
              <td>Total</td>
              <td class="agora">${formatarKz(contas.reduce((t, c) => t + c.facturado, 0))}</td>
              <td class="agora">- ${formatarKz(contas.reduce((t, c) => t + c.creditado, 0))}</td>
              <td class="agora">${formatarKz(contas.reduce((t, c) => t + c.recebido, 0))}</td>
              <td class="agora">${formatarKz(contas.reduce((t, c) => t + c.emDivida, 0))}</td>
              <td class="agora">${formatarKz(contas.reduce((t, c) => t + c.vencido, 0))}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    `;
  }

  function listaClientes(resumo) {
    const clientes = resumo.clientes.slice(0, 5);
    if (!clientes.length) {
      return '<p class="pequeno muted" style="margin:0">Ainda não há clientes com facturação neste exercício.</p>';
    }
    const maior = clientes[0].total || 1;
    return `
      <div class="barras">
        ${clientes.map((cliente) => `
          <div class="barras__linha">
            <div class="barras__topo">
              <span class="barras__nome">${esc(cliente.nome)}</span>
              <span class="barras__valor">${formatarKz(cliente.total)}</span>
            </div>
            <div class="barras__trilho">
              <div class="barras__preenchimento" style="width:${Math.max(4, Math.round((cliente.total / maior) * 100))}%"></div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderizar() {
    const resumo = resumoDoAno(repo.faturas, ano);
    const conteudo = raiz.querySelector('[data-conteudo]');

    if (!resumo.documentos) {
      conteudo.innerHTML = cartao({
        titulo: `Exercício ${ano}`,
        corpo: vazio({
          iconeNome: 'relatorio',
          titulo: 'Sem documentos emitidos neste ano',
          texto: 'Emita facturas (ou carregue os dados de demonstração) para ver o mapa mensal.',
          acao: '<a class="botao" href="#/facturas/nova">Criar factura</a>',
        }),
      });
      return;
    }

    conteudo.innerHTML = `
      <div class="grelha" style="gap:16px">
        <div class="grelha grelha--kpi">
          ${kpi({ rotulo: 'Facturado no ano (líquido)', valor: formatarKz(resumo.totais.total), nota: `${resumo.totais.facturas} factura(s) menos ${resumo.totais.notas} nota(s) de crédito`, destaque: true })}
          ${kpi({ rotulo: 'Base tributável', valor: formatarKz(resumo.totais.base), nota: 'Sem IVA incluído' })}
          ${kpi({ rotulo: 'IVA liquidado', valor: formatarKz(resumo.totais.imposto), nota: 'Depois de abater os créditos' })}
          ${kpi({
            rotulo: 'Recebido no ano',
            valor: formatarKz(resumo.totais.recebido),
            nota: resumo.totais.facturas
              ? `${Math.round((resumo.totais.recebido / resumo.totais.total) * 100) || 0}% do facturado líquido`
              : 'Sem facturação',
          })}
        </div>

        ${cartao({
          titulo: 'Mapa mensal',
          descricao: 'Só documentos emitidos. As notas de crédito entram com sinal negativo.',
          corpo: tabelaMensal(resumo),
        })}

        <div class="grelha grelha--lado">
          ${cartao({ titulo: 'IVA por taxa', descricao: 'Base e imposto do exercício.', corpo: tabelaIva(resumo) })}
          ${cartao({ titulo: 'Principais clientes', descricao: 'Total líquido facturado no ano.', corpo: listaClientes(resumo) })}
        </div>

        ${cartao({
          titulo: 'Antiguidade de saldos',
          descricao: 'Quanto está por receber, por tempo de atraso. Inclui todos os exercícios.',
          corpo: tabelaAging(),
        })}

        ${cartao({
          titulo: 'Contas correntes',
          descricao: 'Posição actual de cada cliente: facturado, recebido e em dívida (inclui anos anteriores).',
          corpo: tabelaContas(),
        })}

        ${aviso('atencao', `
          <strong>Mapa de gestão, não fiscal.</strong> Os valores servem para acompanhar o negócio. O apuramento
          do IVA a entregar deve ser confirmado com o seu contabilista e, quando aplicável, no Portal do Contribuinte.
        `)}
      </div>
    `;
  }

  raiz.querySelector('[data-acao="exportar"]').addEventListener('click', () => {
    const resumo = resumoDoAno(repo.faturas, ano);
    if (!resumo.documentos) {
      notificar('Não há documentos emitidos neste exercício.', 'erro');
      return;
    }
    const { cabecalho, linhas } = linhasCsvResumo(resumo);
    descarregarFicheiro(criarCsv(cabecalho, linhas), `af-mapa-mensal-${ano}.csv`, 'text/csv;charset=utf-8');
    notificar(`Mapa de ${ano} exportado para CSV.`, 'sucesso');
  });

  renderizar();
  return raiz;
}
