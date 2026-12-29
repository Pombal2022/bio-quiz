import {
  abrirDialogo,
  campo,
  confirmarAcao,
  criar,
  descarregarFicheiro,
  esc,
  icone,
  lerCampos,
  mostrarProblemas,
  notificar,
} from '../dom.js';
import { aviso, cabecalhoVista, cartao } from '../componentes.js';
import { formatarDataHora, hojeIso } from '../../core/format.js';
import { formatarPercentagem } from '../../core/money.js';
import { REGIMES_IVA, TIPOS_DOCUMENTO } from '../../core/validation.js';
import { APP } from '../../app-config.js';

function formEmpresa(repo) {
  const empresa = repo.empresa;
  return `
    <div class="formulario formulario--2" data-formulario-empresa>
      ${campo({ rotulo: 'Nome da empresa *', nome: 'nome', valor: empresa.nome })}
      ${campo({ rotulo: 'NIF *', nome: 'nif', valor: empresa.nif, atributos: 'inputmode="numeric"' })}
      ${campo({ rotulo: 'Regime de IVA *', nome: 'regimeIva', valor: empresa.regimeIva, opcoes: REGIMES_IVA.map((r) => ({ valor: r.id, rotulo: r.rotulo })) })}
      ${campo({ rotulo: 'Actividade', nome: 'actividade', valor: empresa.actividade, placeholder: 'Ex.: prestação de serviços' })}
      ${campo({ rotulo: 'Endereço *', nome: 'endereco', valor: empresa.endereco })}
      ${campo({ rotulo: 'Município', nome: 'municipio', valor: empresa.municipio })}
      ${campo({ rotulo: 'Província', nome: 'provincia', valor: empresa.provincia })}
      ${campo({ rotulo: 'Telefone', nome: 'telefone', valor: empresa.telefone })}
      ${campo({ rotulo: 'E-mail', nome: 'email', valor: empresa.email })}
      ${campo({ rotulo: 'Website', nome: 'website', valor: empresa.website })}
      <div class="campo campo--largo grupo-botoes">
        <button class="botao" data-acao="guardar-empresa">${icone('guardar')} Guardar dados da empresa</button>
      </div>
    </div>
  `;
}

function formFaturacao(repo) {
  const faturacao = repo.configuracao.faturacao;
  return `
    <div class="formulario formulario--2" data-formulario-faturacao>
      ${campo({
        rotulo: 'Taxa de IVA por omissão',
        nome: 'taxaPredefinidaBp',
        valor: faturacao.taxaPredefinidaBp,
        opcoes: faturacao.taxas.filter((t) => t.ativa).map((t) => ({ valor: t.taxaBp, rotulo: `${t.rotulo} (${formatarPercentagem(t.taxaBp)})` })),
      })}
      ${campo({ rotulo: 'Prazo de pagamento (dias)', nome: 'diasVencimento', valor: faturacao.diasVencimento, atributos: 'inputmode="numeric"' })}
      ${campo({ rotulo: 'Forma de pagamento habitual', nome: 'condicoesPagamento', valor: faturacao.condicoesPagamento })}
      ${campo({ rotulo: 'Local de prestação', nome: 'localPrestacao', valor: faturacao.localPrestacao })}
      ${campo({ rotulo: 'Observações por omissão', nome: 'observacoesPredefinidas', valor: faturacao.observacoesPredefinidas, tipo: 'textarea' })}
      <div class="campo campo--largo grupo-botoes">
        <button class="botao" data-acao="guardar-faturacao">${icone('guardar')} Guardar definições</button>
      </div>
    </div>
  `;
}

function tabelaSeries(repo) {
  return `
    <div class="tabela-envolvente">
      <table class="tabela">
        <thead>
          <tr>
            <th>Tipo</th>
            <th>Código</th>
            <th>Designação</th>
            <th>Dígitos</th>
            <th>Próximo número</th>
            <th>Último emitido</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          ${repo.configuracao.series.map((serie) => {
            const previsao = repo.preverNumero(serie.id, hojeIso());
            const ultimo = repo.faturas.find((f) => f.serieId === serie.id && f.numero);
            return `
              <tr>
                <td>${esc((TIPOS_DOCUMENTO.find((t) => t.id === serie.tipo) || TIPOS_DOCUMENTO[0]).rotulo)}</td>
                <td class="mono">${esc(serie.codigo)}</td>
                <td>${esc(serie.rotulo)}</td>
                <td class="numero">${esc(serie.largura)}</td>
                <td class="mono">${esc(previsao.numero)}</td>
                <td class="mono">${ultimo ? esc(ultimo.numero) : '—'}</td>
                <td class="agora"><button class="botao botao--fantasma botao--pequeno" data-serie="${esc(serie.id)}">${icone('editar')} Editar</button></td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

export function vistaDefinicoes(ctx) {
  const { repo } = ctx;
  const config = repo.configuracao;
  const seguranca = config.seguranca;

  const raiz = criar(`
    <div>
      ${cabecalhoVista({
        titulo: 'Definições',
        descricao: 'Empresa, regras de facturação, séries de numeração e cópias de segurança.',
      })}

      <div class="grelha" style="gap:16px">
        ${cartao({ titulo: 'Empresa', descricao: 'Dados que aparecem no topo de cada factura.', corpo: formEmpresa(repo) })}
        ${cartao({ titulo: 'Facturação', descricao: 'Valores por omissão usados ao criar uma nova factura.', corpo: formFaturacao(repo) })}
        ${cartao({
          titulo: 'Séries de numeração',
          descricao: 'Cada série numera de forma contínua e cronológica, por ano económico.',
          accoes: `<button class="botao botao--secundario botao--pequeno" data-acao="nova-serie">${icone('adicionar')} Nova série</button>`,
          corpo: tabelaSeries(repo),
          rodape: `<p class="pequeno muted" style="margin:0">O código de uma série com documentos emitidos não pode ser alterado — crie uma série nova em vez disso.</p>`,
        })}

        ${cartao({
          titulo: 'Dados e segurança',
          descricao: 'O A&F guarda tudo neste dispositivo. A cópia de segurança é a sua única rede de protecção.',
          corpo: `
            <div class="definicoes-lista">
              <div class="definicoes-lista__linha"><span>Última cópia exportada</span><strong>${seguranca.ultimaCopiaEm ? formatarDataHora(seguranca.ultimaCopiaEm) : 'nunca'}</strong></div>
              <div class="definicoes-lista__linha"><span>Última verificação de integridade</span><strong>${seguranca.ultimaVerificacaoEm ? formatarDataHora(seguranca.ultimaVerificacaoEm) : 'nunca'}</strong></div>
              <div class="definicoes-lista__linha"><span>Documentos emitidos</span><strong class="numero">${repo.documentosEmitidos().length}</strong></div>
              <div class="definicoes-lista__linha"><span>Revisão dos dados</span><strong class="numero">${repo.dados.meta.revisao}</strong></div>
            </div>
            <div class="grupo-botoes" style="margin-top:14px">
              <button class="botao" data-acao="exportar">${icone('descarregar')} Exportar cópia</button>
              <button class="botao botao--secundario" data-acao="importar">${icone('copia')} Importar cópia</button>
              <button class="botao botao--secundario" data-acao="verificar">${icone('auditoria')} Verificar integridade</button>
              <button class="botao botao--fantasma" data-acao="restaurar">Restaurar versão anterior</button>
            </div>
            <input type="file" accept="application/json,.json" data-ficheiro style="display:none" />
          `,
        })}

        ${cartao({
          titulo: 'Dados de demonstração',
          descricao: 'Experimente a aplicação com uma empresa fictícia antes de introduzir os seus dados.',
          corpo: `
            ${repo.emDemonstracao
              ? aviso('info', '<strong>Está a usar dados de demonstração.</strong> Nada aqui é real: pode apagar tudo e recomeçar quando quiser.')
              : '<p class="pequeno muted" style="margin:0 0 12px">Carregar a demonstração substitui os dados actuais por uma empresa, clientes e documentos fictícios (com uma nota de crédito e uma factura anulada).</p>'}
            <div class="grupo-botoes">
              <button class="botao botao--secundario" data-acao="demo">${icone('relatorio')} Carregar dados de demonstração</button>
              <button class="botao botao--fantasma" data-acao="apagar-tudo">${icone('apagar')} Apagar tudo e recomeçar</button>
            </div>
          `,
        })}

        ${cartao({
          titulo: 'Modo de funcionamento',
          descricao: 'Estado de validação do software — não editável nesta versão.',
          corpo: `
            ${aviso('atencao', `<strong>Modo de preparação.</strong> O A&amp;F não tem validação nem certificação da AGT. Não existe número de certificação, código de software nem assinatura atribuídos, e a aplicação não os simula.`)}
            <div class="definicoes-lista" style="margin-top:12px">
              <div class="definicoes-lista__linha"><span>Versão do A&F</span><strong>${esc(APP.versao)}</strong></div>
              <div class="definicoes-lista__linha"><span>Modo</span><strong>${esc(APP.modoRotulo)}</strong></div>
              <div class="definicoes-lista__linha"><span>Validação AGT</span><strong>${config.software.validacaoAgt ? esc(config.software.validacaoAgt) : 'não atribuída'}</strong></div>
              <div class="definicoes-lista__linha"><span>Esquema de dados</span><strong>${esc(APP.esquemaDados)}</strong></div>
            </div>
            <p class="pequeno muted" style="margin-top:12px">
              O caminho para deixar de ser «modo de preparação» está descrito em <a href="#/ajuda">Conformidade e limites</a>.
            </p>
          `,
        })}
      </div>
    </div>
  `);

  /* ------------------------------------------------------------------ empresa */

  raiz.querySelector('[data-acao="guardar-empresa"]').addEventListener('click', async () => {
    const zona = raiz.querySelector('[data-formulario-empresa]');
    const valores = lerCampos(zona);
    const resultado = await repo.guardarEmpresa(valores, { regimeAnterior: repo.empresa.regimeIva });
    if (!resultado.ok) {
      mostrarProblemas(zona, resultado.problemas);
      notificar('Verifique os dados assinalados.', 'erro');
      return;
    }
    mostrarProblemas(zona, resultado.problemas);
    notificar('Dados da empresa guardados.', 'sucesso');
    ctx.recarregar();
  });

  raiz.querySelector('[data-acao="guardar-faturacao"]').addEventListener('click', async () => {
    const zona = raiz.querySelector('[data-formulario-faturacao]');
    const valores = lerCampos(zona);
    await repo.guardarFaturacao({
      taxaPredefinidaBp: Number(valores.taxaPredefinidaBp) || 0,
      diasVencimento: Math.max(0, Number(valores.diasVencimento) || 0),
      condicoesPagamento: valores.condicoesPagamento,
      localPrestacao: valores.localPrestacao,
      observacoesPredefinidas: valores.observacoesPredefinidas,
    });
    notificar('Definições de facturação guardadas.', 'sucesso');
    ctx.recarregar();
  });

  /* ------------------------------------------------------------------- séries */

  function editarSerie(serie = null) {
    const dialogo = abrirDialogo({
      titulo: serie ? `Editar série ${serie.codigo}` : 'Nova série',
      descricao: 'A numeração é independente por série e reinicia em cada ano económico.',
      corpo: `
        <div class="formulario formulario--2" data-formulario-serie>
          ${campo({
            rotulo: 'Tipo de documento',
            nome: 'tipo',
            valor: serie?.tipo || 'factura',
            opcoes: TIPOS_DOCUMENTO.map((t) => ({ valor: t.id, rotulo: t.rotulo })),
            atributos: serie ? 'disabled' : '',
            ajuda: serie ? 'O tipo não pode ser alterado numa série existente.' : '',
          })}
          ${campo({ rotulo: 'Código *', nome: 'codigo', valor: serie?.codigo || 'FT', ajuda: 'Letras e números, até 8 caracteres.' })}
          ${campo({ rotulo: 'Designação', nome: 'rotulo', valor: serie?.rotulo || 'Factura' })}
          ${campo({ rotulo: 'Dígitos do número', nome: 'largura', valor: serie?.largura || 4, opcoes: [3, 4, 5, 6].map((n) => ({ valor: n, rotulo: `${n} dígitos` })) })}
        </div>
      `,
      acoes: [
        { rotulo: 'Cancelar' },
        {
          rotulo: 'Guardar',
          tipo: 'primario',
          fechar: false,
          accao: async ({ corpo }) => {
            const valores = lerCampos(corpo);
            const resultado = await repo.guardarSerie({
              id: serie?.id,
              tipo: serie?.tipo || valores.tipo || 'factura',
              codigo: valores.codigo,
              rotulo: valores.rotulo,
              largura: Number(valores.largura),
            });
            if (!resultado.ok) {
              notificar(resultado.mensagem || 'Não foi possível guardar a série.', 'erro');
              return;
            }
            notificar('Série guardada.', 'sucesso');
            dialogo.fechar(true);
            ctx.recarregar();
          },
        },
      ],
    });
  }

  raiz.querySelectorAll('[data-serie]').forEach((botao) => {
    botao.addEventListener('click', () => {
      const serie = config.series.find((s) => s.id === botao.dataset.serie);
      if (serie) editarSerie(serie);
    });
  });
  raiz.querySelector('[data-acao="nova-serie"]').addEventListener('click', () => editarSerie(null));


  /* ------------------------------------------------------------------ backup */

  raiz.querySelector('[data-acao="demo"]').addEventListener('click', () => {
    abrirDialogo({
      titulo: 'Carregar dados de demonstração?',
      corpo: `<p class="limitado">Os dados actuais (empresa, clientes, artigos e documentos) são substituídos por um conjunto fictício. A versão anterior fica guardada e pode ser recuperada em «Restaurar versão anterior».</p>`,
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
            ctx.recarregar();
          },
        },
      ],
    });
  });

  raiz.querySelector('[data-acao="apagar-tudo"]').addEventListener('click', () => {
    abrirDialogo({
      titulo: 'Apagar todos os dados?',
      corpo: `<p class="limitado">São apagados a empresa, clientes, artigos, documentos, séries e auditoria, e volta ao ecrã de configuração inicial. A versão anterior fica em «Restaurar versão anterior» até à próxima gravação — se os dados têm valor, exporte a cópia de segurança antes.</p>`,
      acoes: [
        { rotulo: 'Cancelar' },
        {
          rotulo: 'Apagar tudo',
          tipo: 'perigo',
          fechar: false,
          accao: async ({ fechar }) => {
            await repo.reiniciar();
            notificar('Dados apagados. Vamos começar de novo.', 'sucesso');
            fechar(true);
            ctx.recarregar();
          },
        },
      ],
    });
  });

  raiz.querySelector('[data-acao="exportar"]').addEventListener('click', async () => {
    const pacote = repo.exportarBackup();
    const nome = `af-copia-${pacote.exportadoEm.slice(0, 10)}.json`;
    descarregarFicheiro(JSON.stringify(pacote, null, 2), nome, 'application/json');
    await repo.registarExportacaoBackup();
    notificar('Cópia exportada. Guarde o ficheiro num local seguro.', 'sucesso');
    ctx.recarregar();
  });

  const campoFicheiro = raiz.querySelector('[data-ficheiro]');
  raiz.querySelector('[data-acao="importar"]').addEventListener('click', () => campoFicheiro.click());
  campoFicheiro.addEventListener('change', async () => {
    const ficheiro = campoFicheiro.files?.[0];
    if (!ficheiro) return;
    const texto = await ficheiro.text();
    campoFicheiro.value = '';
    const confirmado = await confirmarAcao({
      titulo: 'Substituir os dados actuais?',
      mensagem: 'A importação substitui empresa, clientes, artigos, facturas e auditoria pelos dados do ficheiro. A versão actual fica guardada como versão anterior.',
      textoConfirmar: 'Importar e substituir',
    });
    if (!confirmado) return;
    const resultado = await repo.importarBackup(texto);
    if (!resultado.ok) {
      notificar(resultado.mensagem, 'erro');
      return;
    }
    notificar('Cópia importada.', 'sucesso');
    ctx.ir('#/');
  });

  raiz.querySelector('[data-acao="restaurar"]').addEventListener('click', async () => {
    const confirmado = await confirmarAcao({
      titulo: 'Restaurar versão anterior?',
      mensagem: 'Volta ao estado imediatamente antes da última alteração gravada. Útil se algo foi importado por engano.',
      textoConfirmar: 'Restaurar',
    });
    if (!confirmado) return;
    const resultado = await repo.restaurarAnterior();
    if (!resultado.ok) {
      notificar(resultado.mensagem, 'erro');
      return;
    }
    notificar('Versão anterior restaurada.', 'sucesso');
    ctx.ir('#/');
  });

  raiz.querySelector('[data-acao="verificar"]').addEventListener('click', async () => {
    const resultado = await repo.verificarIntegridade();
    abrirDialogo({
      titulo: resultado.ok ? 'Integridade confirmada' : 'Foram encontrados problemas',
      corpo: resultado.ok
        ? `<p class="limitado">Todos os documentos emitidos mantêm a impressão digital registada e o encadeamento está intacto.</p>`
        : `<p class="limitado" style="margin-bottom:10px">A verificação encontrou ${resultado.falhas.length} problema(s):</p>
           <ul style="margin:0;padding-left:18px">${resultado.falhas.map((falha) => `<li><strong>${esc(falha.numero || falha.id)}</strong> — ${esc(falha.motivo)}</li>`).join('')}</ul>`,
      acoes: [{ rotulo: 'Fechar', tipo: 'primario' }],
    });
    ctx.recarregar();
  });

  return raiz;
}
