/** Primeira configuração: dados da empresa e regras de facturação. */
import { criar, esc, icone, lerCampos, mostrarProblemas, notificar } from '../dom.js';
import { validarEmpresa, primeiroErro, REGIMES_IVA } from '../../core/validation.js';
import { formatarPercentagem } from '../../core/money.js';
import { abrirDialogo } from '../dom.js';

export function vistaOnboarding(ctx) {
  const { repo } = ctx;
  const config = repo.configuracao;
  const serieAtual = config.series[0] || { codigo: 'FT', rotulo: 'Factura', largura: 4 };
  const dados = {
    ...repo.empresa,
    serieCodigo: serieAtual.codigo,
    serieRotulo: serieAtual.rotulo,
    largura: serieAtual.largura,
    taxaPredefinidaBp: config.faturacao.taxaPredefinidaBp,
    diasVencimento: config.faturacao.diasVencimento,
    condicoesPagamento: config.faturacao.condicoesPagamento,
    localPrestacao: config.faturacao.localPrestacao,
  };
  let passo = 1;
  const raiz = criar('<div class="onboarding"></div>');

  function opcoesRegime() {
    return REGIMES_IVA.map((regime) => ({
      valor: regime.id,
      rotulo: regime.rotulo,
    }));
  }

  function opcoesTaxas() {
    return config.faturacao.taxas
      .filter((taxa) => taxa.ativa)
      .map((taxa) => ({ valor: taxa.taxaBp, rotulo: `${taxa.rotulo} (${formatarPercentagem(taxa.taxaBp)})` }));
  }

  function corpoPasso1() {
    return `
      <div class="formulario formulario--2" data-formulario>
        <div class="campo campo--largo">
          <label class="campo__rotulo" for="nome">Nome da empresa *</label>
          <input class="entrada" id="nome" data-campo="nome" value="${esc(dados.nome)}" placeholder="Ex.: Kianda Serviços, Lda." required />
        </div>
        <div class="campo">
          <label class="campo__rotulo" for="nif">NIF *</label>
          <input class="entrada" id="nif" data-campo="nif" inputmode="numeric" value="${esc(dados.nif)}" placeholder="10 dígitos" />
          <span class="campo__ajuda">Número de Identificação Fiscal que consta no cartão de contribuinte.</span>
        </div>
        <div class="campo">
          <label class="campo__rotulo" for="regimeIva">Regime de IVA *</label>
          <select class="seleccao" id="regimeIva" data-campo="regimeIva">
            ${opcoesRegime().map((o) => `<option value="${o.valor}" ${o.valor === dados.regimeIva ? 'selected' : ''}>${esc(o.rotulo)}</option>`).join('')}
          </select>
          <span class="campo__ajuda">Confirme o regime no Portal do Contribuinte antes de facturar.</span>
        </div>
        <div class="campo campo--largo">
          <label class="campo__rotulo" for="endereco">Endereço da sede *</label>
          <input class="entrada" id="endereco" data-campo="endereco" value="${esc(dados.endereco)}" placeholder="Rua, número, andar" />
        </div>
        <div class="campo">
          <label class="campo__rotulo" for="municipio">Município</label>
          <input class="entrada" id="municipio" data-campo="municipio" value="${esc(dados.municipio)}" placeholder="Ex.: Luanda" />
        </div>
        <div class="campo">
          <label class="campo__rotulo" for="provincia">Província</label>
          <input class="entrada" id="provincia" data-campo="provincia" value="${esc(dados.provincia)}" placeholder="Ex.: Luanda" />
        </div>
        <div class="campo">
          <label class="campo__rotulo" for="telefone">Telefone</label>
          <input class="entrada" id="telefone" data-campo="telefone" value="${esc(dados.telefone)}" placeholder="+244 …" />
        </div>
        <div class="campo">
          <label class="campo__rotulo" for="email">E-mail</label>
          <input class="entrada" id="email" type="email" data-campo="email" value="${esc(dados.email)}" placeholder="geral@empresa.ao" />
        </div>
      </div>
    `;
  }

  function corpoPasso2() {
    return `
      <div class="formulario formulario--2" data-formulario>
        <div class="campo">
          <label class="campo__rotulo" for="serieCodigo">Código da série *</label>
          <input class="entrada" id="serieCodigo" data-campo="serieCodigo" value="${esc(dados.serieCodigo)}" maxlength="8" />
          <span class="campo__ajuda">Ex.: FT. A numeração fica FT/ANO/0001.</span>
        </div>
        <div class="campo">
          <label class="campo__rotulo" for="largura">Dígitos do número</label>
          <select class="seleccao" id="largura" data-campo="largura">
            ${[3, 4, 5, 6].map((n) => `<option value="${n}" ${Number(dados.largura) === n ? 'selected' : ''}>${n} dígitos (ex.: ${String(1).padStart(n, '0')})</option>`).join('')}
          </select>
        </div>
        <div class="campo">
          <label class="campo__rotulo" for="taxaPredefinidaBp">Taxa de IVA por omissão</label>
          <select class="seleccao" id="taxaPredefinidaBp" data-campo="taxaPredefinidaBp">
            ${opcoesTaxas().map((o) => `<option value="${o.valor}" ${Number(o.valor) === Number(dados.taxaPredefinidaBp) ? 'selected' : ''}>${esc(o.rotulo)}</option>`).join('')}
          </select>
          <span class="campo__ajuda">Cada linha da factura pode usar outra taxa.</span>
        </div>
        <div class="campo">
          <label class="campo__rotulo" for="diasVencimento">Prazo de pagamento (dias)</label>
          <input class="entrada entrada--numero" id="diasVencimento" data-campo="diasVencimento" inputmode="numeric" value="${esc(dados.diasVencimento)}" />
        </div>
        <div class="campo">
          <label class="campo__rotulo" for="condicoesPagamento">Forma de pagamento habitual</label>
          <input class="entrada" id="condicoesPagamento" data-campo="condicoesPagamento" value="${esc(dados.condicoesPagamento)}" placeholder="Transferência bancária" />
        </div>
        <div class="campo">
          <label class="campo__rotulo" for="localPrestacao">Local de prestação</label>
          <input class="entrada" id="localPrestacao" data-campo="localPrestacao" value="${esc(dados.localPrestacao)}" placeholder="Luanda — Angola" />
        </div>
      </div>
    `;
  }

  function render() {
    const titulo = passo === 1 ? 'Vamos configurar a sua empresa' : 'Numeração e impostos';
    const descricao = passo === 1
      ? 'Estes dados aparecem em todas as facturas emitidas. Pode alterá-los mais tarde nas definições.'
      : 'Defina como os documentos são numerados e qual a taxa de IVA usada por omissão.';
    raiz.innerHTML = `
      <div class="onboarding__topo">
        <div class="marca" style="padding:0">
          <span class="marca__simbolo">A&amp;F</span>
          <span class="marca__texto">
            <span class="marca__nome">A&amp;F</span>
            <span class="marca__subtitulo">Facturação para Angola</span>
          </span>
        </div>
        <button class="botao botao--secundario botao--pequeno" data-acao="ajuda">${icone('ajuda')} Sobre o modo de preparação</button>
      </div>
      <div class="onboarding__conteudo">
        <div class="onboarding__cartao">
          <div class="passos" aria-hidden="true">
            <div class="passo passo--activo"></div>
            <div class="passo ${passo >= 2 ? 'passo--activo' : ''}"></div>
          </div>
          <h1 class="onboarding__titulo">${esc(titulo)}</h1>
          <p class="onboarding__descricao">${esc(descricao)}</p>
          <div data-zona-problemas></div>
          ${passo === 1 ? corpoPasso1() : corpoPasso2()}
          <div class="onboarding__rodape">
            ${passo === 2
              ? '<button class="botao botao--secundario" data-acao="voltar">Voltar</button>'
              : '<span></span>'}
            <button class="botao" data-acao="continuar">
              ${passo === 1 ? 'Continuar' : 'Criar empresa e começar'}
              ${icone('verificado')}
            </button>
          </div>
          <p class="onboarding__nota" style="color:#64748b">
            Os dados ficam guardados apenas neste dispositivo. Faça cópias de segurança regulares.
          </p>
          ${passo === 1 ? `
            <p class="onboarding__nota" style="margin-top:6px">
              <button class="botao botao--fantasma botao--pequeno" data-acao="demo">
                ${icone('relatorio')} Só quero experimentar — usar dados de demonstração
              </button>
            </p>` : ''}
        </div>
      </div>
    `;

    raiz.querySelector('[data-acao="demo"]')?.addEventListener('click', () => {
      abrirDialogo({
        titulo: 'Experimentar com dados de demonstração?',
        corpo: `<p class="limitado">A aplicação fica com uma empresa fictícia (Kianda Serviços, Lda.), quatro clientes, cinco artigos, facturas, uma factura anulada e uma nota de crédito. Nada é real e pode apagar tudo nas definições.</p>`,
        acoes: [
          { rotulo: 'Cancelar' },
          {
            rotulo: 'Carregar demonstração',
            tipo: 'primario',
            fechar: false,
            accao: async ({ fechar }) => {
              await repo.carregarDemonstracao();
              notificar('Dados de demonstração carregados.', 'sucesso');
              fechar(true);
              ctx.ir('#/');
            },
          },
        ],
      });
    });

    raiz.querySelector('[data-acao="ajuda"]')?.addEventListener('click', () => {
      abrirDialogo({
        titulo: 'Porque é que o A&F diz que está em preparação?',
        corpo: `
          <p class="limitado" style="margin-bottom:10px">
            A emissão de facturas em Angola exige software validado pela AGT (Administração Geral Tributária)
            para os contribuintes sujeitos a essa obrigação. O A&F ainda não tem esse processo concluído nem
            qualquer certificado atribuído.
          </p>
          <p class="limitado">
            Por isso, esta versão funciona em <strong>modo de preparação</strong>: permite organizar empresa,
            clientes, artigos e documentos, mas cada PDF sai marcado como documento de preparação e não
            substitui uma factura válida para efeitos fiscais.
          </p>
        `,
        acoes: [{ rotulo: 'Entendi', tipo: 'primario' }],
      });
    });

    raiz.querySelector('[data-acao="voltar"]')?.addEventListener('click', () => {
      Object.assign(dados, lerCampos(raiz));
      passo = 1;
      render();
    });

    raiz.querySelector('[data-acao="continuar"]')?.addEventListener('click', async () => {
      Object.assign(dados, lerCampos(raiz));
      const zona = raiz.querySelector('[data-zona-problemas]');
      if (passo === 1) {
        const problemas = validarEmpresa(dados);
        const zonaProblemas = zona;
        zonaProblemas.innerHTML = '';
        const form = raiz.querySelector('[data-formulario]');
        const { erros } = mostrarProblemas(form, problemas);
        if (erros.length) {
          zonaProblemas.innerHTML = `<div class="aviso aviso--erro" style="margin-bottom:16px">${icone('alerta')}<div>${esc(erros[0].mensagem)}</div></div>`;
          return;
        }
        passo = 2;
        render();
        return;
      }
      await concluir();
    });
  }

  async function concluir() {
    const resultadoEmpresa = await repo.guardarEmpresa(
      {
        nome: dados.nome,
        nif: dados.nif,
        endereco: dados.endereco,
        municipio: dados.municipio,
        provincia: dados.provincia,
        telefone: dados.telefone,
        email: dados.email,
        regimeIva: dados.regimeIva,
      },
      { concluirOnboarding: true },
    );
    if (!resultadoEmpresa.ok) {
      notificar(primeiroErro(resultadoEmpresa.problemas)?.mensagem || 'Verifique os dados da empresa.', 'erro');
      passo = 1;
      render();
      return;
    }
    await repo.guardarFaturacao({
      taxaPredefinidaBp: Number(dados.taxaPredefinidaBp) || 0,
      diasVencimento: Math.max(0, Number(dados.diasVencimento) || 0),
      condicoesPagamento: dados.condicoesPagamento,
      localPrestacao: dados.localPrestacao || `${dados.municipio || ''}${dados.provincia ? ` — ${dados.provincia}` : ''}`,
    });
    await repo.guardarSerie({
      id: repo.configuracao.series[0]?.id || 'serie-ft',
      codigo: dados.serieCodigo || 'FT',
      rotulo: dados.serieRotulo || 'Factura',
      largura: Number(dados.largura) || 4,
    });
    notificar('Empresa criada. Bem-vindo ao A&F.', 'sucesso');
    ctx.ir('#/');
  }

  render();
  return raiz;
}
