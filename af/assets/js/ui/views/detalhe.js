import {
  abrirDialogo,
  confirmarAcao,
  copiarTexto,
  criar,
  esc,
  icone,
  notificar,
} from '../dom.js';
import { aviso, cabecalhoVista, cartao, migalhas, seloEstado, seloPagamento, seloTipo } from '../componentes.js';
import { calcularLinha, calcularTotais } from '../../core/taxes.js';
import { formatarKz, formatarNumero, formatarPercentagem, formatarQuantidade } from '../../core/money.js';
import { formatarData, formatarDataHora, hojeIso } from '../../core/format.js';
import { textoLembreteCobranca } from '../../core/relatorios.js';
import { ESTADO } from '../../data/repositorio.js';
import { metaTipo } from '../../core/validation.js';
import { abrirPdfFatura, descarregarPdfFatura, partilharFatura } from '../pdf-utils.js';

function tabelaLinhas(linhas) {
  return `
    <table class="tabela-linhas-doc">
      <thead>
        <tr>
          <th>Descrição</th>
          <th class="agora">Qtd.</th>
          <th class="agora">Preço unit.</th>
          <th class="agora">Desc.</th>
          <th class="agora">IVA</th>
          <th class="agora">Total</th>
        </tr>
      </thead>
      <tbody>
        ${linhas.map((linha) => {
          const calculo = calcularLinha(linha);
          return `
            <tr>
              <td>${esc(linha.descricao || '—')}</td>
              <td class="agora">${formatarQuantidade(linha.quantidade)}</td>
              <td class="agora">${formatarNumero(linha.precoUnitario)}</td>
              <td class="agora">${linha.descontoBp ? formatarPercentagem(linha.descontoBp) : '—'}</td>
              <td class="agora">${formatarPercentagem(linha.taxaBp)}</td>
              <td class="agora">${formatarNumero(calculo.total)}</td>
            </tr>
          `;
        }).join('')}
      </tbody>
    </table>
  `;
}

function resumo(linhas, rotuloTotal = 'Total', retencao = 0) {
  const totais = calcularTotais(linhas);
  return `
    <div class="resumo-doc">
      <div class="resumo-doc__linha"><span>Subtotal</span><span>${formatarKz(totais.bruto)}</span></div>
      ${totais.desconto ? `<div class="resumo-doc__linha"><span>Desconto</span><span>- ${formatarKz(totais.desconto)}</span></div>` : ''}
      ${totais.porTaxa.map((grupo) => `
        <div class="resumo-doc__linha">
          <span>IVA ${formatarPercentagem(grupo.taxaBp)} <small class="muted">(base ${formatarNumero(grupo.base)})</small></span>
          <span>${formatarKz(grupo.imposto)}</span>
        </div>
      `).join('')}
      ${retencao ? `<div class="resumo-doc__linha"><span>Retenção na fonte</span><span>- ${formatarKz(retencao)}</span></div>` : ''}
      <div class="resumo-doc__linha resumo-doc__total"><span>${esc(rotuloTotal)}</span><span>${formatarKz(totais.total)}</span></div>
      ${retencao ? `<div class="resumo-doc__linha"><span>A receber</span><span>${formatarKz(totais.total - retencao)}</span></div>` : ''}
    </div>
  `;
}

export function vistaDetalhe(ctx, { id }) {
  const { repo } = ctx;
  const fatura = repo.faturaPorId(id);
  if (!fatura) {
    return criar(`
      <div>
        ${cabecalhoVista({ titulo: 'Documento não encontrado', descricao: 'Pode ter sido eliminado ou o endereço está incorrecto.' })}
        <a class="botao botao--secundario" href="#/facturas">${icone('voltar')} Voltar às facturas</a>
      </div>
    `);
  }

  const emitida = fatura.estado !== ESTADO.RASCUNHO;
  const anulada = fatura.estado === ESTADO.ANULADA;
  const ehNota = fatura.tipo === 'nota-credito';
  const ehRecibo = fatura.tipo === 'recibo';
  const ehFactura = fatura.tipo === 'factura';
  const ehOrcamento = fatura.tipo === 'orcamento';
  const linkVoltar = ehOrcamento ? '#/orcamentos' : '#/facturas';
  const notas = ehFactura ? repo.notasCreditoDaFatura(fatura.id) : [];
  const recibos = ehFactura ? repo.recibosDaFatura(fatura.id) : [];
  const situacao = ehFactura ? repo.estadoPagamento(fatura) : null;
  const saldo = ehFactura ? repo.saldoFatura(fatura.id) : 0;
  const podeCreditar = ehFactura && fatura.estado === ESTADO.EMITIDA && saldo > 0 && repo.seriesDoTipo('nota-credito').length > 0;
  const podeReceber = ehFactura && fatura.estado === ESTADO.EMITIDA && situacao.devido > 0 && repo.seriesDoTipo('recibo').length > 0;
  const historico = repo.dados.auditoria.filter((entrada) => entrada.entidadeId === fatura.id).slice(0, 8);
  const empresa = repo.empresa;

  const caixaAcoes = `
    <div class="painel-acoes">
      <button class="botao" data-acao="pdf">${icone('descarregar')} Descarregar PDF</button>
      <button class="botao botao--secundario" data-acao="abrir-pdf">${icone('factura')} Abrir PDF em nova janela</button>
      <button class="botao botao--secundario" data-acao="imprimir">${icone('imprimir')} Imprimir</button>
      <button class="botao botao--secundario" data-acao="partilhar">${icone('copia')} Partilhar</button>
      ${emitida && ehFactura ? `<button class="botao botao--secundario" data-acao="duplicar">${icone('duplicar')} Duplicar para novo rascunho</button>` : ''}
      ${podeReceber ? `<a class="botao" href="#/facturas/${esc(fatura.id)}/recibo">${icone('verificado')} Registar pagamento</a>` : ''}
      ${podeCreditar ? `<a class="botao botao--secundario" href="#/facturas/${esc(fatura.id)}/nota-credito">${icone('anular')} Emitir nota de crédito</a>` : ''}
      ${ehFactura && fatura.estado === ESTADO.EMITIDA && situacao.devido > 0 ? `<button class="botao botao--secundario" data-acao="lembrete">${icone('info')} Lembrete de cobrança</button>` : ''}
      ${ehOrcamento && fatura.estado === ESTADO.EMITIDA && !fatura.conversao ? `<button class="botao" data-acao="converter">${icone('factura')} Converter em factura</button>` : ''}
      ${ehOrcamento && fatura.conversao ? `<a class="botao botao--secundario" href="#/facturas/${esc(fatura.conversao.facturaId)}">${icone('factura')} Ver factura gerada</a>` : ''}
      ${fatura.estado === ESTADO.EMITIDA ? `<button class="botao botao--perigo-suave" data-acao="anular">${icone('anular')} Anular ${esc(metaTipo(fatura.tipo).rotulo.toLowerCase())}</button>` : ''}
      ${fatura.estado === ESTADO.RASCUNHO ? `
        <a class="botao botao--secundario" href="#/facturas/${esc(fatura.id)}/editar">${icone('editar')} Continuar a editar</a>
        <button class="botao" data-acao="emitir">${icone('verificado')} Emitir ${esc(metaTipo(fatura.tipo).rotulo.toLowerCase())}</button>
        <button class="botao botao--perigo-suave" data-acao="eliminar">${icone('apagar')} Eliminar rascunho</button>
      ` : ''}
    </div>
  `;

  const raiz = criar(`
    <div>
      ${migalhas([{ rotulo: ehOrcamento ? 'Orçamentos' : 'Facturas', href: linkVoltar }, { rotulo: fatura.numero || 'Rascunho' }])}
      ${cabecalhoVista({
        titulo: fatura.numero || (ehOrcamento ? 'Rascunho de orçamento' : 'Rascunho de factura'),
        descricao: `${esc(fatura.cliente?.nome || 'Sem cliente')} · ${formatarData(fatura.dataEmissao)} · ${seloEstado(fatura.estado)} ${seloTipo(fatura.tipo)} ${situacao && fatura.estado === ESTADO.EMITIDA ? seloPagamento(situacao.estado) : ''}`,
        acoes: '',
      })}

      <div class="grelha" style="gap:16px">
        ${anulada ? aviso('erro', `<strong>Documento anulado.</strong> Motivo: ${esc(fatura.cancelamento?.motivo || '—')} (${formatarDataHora(fatura.cancelamento?.data)}). O número ${esc(fatura.numero)} continua consumido e não é reutilizado.`) : ''}
        ${fatura.estado === ESTADO.RASCUNHO ? aviso('atencao', '<strong>Rascunho.</strong> Este documento ainda não tem número nem impressão digital. Só existe no dispositivo até ser emitido.') : ''}
        ${ehOrcamento ? aviso('info', `<strong>Orçamento.</strong> Proposta de preço${fatura.dataVencimento ? ` válida até ${formatarData(fatura.dataVencimento)}` : ' sem validade definida'} — não é uma factura nem tem valor fiscal.${fatura.conversao ? ` Deu origem à factura <a href="#/facturas/${esc(fatura.conversao.facturaId)}">${esc(fatura.conversao.numero || 'criada')}</a>.` : ''}`) : ''}
        ${ehRecibo ? aviso('info', `<strong>Recibo de pagamento.</strong> Recebido contra a factura ${fatura.documentoRelacionado?.numero ? `<a href="#/facturas/${esc(fatura.documentoRelacionado.id)}">${esc(fatura.documentoRelacionado.numero)}</a>` : '—'} — ${esc(fatura.formaPagamento || '—')}${fatura.referencia ? ` · ${esc(fatura.referencia)}` : ''}.`) : ''}
        ${ehNota ? aviso('info', `<strong>Nota de crédito.</strong> Corrige a factura ${fatura.documentoRelacionado?.numero ? `<a href="#/facturas/${esc(fatura.documentoRelacionado.id)}">${esc(fatura.documentoRelacionado.numero)}</a>` : '—'} de ${formatarData(fatura.documentoRelacionado?.dataEmissao)}. Motivo: ${esc(fatura.motivo || '—')}.`) : ''}

        <div class="detalhe-grelha">
          <div class="documento-preview">
            <div class="documento-preview__faixa"></div>
            <div class="documento-preview__corpo" style="${anulada ? 'opacity:.72' : ''}">
              <div style="display:flex;justify-content:space-between;gap:18px;flex-wrap:wrap">
                <div class="dados-empresa">
                  <strong>${esc(empresa.nome || 'Empresa')}</strong>
                  <span>${empresa.nif ? `NIF ${esc(empresa.nif)}` : 'NIF não definido'}</span>
                  <span>${esc([empresa.endereco, empresa.municipio].filter(Boolean).join(' · '))}</span>
                  <span>${esc([empresa.telefone, empresa.email].filter(Boolean).join(' · '))}</span>
                </div>
                <div style="text-align:right">
                  <div style="font-size:20px;font-weight:700;letter-spacing:-.02em">${esc(metaTipo(fatura.tipo).tituloPdf)}</div>
                  <div class="mono" style="font-weight:600;color:var(--verde-700)">${esc(fatura.numero || 'sem número')}</div>
                  <div class="pequeno muted">Emissão ${formatarData(fatura.dataEmissao)}</div>
                  ${fatura.dataVencimento ? `<div class="pequeno muted">Vencimento ${formatarData(fatura.dataVencimento)}</div>` : ''}
                </div>
              </div>

              <div style="display:flex;gap:24px;flex-wrap:wrap;margin-top:18px">
                <div style="min-width:220px">
                  <div class="pequeno muted" style="text-transform:uppercase;letter-spacing:.06em;font-weight:650">Facturado a</div>
                  <div style="font-weight:650;margin-top:4px">${esc(fatura.cliente?.nome || '—')}</div>
                  <div class="pequeno muted">${fatura.cliente?.nif ? `NIF ${esc(fatura.cliente.nif)}` : 'NIF não indicado'}</div>
                  ${fatura.cliente?.endereco ? `<div class="pequeno muted">${esc(fatura.cliente.endereco)}</div>` : ''}
                </div>
                <div>
                  <div class="pequeno muted" style="text-transform:uppercase;letter-spacing:.06em;font-weight:650">Detalhes</div>
                  <div class="pequeno" style="margin-top:4px">
                    <div>Local: ${esc(fatura.localPrestacao || '—')}</div>
                    <div>Pagamento: ${esc(fatura.formaPagamento || '—')}</div>
                    <div>Série: ${esc(fatura.serieCodigo)}/${esc(fatura.ano || '—')}</div>
                  </div>
                </div>
              </div>

              ${tabelaLinhas(fatura.linhas)}
              ${resumo(
                fatura.linhas,
                ehNota ? 'Total do crédito' : ehRecibo ? 'Total recebido' : 'Total',
                fatura.retencao || 0,
              )}

              ${fatura.observacoes ? `<div style="margin-top:16px"><div class="pequeno muted" style="text-transform:uppercase;letter-spacing:.06em;font-weight:650">Observações</div><p class="pequeno" style="margin-top:4px">${esc(fatura.observacoes)}</p></div>` : ''}

              <p class="pequeno" style="margin-top:18px;color:var(--ambar);font-weight:600">
                Documento de preparação — o A&amp;F não está validado pela AGT. Sem valor fiscal.
              </p>
            </div>
          </div>

          <div class="grelha" style="gap:16px">
            ${cartao({ titulo: 'Acções', corpo: caixaAcoes })}
            ${ehFactura && fatura.estado === ESTADO.EMITIDA ? cartao({
              titulo: 'Cobrança',
              corpo: `
                <div class="definicoes-lista">
                  <div class="definicoes-lista__linha"><span>Situação</span><span>${seloPagamento(situacao.estado) || '—'}</span></div>
                  <div class="definicoes-lista__linha"><span>Total da factura</span><strong class="numero">${formatarKz(fatura.totais?.total || 0)}</strong></div>
                  <div class="definicoes-lista__linha"><span>Creditado</span><strong class="numero">- ${formatarKz(situacao.creditado)}</strong></div>
                  <div class="definicoes-lista__linha"><span>Recebido</span><strong class="numero">- ${formatarKz(situacao.recebido)}</strong></div>
                  ${situacao.retido ? `<div class="definicoes-lista__linha"><span>Retenção na fonte</span><strong class="numero">- ${formatarKz(situacao.retido)}</strong></div>` : ''}
                  <div class="definicoes-lista__linha"><span>Por receber</span><strong class="numero">${formatarKz(situacao.devido)}</strong></div>
                  <div class="definicoes-lista__linha"><span>Vencimento</span><strong>${fatura.dataVencimento ? formatarData(fatura.dataVencimento) : 'à vista'}</strong></div>
                </div>

                ${notas.length ? `
                  <p class="pequeno muted" style="margin:14px 0 4px">Notas de crédito</p>
                  <div class="lista" style="margin:0 -20px">
                    ${notas.map((nota) => `
                      <a class="linha-lista" href="#/facturas/${esc(nota.id)}">
                        <div class="linha-lista__principal">
                          <div class="linha-lista__titulo">${esc(nota.numero)}</div>
                          <div class="linha-lista__meta"><span>${formatarData(nota.dataEmissao)}</span><span>${esc(nota.motivo || '')}</span></div>
                        </div>
                        <div class="linha-lista__valor">- ${formatarKz(nota.totais?.total || 0)}</div>
                      </a>
                    `).join('')}
                  </div>` : ''}

                ${recibos.length ? `
                  <p class="pequeno muted" style="margin:14px 0 4px">Recibos</p>
                  <div class="lista" style="margin:0 -20px">
                    ${recibos.map((recibo) => `
                      <a class="linha-lista" href="#/facturas/${esc(recibo.id)}">
                        <div class="linha-lista__principal">
                          <div class="linha-lista__titulo">${esc(recibo.numero)}</div>
                          <div class="linha-lista__meta"><span>${formatarData(recibo.dataEmissao)}</span><span>${esc(recibo.formaPagamento || '')}${recibo.referencia ? ` · ${esc(recibo.referencia)}` : ''}</span></div>
                        </div>
                        <div class="linha-lista__valor">+ ${formatarKz(recibo.totais?.total || 0)}</div>
                      </a>
                    `).join('')}
                  </div>` : ''}
                ${!notas.length && !recibos.length ? '<p class="pequeno muted" style="margin:14px 0 0">Sem correcções nem pagamentos registados.</p>' : ''}
              `,
              rodape: `
                <div class="grupo-botoes">
                  ${podeReceber ? `<a class="botao botao--pequeno" href="#/facturas/${esc(fatura.id)}/recibo">${icone('verificado')} Registar pagamento</a>` : ''}
                  ${podeCreditar ? `<a class="botao botao--secundario botao--pequeno" href="#/facturas/${esc(fatura.id)}/nota-credito">${icone('anular')} Emitir nota de crédito</a>` : ''}
                </div>
              `,
            }) : ''}
            ${cartao({
              titulo: 'Dados do documento',
              corpo: `
                <div class="definicoes-lista">
                  <div class="definicoes-lista__linha"><span>Estado</span><span>${seloEstado(fatura.estado)}</span></div>
                  <div class="definicoes-lista__linha"><span>Série</span><strong class="mono">${esc(fatura.serieCodigo)}</strong></div>
                  <div class="definicoes-lista__linha"><span>Sequência</span><strong class="numero">${fatura.sequencia ?? '—'}</strong></div>
                  <div class="definicoes-lista__linha"><span>Exercício</span><strong class="numero">${esc(fatura.ano ?? '—')}</strong></div>
                  <div class="definicoes-lista__linha"><span>Emitido em</span><span>${fatura.emitidaEm ? formatarDataHora(fatura.emitidaEm) : '—'}</span></div>
                  <div class="definicoes-lista__linha"><span>Regime de IVA</span><span>${esc(fatura.regimeIva || repo.empresa.regimeIva)}</span></div>
                </div>
                ${fatura.hash ? `
                  <div style="margin-top:12px">
                    <div class="pequeno muted" style="font-weight:650">Impressão digital de integridade (interna A&amp;F)</div>
                    <div class="mono" style="word-break:break-all;margin-top:4px">${esc(fatura.hash)}</div>
                    <button class="botao botao--fantasma botao--pequeno" data-acao="copiar-hash" style="margin-top:6px">${icone('copia')} Copiar</button>
                    <p class="pequeno muted" style="margin-top:6px">Não é o código da AGT: é um controlo interno que detecta alterações ao documento.</p>
                  </div>
                ` : ''}
              `,
            })}
            ${historico.length ? cartao({
              titulo: 'Histórico do documento',
              corpo: `<div class="lista" style="margin:-18px -20px -20px">${historico.map((entrada) => `
                <div class="linha-lista" style="cursor:default">
                  <div class="linha-lista__principal">
                    <div class="linha-lista__titulo pequeno">${esc(entrada.resumo)}</div>
                    <div class="linha-lista__meta"><span>${formatarDataHora(entrada.em)}</span></div>
                  </div>
                </div>`).join('')}</div>`,
            }) : ''}
          </div>
        </div>
      </div>
    </div>
  `);

  /* ------------------------------------------------------------------ acções */

  raiz.querySelector('[data-acao="pdf"]')?.addEventListener('click', () => {
    descarregarPdfFatura(repo, fatura);
    notificar('PDF gerado.', 'sucesso');
  });

  raiz.querySelector('[data-acao="partilhar"]')?.addEventListener('click', async () => {
    const resumo = `${metaTipo(fatura.tipo).rotulo} ${fatura.numero || ''} · ${repo.empresa.nome} · ${formatarKz(fatura.totais?.total || 0)}`;
    try {
      const resultado = await partilharFatura(repo, fatura, { texto: resumo });
      if (resultado.modo === 'manual') {
        descarregarPdfFatura(repo, fatura);
        copiarTexto(resumo);
        notificar('Este dispositivo não tem partilha nativa: o PDF foi descarregado e o resumo copiado.', 'info', 6000);
      }
    } catch (erro) {
      if (erro?.name !== 'AbortError') notificar('Não foi possível partilhar. Use «Descarregar PDF».', 'erro');
    }
  });

  raiz.querySelector('[data-acao="abrir-pdf"]')?.addEventListener('click', () => {
    abrirPdfFatura(repo, fatura);
  });

  raiz.querySelector('[data-acao="imprimir"]')?.addEventListener('click', () => {
    window.print();
  });

  raiz.querySelector('[data-acao="copiar-hash"]')?.addEventListener('click', () => {
    if (fatura.hash) copiarTexto(fatura.hash);
  });

  raiz.querySelector('[data-acao="duplicar"]')?.addEventListener('click', async () => {
    const resultado = await repo.duplicarFatura(fatura.id);
    if (resultado.ok) {
      notificar('Rascunho criado a partir deste documento.', 'sucesso');
      ctx.ir(`#/facturas/${resultado.fatura.id}/editar`);
    } else {
      notificar(resultado.mensagem || 'Não foi possível duplicar.', 'erro');
    }
  });

  raiz.querySelector('[data-acao="converter"]')?.addEventListener('click', () => {
    abrirDialogo({
      titulo: 'Converter em factura?',
      descricao: `${fatura.numero} · ${formatarKz(fatura.totais?.total || 0)}`,
      corpo: `<p class="limitado">É criado um <strong>rascunho de factura</strong> com o mesmo cliente e as mesmas linhas, com a data de hoje. Pode revê-lo antes de emitir. O orçamento continua registado e fica ligado à factura gerada.</p>`,
      acoes: [
        { rotulo: 'Cancelar' },
        {
          rotulo: 'Criar rascunho',
          tipo: 'primario',
          fechar: false,
          accao: async ({ fechar }) => {
            const resultado = await repo.converterOrcamentoEmFactura(fatura.id);
            if (!resultado.ok) {
              notificar(resultado.problemas?.[0]?.mensagem || 'Não foi possível converter.', 'erro');
              return;
            }
            notificar('Rascunho de factura criado a partir do orçamento.', 'sucesso');
            fechar(true);
            ctx.ir(`#/facturas/${resultado.fatura.id}/editar`);
          },
        },
      ],
    });
  });

  raiz.querySelector('[data-acao="lembrete"]')?.addEventListener('click', () => {
    const situacaoAtual = repo.estadoPagamento(fatura);
    const texto = textoLembreteCobranca({
      empresa: repo.empresa,
      fatura,
      devido: situacaoAtual.devido,
      vencimento: fatura.dataVencimento || fatura.dataEmissao,
      hoje: hojeIso(),
    });
    abrirDialogo({
      titulo: 'Lembrete de cobrança',
      descricao: `${fatura.numero} · ${formatarKz(situacaoAtual.devido)} em falta`,
      largo: true,
      corpo: `
        <textarea class="area-texto" data-texto-lembrete rows="10" style="height:auto">${esc(texto)}</textarea>
        <p class="pequeno muted" style="margin:10px 0 0">Edite à vontade antes de enviar. O texto não inclui dados bancários — acrescente-os se precisar.</p>
      `,
      acoes: [
        { rotulo: 'Fechar' },
        {
          rotulo: 'Copiar',
          fechar: false,
          accao: ({ corpo }) => {
            const campo = corpo.querySelector('[data-texto-lembrete]');
            copiarTexto(campo.value);
            notificar('Texto copiado. Cole no WhatsApp ou no e-mail.', 'sucesso');
          },
        },
        {
          rotulo: 'Enviar por WhatsApp',
          tipo: 'primario',
          fechar: false,
          accao: ({ corpo, fechar }) => {
            const telefone = String(fatura.cliente?.telefone || '').replace(/\D/g, '');
            const campo = corpo.querySelector('[data-texto-lembrete]');
            const url = `https://wa.me/${telefone ? telefone : ''}?text=${encodeURIComponent(campo.value)}`;
            window.open(url, '_blank', 'noopener');
            fechar(true);
          },
        },
      ],
    });
  });

  raiz.querySelector('[data-acao="anular"]')?.addEventListener('click', () => {
    const dialogo = abrirDialogo({
      titulo: `Anular ${metaTipo(fatura.tipo).rotulo.toLowerCase()} ${fatura.numero}?`,
      descricao: 'O número fica consumido e o documento guarda o motivo. Não é possível reverter a anulação.',
      corpo: `
        <div class="formulario">
          <div class="campo">
            <label class="campo__rotulo" for="motivoAnulacao">Motivo da anulação *</label>
            <textarea class="area-texto" id="motivoAnulacao" data-campo="motivo" placeholder="Ex.: preço unitário incorrecto na linha 2; cliente errado; documento duplicado."></textarea>
            <span class="campo__ajuda">Mínimo 8 caracteres. Fica registado na auditoria e no rodapé do PDF.</span>
          </div>
        </div>
      `,
      acoes: [
        { rotulo: 'Voltar atrás' },
        {
          rotulo: 'Anular factura',
          tipo: 'perigo',
          fechar: false,
          accao: async ({ corpo }) => {
            const motivo = corpo.querySelector('[data-campo="motivo"]').value;
            const resultado = await repo.anularFatura(fatura.id, motivo);
            if (!resultado.ok) {
              notificar(resultado.mensagem, 'erro');
              return;
            }
            notificar('Factura anulada e registada.', 'sucesso');
            dialogo.fechar(true);
            ctx.recarregar();
          },
        },
      ],
    });
  });

  raiz.querySelector('[data-acao="eliminar"]')?.addEventListener('click', async () => {
    const confirmado = await confirmarAcao({
      titulo: 'Eliminar rascunho?',
      mensagem: 'O rascunho é apagado definitivamente. Não consome nenhum número de factura.',
      textoConfirmar: 'Eliminar',
    });
    if (!confirmado) return;
    const resultado = await repo.eliminarRascunho(fatura.id);
    if (resultado.ok) {
      notificar('Rascunho eliminado.', 'sucesso');
      ctx.ir('#/facturas');
    } else {
      notificar(resultado.mensagem, 'erro');
    }
  });

  raiz.querySelector('[data-acao="emitir"]')?.addEventListener('click', async () => {
    const previsao = repo.preverNumero(fatura.serieId, fatura.dataEmissao);
    const confirmado = await confirmarAcao({
      titulo: 'Emitir factura?',
      mensagem: `O documento recebe o número ${previsao.numero}. Depois de emitido não pode ser editado: só anulado com motivo.`,
      textoConfirmar: 'Emitir',
      perigo: false,
    });
    if (!confirmado) return;
    const resultado = await repo.emitirFatura(fatura.id);
    if (!resultado.ok) {
      const mensagens = resultado.problemas.filter((p) => p.nivel === 'erro').map((p) => p.mensagem);
      abrirDialogo({
        titulo: 'Não foi possível emitir',
        corpo: `<ul style="margin:0;padding-left:18px">${(mensagens.length ? mensagens : ['Verifique os dados.']).map((m) => `<li>${esc(m)}</li>`).join('')}</ul>`,
        acoes: [{ rotulo: 'Corrigir', tipo: 'primario' }],
      });
      return;
    }
    notificar(`${metaTipo(fatura.tipo).rotulo} ${resultado.fatura.numero} ${ehOrcamento ? 'emitido' : 'emitida'}.`, 'sucesso');
    ctx.recarregar();
  });

  return raiz;
}
