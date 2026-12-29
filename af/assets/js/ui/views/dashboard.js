import { esc, icone } from '../dom.js';
import { aviso, cabecalhoVista, cartao, kpi, linhaFactura, vazio } from '../componentes.js';
import { formatarKz, formatarNumero } from '../../core/money.js';
import { formatarData, hojeIso } from '../../core/format.js';
import { criar } from '../dom.js';

function diasDesde(iso) {
  if (!iso) return Infinity;
  const diferenca = Date.now() - new Date(iso).getTime();
  return Math.floor(diferenca / 86400000);
}

export function vistaDashboard(ctx) {
  const { repo } = ctx;
  const hoje = hojeIso();
  const mes = hoje.slice(0, 7);
  const ano = Number(hoje.slice(0, 4));
  const stats = repo.estatisticas({ mes, ano });
  const ultimas = repo.faturas.slice(0, 6);
  const nomeMes = new Intl.DateTimeFormat('pt-PT', { month: 'long', year: 'numeric' }).format(new Date(`${mes}-01T12:00:00Z`));
  const empresa = repo.empresa;

  const nomeCurto = (empresa.nome || '').split(/[,\s]+/)[0] || '';

  const alertas = [];
  if (!repo.configuracao.seguranca?.ultimaCopiaEm || diasDesde(stats.ultimaCopiaEm) > 7) {
    alertas.push(aviso('atencao', `
      <strong>Sem cópia de segurança recente.</strong> Os dados vivem apenas neste dispositivo.
      <a href="#/definicoes">Exportar cópia agora</a>.
    `));
  }
  if (stats.vencidas > 0) {
    alertas.push(aviso('erro', `
      <strong>${stats.vencidas} factura(s) vencida(s)</strong> — ${formatarKz(stats.vencidoTotal)} por receber.
      <a href="#/facturas">Ver facturas</a>.
    `));
  }
  const orcamentosAbertos = repo.faturas.filter(
    (f) => f.tipo === 'orcamento' && f.estado === 'emitida' && !f.conversao,
  );
  if (orcamentosAbertos.length) {
    const expirados = orcamentosAbertos.filter((f) => f.dataVencimento && f.dataVencimento < hoje).length;
    alertas.push(aviso('info', `
      <strong>${orcamentosAbertos.length} orçamento(s) à espera de resposta</strong>${expirados ? `, ${expirados} já fora de validade` : ''}.
      <a href="#/orcamentos">Ver orçamentos</a>.
    `));
  }
  if (stats.rascunhos > 0) {
    alertas.push(aviso('info', `
      Tem <strong>${stats.rascunhos}</strong> ${stats.rascunhos === 1 ? 'rascunho' : 'rascunhos'} por emitir.
      <a href="#/facturas">Ver facturas</a>.
    `));
  }

  const raiz = criar(`
    <div>
      ${cabecalhoVista({
        titulo: nomeCurto ? `Olá, ${esc(nomeCurto)}` : 'Visão geral',
        descricao: `${esc(empresa.nome || 'A sua empresa')} · ${esc(nomeMes)}`,
        acoes: `
          <a class="botao botao--secundario" href="#/clientes">${icone('cliente')} Novo cliente</a>
          <a class="botao" href="#/facturas/nova">${icone('adicionar')} Nova factura</a>
        `,
      })}

      <div class="grelha" style="gap:16px">
        ${aviso('atencao', `
          <strong>Modo de preparação.</strong> O A&amp;F não está validado pela AGT: os documentos servem para
          organizar a facturação, não para efeitos fiscais. <a href="#/ajuda">Perceber o que falta</a>.
        `)}

        <div class="grelha grelha--kpi">
          ${kpi({ rotulo: 'Faturado em ' + nomeMes.split(' ')[0], valor: formatarKz(stats.totalMes), nota: `${stats.facturasMes} factura(s)${stats.notasCreditoMes ? ` · ${stats.notasCreditoMes} nota(s) de crédito` : ''}`, destaque: true })}
          ${kpi({
            rotulo: 'IVA liquidado no mês',
            valor: formatarKz(stats.ivaMes),
            nota: stats.creditadoMes
              ? `Facturas ${formatarKz(stats.faturadoBrutoMes)} − créditos ${formatarKz(stats.creditadoMes)}`
              : 'Somatório do imposto das facturas emitidas',
          })}
          ${kpi({ rotulo: `Faturação em ${ano}`, valor: formatarKz(stats.totalAno), nota: `${stats.anuladas} anulada(s) no total` })}
          ${kpi({
            rotulo: 'Por receber',
            valor: formatarKz(stats.porReceber),
            nota: stats.porReceberDocumentos
              ? `${stats.porReceberDocumentos} factura(s)${stats.vencidas ? ` · ${stats.vencidas} vencida(s)` : ''}`
              : 'Tudo liquidado',
          })}
        </div>

        ${alertas.length ? `<div class="grelha" style="gap:10px">${alertas.join('')}</div>` : ''}

        <div class="grelha grelha--lado">
          ${cartao({
            titulo: 'Últimos documentos',
            descricao: 'Os 6 documentos mais recentes desta empresa.',
            accoes: `<a class="botao botao--fantasma botao--pequeno" href="#/facturas">Ver todos</a>`,
            corpo: ultimas.length
              ? `<div class="lista" style="margin:-18px -20px -20px">${ultimas.map((f) => linhaFactura(
                f,
                formatarKz(f.totais?.total || 0),
                f.tipo === 'factura' ? repo.estadoPagamento(f) : null,
              )).join('')}</div>`
              : vazio({
                  iconeNome: 'factura',
                  titulo: 'Ainda não há facturas',
                  texto: 'Emita o primeiro documento para começar a acompanhar a facturação.',
                  acao: '<a class="botao" href="#/facturas/nova">Criar primeira factura</a>',
                }),
          })}

          <div class="grelha" style="gap:16px">
            ${cartao({
              titulo: `Resumo de ${ano}`,
              corpo: `
                <div class="definicoes-lista">
                  <div class="definicoes-lista__linha"><span>Total facturado</span><strong class="numero">${formatarKz(stats.totalAno)}</strong></div>
                  <div class="definicoes-lista__linha"><span>Documentos anulados</span><strong class="numero">${stats.anuladas}</strong></div>
                  <div class="definicoes-lista__linha"><span>Clientes activos no mês</span><strong class="numero">${stats.clientesMes}</strong></div>
                  <div class="definicoes-lista__linha"><span>Clientes na carteira</span><strong class="numero">${stats.totalClientes}</strong></div>
                  <div class="definicoes-lista__linha"><span>Artigos / serviços</span><strong class="numero">${stats.totalProdutos}</strong></div>
                  <div class="definicoes-lista__linha"><span>Última cópia de segurança</span><strong>${stats.ultimaCopiaEm ? formatarData(stats.ultimaCopiaEm) : 'nunca'}</strong></div>
                </div>
              `,
            })}
            ${cartao({
              titulo: 'Controlos de numeração',
              corpo: `
                <p class="pequeno muted" style="margin-bottom:10px">
                  A numeração é contínua por série e por ano. Os números são atribuídos só na emissão e nunca
                  são reutilizados, mesmo quando uma factura é anulada.
                </p>
                <div class="definicoes-lista">
                  ${repo.configuracao.series.map((serie) => {
                    const previsao = repo.preverNumero(serie.id, hoje);
                    const ultimo = repo.faturas.find((f) => f.serieId === serie.id && f.numero);
                    return `<div class="definicoes-lista__linha">
                      <span>Série ${esc(serie.codigo)}</span>
                      <strong class="mono">próximo: ${esc(previsao.numero)}</strong>
                    </div>${ultimo ? `<div class="definicoes-lista__linha"><span style="padding-left:12px">Último emitido</span><span class="mono">${esc(ultimo.numero)}</span></div>` : ''}`;
                  }).join('')}
                </div>
              `,
            })}
          </div>
        </div>

        <p class="pequeno muted" style="margin-top:4px">
          Valores em kwanzas (AOA). Total do mês não inclui documentos anulados. Imposto calculado por linha
          com arredondamento ao cêntimo: ${esc(formatarNumero(stats.ivaMes))} Kz de IVA no período.
        </p>
      </div>
    </div>
  `);

  return raiz;
}
