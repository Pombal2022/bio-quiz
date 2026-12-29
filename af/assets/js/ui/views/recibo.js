/** Registo de um pagamento: emite o recibo contra uma factura emitida. */
import { criar, esc, icone, notificar, abrirDialogo, lerCampos } from '../dom.js';
import { aviso, cabecalhoVista, cartao, migalhas, seloEstado } from '../componentes.js';
import {
  formatarKz,
  formatarNumero,
  lerCentimos,
  paraCampoNumero,
} from '../../core/money.js';
import { formatarData, hojeIso } from '../../core/format.js';
import { FORMAS_PAGAMENTO } from '../../core/validation.js';
import { ESTADO } from '../../data/repositorio.js';

export function vistaRecibo(ctx, { id }) {
  const { repo } = ctx;
  const factura = repo.faturaPorId(id);

  if (!factura || factura.tipo !== 'factura') {
    return criar(`
      <div>
        ${cabecalhoVista({ titulo: 'Factura não encontrada', descricao: 'Os recibos registam-se a partir de uma factura emitida.' })}
        <a class="botao botao--secundario" href="#/facturas">${icone('voltar')} Voltar às facturas</a>
      </div>
    `);
  }

  const situacao = repo.estadoPagamento(factura);
  const series = repo.seriesDoTipo('recibo');
  const podeReceber = factura.estado === ESTADO.EMITIDA && situacao.devido > 0 && series.length > 0;

  if (!podeReceber) {
    const motivo = factura.estado !== ESTADO.EMITIDA
      ? 'Esta factura está anulada (ou ainda é rascunho): não há nada a receber.'
      : situacao.devido <= 0
        ? 'Esta factura já está totalmente liquidada.'
        : 'Não existe série activa de recibos. Crie uma em Definições → Séries de numeração.';
    return criar(`
      <div>
        ${migalhas([{ rotulo: 'Facturas', href: '#/facturas' }, { rotulo: factura.numero || 'Rascunho', href: `#/facturas/${esc(factura.id)}` }, { rotulo: 'Recibo' }])}
        ${cabecalhoVista({ titulo: 'Registar pagamento', descricao: `Factura ${esc(factura.numero || '')} · ${seloEstado(factura.estado)}` })}
        ${aviso('atencao', `<strong>Não é possível emitir recibo.</strong> ${esc(motivo)}`)}
        <a class="botao botao--secundario" href="#/facturas/${esc(factura.id)}" style="margin-top:16px">${icone('voltar')} Voltar à factura</a>
      </div>
    `);
  }

  const modelo = {
    valor: situacao.devido,
    dataPagamento: hojeIso(),
    formaPagamento: factura.formaPagamento || 'Transferência bancária',
    referencia: '',
    observacoes: '',
    serieId: series[0].id,
  };

  const raiz = criar(`
    <div>
      ${migalhas([{ rotulo: 'Facturas', href: '#/facturas' }, { rotulo: factura.numero, href: `#/facturas/${esc(factura.id)}` }, { rotulo: 'Recibo' }])}
      ${cabecalhoVista({
        titulo: 'Registar pagamento',
        descricao: `${esc(factura.numero)} · ${esc(factura.cliente?.nome || '')} · total ${formatarKz(factura.totais?.total || 0)} · por receber ${formatarKz(situacao.devido)}.`,
        acoes: `<a class="botao botao--secundario" href="#/facturas/${esc(factura.id)}">${icone('voltar')} Voltar à factura</a>`,
      })}

      <div class="editor-grelha">
        <div class="editor">
          ${cartao({
            titulo: 'Dados do pagamento',
            descricao: 'O recibo fica com numeração própria e liga-se a esta factura.',
            corpo: `
              <div class="formulario formulario--2" data-formulario>
                <div class="campo">
                  <label class="campo__rotulo" for="valor">Valor recebido (Kz) *</label>
                  <input class="entrada entrada--numero" id="valor" data-campo="valor" inputmode="decimal"
                    value="${esc(paraCampoNumero(modelo.valor))}" />
                  <span class="campo__ajuda">Máximo: ${formatarKz(situacao.devido)} em falta.</span>
                </div>
                <div class="campo">
                  <label class="campo__rotulo" for="dataPagamento">Data do pagamento</label>
                  <input class="entrada" id="dataPagamento" type="date" data-campo="dataPagamento" value="${esc(modelo.dataPagamento)}" />
                </div>
                <div class="campo">
                  <label class="campo__rotulo" for="formaPagamento">Forma de pagamento *</label>
                  <select class="seleccao" id="formaPagamento" data-campo="formaPagamento">
                    ${FORMAS_PAGAMENTO.map((forma) => `<option value="${esc(forma)}" ${forma === modelo.formaPagamento ? 'selected' : ''}>${esc(forma)}</option>`).join('')}
                  </select>
                </div>
                <div class="campo">
                  <label class="campo__rotulo" for="referencia">Referência</label>
                  <input class="entrada" id="referencia" data-campo="referencia" placeholder="Ex.: TRF-2026-0451, cheque n.º …" />
                </div>
                <div class="campo campo--largo">
                  <label class="campo__rotulo" for="observacoes">Observações (opcional)</label>
                  <textarea class="area-texto" id="observacoes" data-campo="observacoes" placeholder="Ex.: adiantamento de 50%; pagamento parcial acordado."></textarea>
                </div>
              </div>
            `,
          })}

          ${cartao({
            titulo: 'Factura a liquidar',
            corpo: `
              <div class="definicoes-lista">
                <div class="definicoes-lista__linha"><span>Número</span><strong class="mono">${esc(factura.numero)}</strong></div>
                <div class="definicoes-lista__linha"><span>Cliente</span><strong>${esc(factura.cliente?.nome || '—')}</strong></div>
                <div class="definicoes-lista__linha"><span>Emissão</span><strong>${formatarData(factura.dataEmissao)}</strong></div>
                <div class="definicoes-lista__linha"><span>Vencimento</span><strong>${formatarData(factura.dataVencimento) || '—'}</strong></div>
                <div class="definicoes-lista__linha"><span>Total</span><strong class="numero">${formatarKz(factura.totais?.total || 0)}</strong></div>
                <div class="definicoes-lista__linha"><span>Já creditado</span><strong class="numero">- ${formatarKz(situacao.creditado)}</strong></div>
                <div class="definicoes-lista__linha"><span>Já recebido</span><strong class="numero">- ${formatarKz(situacao.recebido)}</strong></div>
                <div class="definicoes-lista__linha"><span>Por receber</span><strong class="numero">${formatarKz(situacao.devido)}</strong></div>
              </div>
            `,
          })}
        </div>

        <div class="grelha" style="gap:16px">
          ${cartao({
            titulo: 'Resumo do recibo',
            corpo: `
              <div class="resumo-totais" data-resumo>
                <div class="resumo-totais__linha"><span>Valor recebido</span><span data-total>${formatarKz(modelo.valor)}</span></div>
                <div class="resumo-totais__linha resumo-totais__linha--total"><span>Total do recibo</span><span data-total-final>${formatarKz(modelo.valor)}</span></div>
                <p class="pequeno muted" style="margin:0" data-restante>
                  Ficam ${formatarKz(Math.max(0, situacao.devido - modelo.valor))} por receber.
                </p>
              </div>
            `,
            rodape: `<button class="botao botao--bloco" data-acao="emitir">${icone('verificado')} Emitir recibo</button>`,
          })}
          ${cartao({
            titulo: 'Numeração',
            corpo: `
              <div class="definicoes-lista">
                <div class="definicoes-lista__linha"><span>Série</span><strong class="mono" data-serie-codigo>${esc(series[0].codigo)}</strong></div>
                <div class="definicoes-lista__linha"><span>Próximo número</span><strong class="mono" data-proximo>${esc(repo.preverNumero(modelo.serieId, modelo.dataPagamento).numero)}</strong></div>
              </div>
              <p class="pequeno muted" style="margin-top:10px">
                O recibo não altera a factura: só registra que foi recebido dinheiro.
              </p>
            `,
          })}
        </div>
      </div>
    </div>
  `);

  function actualizar() {
    const restante = situacao.devido - modelo.valor;
    raiz.querySelector('[data-total]').textContent = formatarKz(modelo.valor);
    raiz.querySelector('[data-total-final]').textContent = formatarKz(modelo.valor);
    const zona = raiz.querySelector('[data-restante]');
    if (restante < 0) {
      zona.textContent = `Excede o valor em falta (${formatarKz(situacao.devido)}).`;
      zona.style.color = 'var(--vermelho)';
    } else {
      zona.textContent = restante === 0
        ? 'Com este recibo a factura fica totalmente liquidada.'
        : `Ficam ${formatarKz(restante)} por receber.`;
      zona.style.color = '';
    }
  }

  raiz.querySelector('[data-campo="valor"]').addEventListener('input', (evento) => {
    modelo.valor = lerCentimos(evento.target.value);
    actualizar();
  });
  raiz.querySelector('[data-campo="dataPagamento"]').addEventListener('change', (evento) => {
    modelo.dataPagamento = evento.target.value || hojeIso();
    raiz.querySelector('[data-proximo]').textContent = repo.preverNumero(modelo.serieId, modelo.dataPagamento).numero;
  });

  raiz.querySelector('[data-acao="emitir"]').addEventListener('click', async () => {
    Object.assign(modelo, lerCampos(raiz));
    modelo.valor = lerCentimos(raiz.querySelector('[data-campo="valor"]').value);

    const problemas = [];
    if (modelo.valor <= 0) problemas.push('Indique um valor recebido superior a zero.');
    if (modelo.valor > situacao.devido) problemas.push(`O valor excede o que está por receber (${formatarKz(situacao.devido)}).`);
    if (!modelo.formaPagamento) problemas.push('Escolha a forma de pagamento.');
    if (problemas.length) {
      abrirDialogo({
        titulo: 'Falta completar o recibo',
        corpo: `<ul style="margin:0;padding-left:18px">${problemas.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`,
        acoes: [{ rotulo: 'Corrigir', tipo: 'primario' }],
      });
      return;
    }

    const previsao = repo.preverNumero(modelo.serieId, modelo.dataPagamento);
    abrirDialogo({
      titulo: 'Emitir recibo?',
      descricao: `${previsao.numero} · ${formatarKz(modelo.valor)}`,
      corpo: `<p class="limitado">O recibo fica emitido com número definitivo e não pode ser alterado (só anulado, com motivo). A factura ${esc(factura.numero)} mantém-se emitida; o pagamento passa a constar nela.</p>`,
      acoes: [
        { rotulo: 'Voltar atrás' },
        {
          rotulo: 'Emitir',
          tipo: 'primario',
          fechar: false,
          accao: async ({ fechar }) => {
            const resultado = await repo.criarRecibo({
              facturaOrigemId: factura.id,
              valor: modelo.valor,
              dataPagamento: modelo.dataPagamento,
              formaPagamento: modelo.formaPagamento,
              referencia: modelo.referencia,
              observacoes: modelo.observacoes,
              serieId: modelo.serieId,
            });
            if (!resultado.ok) {
              const mensagem = (resultado.problemas || []).find((p) => p.nivel === 'erro')?.mensagem;
              notificar(mensagem || 'Não foi possível emitir o recibo.', 'erro');
              return;
            }
            notificar(`Recibo ${resultado.fatura.numero} emitido (${formatarKz(modelo.valor)}).`, 'sucesso');
            fechar(true);
            ctx.ir(`#/facturas/${resultado.fatura.id}`);
          },
        },
      ],
    });
  });

  actualizar();
  return raiz;
}
