import { abrirDialogo, campo, confirmarAcao, criar, esc, icone, lerCampos, mostrarProblemas, notificar } from '../dom.js';
import { cabecalhoVista, cartao, vazio } from '../componentes.js';
import { formatarKz, formatarPercentagem, lerCentimos, paraCampoNumero } from '../../core/money.js';

function opcoesTaxas(repo) {
  return repo.configuracao.faturacao.taxas
    .filter((taxa) => taxa.ativa)
    .map((taxa) => ({ valor: taxa.taxaBp, rotulo: `${taxa.rotulo} (${formatarPercentagem(taxa.taxaBp)})` }));
}

function formularioProduto(ctx, produto = null) {
  const { repo } = ctx;
  const base = produto || {
    descricao: '',
    referencia: '',
    unidade: 'un',
    precoUnitario: 0,
    taxaBp: repo.configuracao.faturacao.taxaPredefinidaBp,
  };
  const corpo = `
    <div class="formulario formulario--2" data-formulario>
      <div class="campo campo--largo">
        <label class="campo__rotulo" for="descricaoArtigo">Descrição *</label>
        <input class="entrada" id="descricaoArtigo" data-campo="descricao" value="${esc(base.descricao)}" placeholder="Ex.: Serviço de contabilidade mensal" />
      </div>
      ${campo({ rotulo: 'Referência', nome: 'referencia', valor: base.referencia, placeholder: 'Opcional' })}
      ${campo({ rotulo: 'Unidade', nome: 'unidade', valor: base.unidade, placeholder: 'un, h, m², kg' })}
      ${campo({
        rotulo: 'Preço unitário (Kz) *',
        nome: 'preco',
        valor: paraCampoNumero(base.precoUnitario),
        atributos: 'inputmode="decimal"',
        ajuda: 'Sem IVA. O imposto é calculado por linha na factura.',
      })}
      ${campo({ rotulo: 'Taxa de IVA', nome: 'taxaBp', valor: base.taxaBp, opcoes: opcoesTaxas(repo) })}
    </div>
  `;
  const acoes = [
    ...(produto
      ? [{
          rotulo: 'Eliminar',
          icone: 'apagar',
          accao: async () => {
            const confirmado = await confirmarAcao({
              titulo: 'Eliminar artigo?',
              mensagem: 'O artigo deixa de estar disponível para novas facturas. Documentos já emitidos não são alterados.',
              textoConfirmar: 'Eliminar',
            });
            if (!confirmado) return false;
            await repo.eliminarProduto(produto.id);
            notificar('Artigo eliminado.', 'sucesso');
            dialogo.fechar(true);
            ctx.recarregar();
            return false;
          },
        }]
      : []),
    { rotulo: 'Cancelar' },
    {
      rotulo: 'Guardar',
      icone: 'guardar',
      tipo: 'primario',
      fechar: false,
      accao: async ({ corpo: zona }) => {
        const valores = lerCampos(zona);
        const resultado = await repo.guardarProduto({
          ...base,
          descricao: valores.descricao,
          referencia: valores.referencia,
          unidade: valores.unidade,
          precoUnitario: lerCentimos(valores.preco),
          taxaBp: Number(valores.taxaBp) || 0,
        });
        if (!resultado.ok) {
          const { erros } = mostrarProblemas(zona.querySelector('[data-formulario]'), resultado.problemas);
          if (erros.length) return;
        }
        notificar(produto ? 'Artigo actualizado.' : 'Artigo criado.', 'sucesso');
        dialogo.fechar(true);
        ctx.recarregar();
      },
    },
  ];
  const dialogo = abrirDialogo({
    titulo: produto ? 'Editar artigo' : 'Novo artigo ou serviço',
    descricao: 'Os artigos servem para preencher linhas de factura com um clique.',
    corpo,
    acoes,
  });
  return dialogo;
}

export function vistaProdutos(ctx) {
  const { repo } = ctx;
  const estado = { pesquisa: '' };
  const raiz = criar(`
    <div>
      ${cabecalhoVista({
        titulo: 'Artigos e serviços',
        descricao: 'Catálogo de bens e serviços com preço e taxa de IVA por omissão.',
        acoes: `<button class="botao" data-acao="novo">${icone('adicionar')} Novo artigo</button>`,
      })}
      <div data-zona-lista></div>
    </div>
  `);

  function renderLista() {
    const produtos = repo.pesquisaProdutos(estado.pesquisa);
    const zona = raiz.querySelector('[data-zona-lista]');
    zona.innerHTML = cartao({
      titulo: `${repo.pesquisaProdutos('').length} artigo(s)`,
      corpo: `
        <div style="margin:-18px -20px -20px">
          <div class="filtros">
            <div class="pesquisa">
              ${icone('lupa')}
              <input class="entrada" data-pesquisa placeholder="Pesquisar artigo ou referência" value="${esc(estado.pesquisa)}" />
            </div>
          </div>
          ${produtos.length
            ? `<div class="lista">${produtos.map((produto) => `
                <button class="linha-lista" data-produto="${esc(produto.id)}">
                  <div class="linha-lista__principal">
                    <div class="linha-lista__titulo">${esc(produto.descricao)}</div>
                    <div class="linha-lista__meta">
                      ${produto.referencia ? `<span>Ref. ${esc(produto.referencia)}</span>` : ''}
                      <span>${esc(produto.unidade || 'un')}</span>
                      <span>IVA ${formatarPercentagem(produto.taxaBp)}</span>
                    </div>
                  </div>
                  <div class="linha-lista__valor">${formatarKz(produto.precoUnitario)}</div>
                </button>
              `).join('')}</div>`
            : vazio({
                iconeNome: 'artigo',
                titulo: estado.pesquisa ? 'Nenhum artigo encontrado' : 'Catálogo vazio',
                texto: estado.pesquisa ? 'Tente outro termo.' : 'Crie artigos para facturar mais depressa.',
                acao: estado.pesquisa ? '' : `<button class="botao" data-acao="novo">Novo artigo</button>`,
              })}
        </div>
      `,
    });

    zona.querySelector('[data-pesquisa]')?.addEventListener('input', (evento) => {
      estado.pesquisa = evento.target.value;
      const posicao = evento.target.selectionStart;
      renderLista();
      const novoCampo = zona.querySelector('[data-pesquisa]');
      novoCampo.focus();
      novoCampo.setSelectionRange(posicao, posicao);
    });
    zona.querySelectorAll('[data-produto]').forEach((botao) => {
      botao.addEventListener('click', () => {
        const produto = repo.produtoPorId(botao.dataset.produto);
        if (produto) formularioProduto(ctx, produto);
      });
    });
    zona.querySelectorAll('[data-acao="novo"]').forEach((botao) => {
      botao.addEventListener('click', () => formularioProduto(ctx));
    });
  }

  raiz.querySelector('[data-acao="novo"]').addEventListener('click', () => formularioProduto(ctx));
  renderLista();
  return raiz;
}
