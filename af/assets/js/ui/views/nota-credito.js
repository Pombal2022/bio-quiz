import { criar, esc, icone, notificar, abrirDialogo } from '../dom.js';
import { aviso, cabecalhoVista, cartao, migalhas, seloEstado } from '../componentes.js';
import { calcularLinha, calcularTotais } from '../../core/taxes.js';
import {
  formatarKz,
  formatarNumero,
  formatarPercentagem,
  formatarQuantidade,
  lerMilesimos,
  paraCampoQuantidade,
} from '../../core/money.js';
import { formatarData, hojeIso } from '../../core/format.js';
import { ESTADO } from '../../data/repositorio.js';

export function vistaNotaCredito(ctx, { id }) {
  const { repo } = ctx;
  const factura = repo.faturaPorId(id);

  if (!factura || factura.tipo === 'nota-credito') {
    return criar(`
      <div>
        ${cabecalhoVista({ titulo: 'Factura não encontrada', descricao: 'As notas de crédito criam-se a partir de uma factura emitida.' })}
        <a class="botao botao--secundario" href="#/facturas">${icone('voltar')} Voltar às facturas</a>
      </div>
    `);
  }

  const saldo = repo.saldoFatura(factura.id);
  const series = repo.seriesDoTipo('nota-credito');
  const podeCreditar = factura.estado === ESTADO.EMITIDA && saldo > 0 && series.length > 0;

  const modelo = {
    serieId: series[0]?.id || null,
    dataEmissao: hojeIso(),
    motivo: '',
    observacoes: '',
    linhas: (factura.linhas || []).map((linha) => ({
      ...linha,
      quantidadeOriginal: linha.quantidade,
      quantidade: linha.quantidade,
      incluida: true,
    })),
  };

  if (!podeCreditar) {
    const motivoBloqueio = factura.estado !== ESTADO.EMITIDA
      ? 'Esta factura não está emitida (rascunho) ou já foi anulada: não há nada a creditar.'
      : saldo <= 0
        ? 'Esta factura já foi creditada na totalidade.'
        : 'Não existe série activa de notas de crédito. Crie uma em Definições → Séries de numeração.';
    return criar(`
      <div>
        ${migalhas([{ rotulo: 'Facturas', href: '#/facturas' }, { rotulo: factura.numero || 'Rascunho', href: `#/facturas/${esc(factura.id)}` }, { rotulo: 'Nota de crédito' }])}
        ${cabecalhoVista({ titulo: 'Nota de crédito', descricao: `Factura ${esc(factura.numero || '')} · ${seloEstado(factura.estado)}` })}
        ${aviso('atencao', `<strong>Não é possível emitir nota de crédito.</strong> ${esc(motivoBloqueio)}`)}
        <a class="botao botao--secundario" href="#/facturas/${esc(factura.id)}" style="margin-top:16px">${icone('voltar')} Voltar à factura</a>
      </div>
    `);
  }

  const raiz = criar(`
    <div>
      ${migalhas([{ rotulo: 'Facturas', href: '#/facturas' }, { rotulo: factura.numero, href: `#/facturas/${esc(factura.id)}` }, { rotulo: 'Nota de crédito' }])}
      ${cabecalhoVista({
        titulo: 'Nota de crédito',
        descricao: `Corrige a factura ${esc(factura.numero)} de ${formatarData(factura.dataEmissao)} · total ${formatarKz(factura.totais?.total || 0)} · saldo a creditar ${formatarKz(saldo)}.`,
        acoes: `<a class="botao botao--secundario" href="#/facturas/${esc(factura.id)}">${icone('voltar')} Voltar à factura</a>`,
      })}

      <div class="editor-grelha">
        <div class="editor">
          ${cartao({
            titulo: 'Motivo da correcção',
            descricao: 'O motivo fica impresso na nota de crédito e no registo de auditoria.',
            corpo: `
              <div class="formulario">
                <div class="campo">
                  <label class="campo__rotulo" for="motivo">Motivo *</label>
                  <textarea class="area-texto" id="motivo" data-campo="motivo" placeholder="Ex.: devolução de 2 unidades; formação cancelada; preço facturado acima do acordado.">${esc(modelo.motivo)}</textarea>
                  <span class="campo__ajuda">Mínimo 8 caracteres.</span>
                </div>
                <div class="formulario formulario--2">
                  <div class="campo">
                    <label class="campo__rotulo" for="dataEmissao">Data da nota de crédito</label>
                    <input class="entrada" id="dataEmissao" type="date" data-campo="dataEmissao" value="${esc(modelo.dataEmissao)}" />
                  </div>
                  <div class="campo">
                    <label class="campo__rotulo" for="serie">Série</label>
                    <select class="seleccao" id="serie" data-campo="serie">
                      ${series.map((serie) => `<option value="${esc(serie.id)}" ${serie.id === modelo.serieId ? 'selected' : ''}>${esc(serie.codigo)} — ${esc(serie.rotulo)}</option>`).join('')}
                    </select>
                  </div>
                </div>
                <div class="campo">
                  <label class="campo__rotulo" for="observacoes">Observações (opcional)</label>
                  <textarea class="area-texto" id="observacoes" data-campo="observacoes" placeholder="Ex.: o valor será abatido na próxima liquidação.">${esc(modelo.observacoes)}</textarea>
                </div>
              </div>
            `,
          })}

          ${cartao({
            titulo: 'Valores a creditar',
            descricao: 'Ajuste as quantidades a creditar. As linhas com quantidade zero não entram no documento.',
            corpo: `
              <div class="tabela-envolvente">
                <table class="tabela">
                  <thead>
                    <tr>
                      <th>Descrição</th>
                      <th class="agora">Qtd. facturada</th>
                      <th class="agora">Qtd. a creditar</th>
                      <th class="agora">Preço unit.</th>
                      <th class="agora">IVA</th>
                      <th class="agora">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${modelo.linhas.map((linha) => `
                      <tr data-linha="${esc(linha.id)}">
                        <td>${esc(linha.descricao)}</td>
                        <td class="agora">${formatarQuantidade(linha.quantidadeOriginal)}</td>
                        <td class="agora">
                          <input class="entrada entrada--numero" style="max-width:110px" data-quantidade
                            inputmode="decimal" value="${esc(paraCampoQuantidade(linha.quantidade))}"
                            aria-label="Quantidade a creditar de ${esc(linha.descricao)}" />
                        </td>
                        <td class="agora">${formatarNumero(linha.precoUnitario)}</td>
                        <td class="agora">${formatarPercentagem(linha.taxaBp)}</td>
                        <td class="agora" data-total-linha>${formatarKz(calcularLinha(linha).total)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            `,
          })}
        </div>

        <div class="grelha" style="gap:16px">
          ${cartao({
            titulo: 'Resumo do crédito',
            corpo: `<div class="resumo-totais" data-resumo></div>`,
            rodape: `
              <button class="botao botao--bloco" data-acao="emitir">${icone('verificado')} Emitir nota de crédito</button>
            `,
          })}
          ${cartao({
            titulo: 'Numeração',
            corpo: `
              <div class="definicoes-lista">
                <div class="definicoes-lista__linha"><span>Série</span><strong class="mono" data-serie-codigo>${esc(series[0].codigo)}</strong></div>
                <div class="definicoes-lista__linha"><span>Próximo número</span><strong class="mono" data-proximo>${esc(repo.preverNumero(modelo.serieId, modelo.dataEmissao).numero)}</strong></div>
                <div class="definicoes-lista__linha"><span>Saldo da factura</span><strong class="numero">${formatarKz(saldo)}</strong></div>
              </div>
              <p class="pequeno muted" style="margin-top:10px">
                A nota de crédito tem numeração própria e não altera o número da factura corrigida.
              </p>
            `,
          })}
        </div>
      </div>
    </div>
  `);

  function linhasParaDocumento() {
    return modelo.linhas
      .filter((linha) => linha.quantidade > 0)
      .map((linha) => ({
        id: linha.id,
        descricao: linha.descricao,
        quantidade: linha.quantidade,
        precoUnitario: linha.precoUnitario,
        descontoBp: linha.descontoBp,
        taxaBp: linha.taxaBp,
      }));
  }

  function actualizarResumo() {
    const totais = calcularTotais(linhasParaDocumento());
    const zona = raiz.querySelector('[data-resumo]');
    const excede = totais.total > saldo;
    zona.innerHTML = `
      <div class="resumo-totais__linha"><span>Subtotal</span><span>${formatarKz(totais.bruto)}</span></div>
      ${totais.desconto ? `<div class="resumo-totais__linha"><span>Desconto</span><span>- ${formatarKz(totais.desconto)}</span></div>` : ''}
      ${totais.porTaxa.map((grupo) => `
        <div class="resumo-totais__linha">
          <span>IVA ${formatarPercentagem(grupo.taxaBp)}</span><span>${formatarKz(grupo.imposto)}</span>
        </div>
      `).join('')}
      <div class="resumo-totais__linha resumo-totais__linha--total"><span>Total a creditar</span><span>${formatarKz(totais.total)}</span></div>
      <p class="pequeno ${excede ? '' : 'muted'}" style="margin:0;color:${excede ? 'var(--vermelho)' : ''}">
        ${excede
          ? `Excede o saldo disponível (${formatarKz(saldo)}). Reduza as quantidades.`
          : `Dentro do saldo: ficam ${formatarKz(saldo - totais.total)} disponíveis nesta factura.`}
      </p>
    `;
  }

  raiz.querySelectorAll('[data-linha]').forEach((linhaDom) => {
    const entrada = linhaDom.querySelector('[data-quantidade]');
    entrada.addEventListener('input', () => {
      const linha = modelo.linhas.find((l) => l.id === linhaDom.dataset.linha);
      if (!linha) return;
      const pedido = lerMilesimos(entrada.value);
      linha.quantidade = Math.max(0, Math.min(linha.quantidadeOriginal, pedido));
      linhaDom.querySelector('[data-total-linha]').textContent = formatarKz(calcularLinha(linha).total);
      actualizarResumo();
    });
  });

  raiz.querySelector('[data-campo="motivo"]').addEventListener('input', (evento) => {
    modelo.motivo = evento.target.value;
  });
  raiz.querySelector('[data-campo="observacoes"]').addEventListener('input', (evento) => {
    modelo.observacoes = evento.target.value;
  });
  raiz.querySelector('[data-campo="dataEmissao"]').addEventListener('change', (evento) => {
    modelo.dataEmissao = evento.target.value || hojeIso();
    raiz.querySelector('[data-proximo]').textContent = repo.preverNumero(modelo.serieId, modelo.dataEmissao).numero;
  });
  raiz.querySelector('[data-campo="serie"]').addEventListener('change', (evento) => {
    modelo.serieId = evento.target.value;
    const serie = series.find((s) => s.id === modelo.serieId);
    raiz.querySelector('[data-serie-codigo]').textContent = serie?.codigo || '—';
    raiz.querySelector('[data-proximo]').textContent = repo.preverNumero(modelo.serieId, modelo.dataEmissao).numero;
  });

  raiz.querySelector('[data-acao="emitir"]').addEventListener('click', async () => {
    const linhas = linhasParaDocumento();
    const totais = calcularTotais(linhas);
    const problemas = [];
    if (String(modelo.motivo).trim().length < 8) problemas.push('Indique o motivo da nota de crédito (mínimo 8 caracteres).');
    if (!linhas.length) problemas.push('Defina pelo menos uma quantidade a creditar.');
    if (totais.total <= 0) problemas.push('O valor do crédito tem de ser superior a zero.');
    if (totais.total > saldo) problemas.push('O crédito excede o saldo disponível nesta factura.');

    if (problemas.length) {
      abrirDialogo({
        titulo: 'Falta completar a nota de crédito',
        corpo: `<ul style="margin:0;padding-left:18px">${problemas.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`,
        acoes: [{ rotulo: 'Corrigir', tipo: 'primario' }],
      });
      return;
    }

    const previsao = repo.preverNumero(modelo.serieId, modelo.dataEmissao);
    abrirDialogo({
      titulo: 'Emitir nota de crédito?',
      descricao: `${previsao.numero} · ${formatarKz(totais.total)}`,
      corpo: `<p class="limitado">A nota de crédito fica emitida com número definitivo e não pode ser alterada (só anulada, com motivo). A factura ${esc(factura.numero)} mantém-se emitida e passa a mostrar o crédito associado.</p>`,
      acoes: [
        { rotulo: 'Voltar atrás' },
        {
          rotulo: 'Emitir',
          tipo: 'primario',
          fechar: false,
          accao: async ({ fechar }) => {
            const resultado = await repo.criarNotaCredito({
              facturaOrigemId: factura.id,
              linhas,
              motivo: modelo.motivo,
              dataEmissao: modelo.dataEmissao,
              observacoes: modelo.observacoes,
              serieId: modelo.serieId,
            });
            if (!resultado.ok) {
              const mensagens = (resultado.problemas || []).filter((p) => p.nivel === 'erro').map((p) => p.mensagem);
              notificar(mensagens[0] || 'Não foi possível emitir a nota de crédito.', 'erro');
              return;
            }
            notificar(`Nota de crédito ${resultado.fatura.numero} emitida.`, 'sucesso');
            fechar(true);
            ctx.ir(`#/facturas/${resultado.fatura.id}`);
          },
        },
      ],
    });
  });

  actualizarResumo();
  return raiz;
}
