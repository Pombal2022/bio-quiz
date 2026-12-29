import { abrirDialogo, campo, confirmarAcao, criar, esc, icone, lerCampos, mostrarProblemas, notificar } from '../dom.js';
import { cabecalhoVista, cartao, vazio } from '../componentes.js';
import { ESTADO } from '../../data/repositorio.js';

function facturasDoCliente(repo, id) {
  return repo.dados.faturas.filter((f) => f.clienteId === id && f.estado !== ESTADO.RASCUNHO).length;
}

function formularioCliente(ctx, cliente = null) {
  const { repo } = ctx;
  const dados = cliente || { nome: '', nif: '', endereco: '', municipio: '', telefone: '', email: '' };
  const corpo = `
    <div class="formulario formulario--2" data-formulario>
      ${campo({ rotulo: 'Nome do cliente *', nome: 'nome', valor: dados.nome, placeholder: 'Empresa ou pessoa' })}
      ${campo({ rotulo: 'NIF', nome: 'nif', valor: dados.nif, placeholder: '10 dígitos', ajuda: 'Sem NIF a factura não identifica fiscalmente o adquirente.' })}
      ${campo({ rotulo: 'Endereço', nome: 'endereco', valor: dados.endereco })}
      ${campo({ rotulo: 'Município', nome: 'municipio', valor: dados.municipio })}
      ${campo({ rotulo: 'Telefone', nome: 'telefone', valor: dados.telefone })}
      ${campo({ rotulo: 'E-mail', nome: 'email', valor: dados.email })}
    </div>
  `;
  const acoes = [
    ...(cliente
      ? [{
          rotulo: 'Eliminar',
          icone: 'apagar',
          accao: async () => {
            const confirmado = await confirmarAcao({
              titulo: 'Eliminar cliente?',
              mensagem: facturasDoCliente(repo, cliente.id)
                ? 'Este cliente tem facturas emitidas: ficará arquivado (deixa de aparecer nas listas) para preservar o histórico.'
                : 'O cliente será eliminado definitivamente.',
              textoConfirmar: 'Eliminar',
            });
            if (!confirmado) return false;
            const resultado = await repo.eliminarCliente(cliente.id);
            notificar(resultado.arquivado ? 'Cliente arquivado (tem facturas emitidas).' : 'Cliente eliminado.', 'sucesso');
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
        const resultado = await repo.guardarCliente({ ...dados, ...valores });
        if (!resultado.ok) {
          const { erros } = mostrarProblemas(zona.querySelector('[data-formulario]'), resultado.problemas);
          if (erros.length) return;
        }
        notificar(cliente ? 'Cliente actualizado.' : 'Cliente criado.', 'sucesso');
        dialogo.fechar(true);
        ctx.recarregar();
      },
    },
  ];
  const dialogo = abrirDialogo({
    titulo: cliente ? 'Editar cliente' : 'Novo cliente',
    descricao: 'Os dados ficam guardados neste dispositivo e são copiados para a factura no momento da emissão.',
    corpo,
    acoes,
  });
  return dialogo;
}

export function vistaClientes(ctx) {
  const { repo } = ctx;
  const estado = { pesquisa: '' };
  const raiz = criar(`
    <div>
      ${cabecalhoVista({
        titulo: 'Clientes',
        descricao: 'Carteira de clientes com NIF e contactos. Usada para preencher facturas rapidamente.',
        acoes: `<button class="botao" data-acao="novo">${icone('adicionar')} Novo cliente</button>`,
      })}
      <div data-zona-lista></div>
    </div>
  `);

  function renderLista() {
    const clientes = repo.pesquisaClientes(estado.pesquisa);
    const zona = raiz.querySelector('[data-zona-lista]');
    zona.innerHTML = cartao({
      titulo: `${repo.pesquisaClientes('').length} cliente(s)`,
      corpo: `
        <div style="margin:-18px -20px -20px">
          <div class="filtros">
            <div class="pesquisa">
              ${icone('lupa')}
              <input class="entrada" data-pesquisa placeholder="Pesquisar por nome, NIF, e-mail ou telefone" value="${esc(estado.pesquisa)}" />
            </div>
          </div>
          ${clientes.length
            ? `<div class="lista">${clientes.map((cliente) => `
                <button class="linha-lista" data-cliente="${esc(cliente.id)}">
                  <div class="linha-lista__principal">
                    <div class="linha-lista__titulo">${esc(cliente.nome)}</div>
                    <div class="linha-lista__meta">
                      <span>${cliente.nif ? `NIF ${esc(cliente.nif)}` : 'sem NIF'}</span>
                      ${cliente.telefone ? `<span>${esc(cliente.telefone)}</span>` : ''}
                      ${cliente.email ? `<span>${esc(cliente.email)}</span>` : ''}
                    </div>
                  </div>
                  <div class="linha-lista__valor muted pequeno">${facturasDoCliente(repo, cliente.id)} factura(s)${icone('editar')}</div>
                </button>
              `).join('')}</div>`
            : vazio({
                iconeNome: 'cliente',
                titulo: estado.pesquisa ? 'Nenhum cliente encontrado' : 'Ainda não tem clientes',
                texto: estado.pesquisa ? 'Tente outro termo de pesquisa.' : 'Crie o primeiro cliente para emitir facturas.',
                acao: estado.pesquisa ? '' : `<button class="botao" data-acao="novo">Novo cliente</button>`,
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
    zona.querySelectorAll('[data-cliente]').forEach((botao) => {
      botao.addEventListener('click', () => {
        const cliente = repo.clientePorId(botao.dataset.cliente);
        if (cliente) formularioCliente(ctx, cliente);
      });
    });
    zona.querySelectorAll('[data-acao="novo"]').forEach((botao) => {
      botao.addEventListener('click', () => formularioCliente(ctx));
    });
  }

  raiz.querySelector('[data-acao="novo"]').addEventListener('click', () => formularioCliente(ctx));
  renderLista();
  return raiz;
}
