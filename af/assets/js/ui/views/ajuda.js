import { criar } from '../dom.js';
import { aviso, cabecalhoVista, cartao } from '../componentes.js';
import { APP, URL_AGT, URL_PORTAL_CONTRIBUINTE } from '../../app-config.js';

const FONTES = [
  {
    titulo: 'Regime Jurídico das Facturas — Decreto Presidencial n.º 71/25, de 20 de Março',
    nota: 'Aprovou o novo regime das facturas e documentos equivalentes; entrou em vigor a 20 de Setembro de 2025.',
  },
  {
    titulo: 'Decreto Executivo n.º 683/25, de 22 de Agosto',
    nota: 'Define a estrutura de dados e o modelo técnico da factura electrónica (webservices, assinatura, séries).',
  },
  {
    titulo: 'Código do IVA (Lei n.º 7/19, alterado pela Lei n.º 14/23 e pela Lei do Orçamento Geral do Estado)',
    nota: 'Regimes de IVA, limites de facturação e regras de liquidação do imposto.',
  },
];

export function vistaAjuda() {
  const raiz = criar(`
    <div>
      ${cabecalhoVista({
        titulo: 'Conformidade e limites',
        descricao: 'O que o A&F faz, o que ainda não pode fazer e o que precisa de ser confirmado com a AGT.',
      })}

      <div class="grelha" style="gap:16px">
        ${aviso('atencao', `
          <strong>Leia primeiro.</strong> O A&amp;F ${APP.versao} está em <strong>modo de preparação</strong>: não é
          software validado pela AGT e não tem qualquer certificado atribuído. Os PDF gerados não servem como
          factura para efeitos fiscais. Nenhum número de certificação, código de software ou assinatura é
          simulado pela aplicação.
        `)}

        <div class="grelha grelha--2">
          ${cartao({
            titulo: 'O que já funciona',
            corpo: `
              <ul class="limitado" style="margin:0;padding-left:18px;line-height:1.75">
                <li>Cadastro da empresa com NIF, endereço e regime de IVA.</li>
                <li>Clientes e catálogo de artigos/serviços.</li>
                <li>Emissão de documentos com número sequencial por série e por ano (facturas, orçamentos, notas de crédito e recibos).</li>
                <li>Orçamentos com validade e conversão em factura; retenção na fonte refletida no PDF e no saldo; lembretes de cobrança.</li>
                <li>Rascunhos que não consomem numeração.</li>
                <li>Anulação com motivo obrigatório, sem reutilizar o número.</li>
                <li>PDF com os elementos habituais de uma factura e aviso de preparação.</li>
                <li>Impressão digital SHA-256 encadeada e verificação de integridade.</li>
                <li>Cópia de segurança local (exportar/importar) e registo de auditoria.</li>
              </ul>
            `,
          })}

          ${cartao({
            titulo: 'O que falta para uso fiscal',
            corpo: `
              <ul class="limitado" style="margin:0;padding-left:18px;line-height:1.75">
                <li>Validação/certificação do software pela AGT (processo, testes e emissão do certificado).</li>
                <li>Comunicação da factura à AGT em tempo real, com assinatura própria do produtor.</li>
                <li>Séries atribuídas/comunicadas à AGT.</li>
                <li>Código de software/hash conforme especificação oficial em cada documento.</li>
                <li>Bloqueio automático após 60 dias sem comunicação com a AGT.</li>
                <li>Ficheiro SAF-T (AO) e capacidade de resposta a inspecções.</li>
                <li>Retenção/arquivo dos documentos pelos prazos legais e acesso imediato da AGT.</li>
                <li>Apuramento e entrega do imposto retido na fonte: a aplicação apenas regista a retenção no documento.</li>
              </ul>
            `,
          })}
        </div>

        ${cartao({
          titulo: 'O que a legislação exige (resumo de trabalho)',
          descricao: 'Resumo para orientar o desenvolvimento — não substitui a leitura dos diplomas nem parecer de contabilista.',
          corpo: `
            <div class="limitado" style="display:grid;gap:14px;font-size:13.5px;line-height:1.7">
              <div>
                <strong>Quem é abrangido e quando.</strong> Segundo a informação pública disponível, a obrigação de
                emitir facturas electrónicas através de software validado pela AGT entrou em vigor a 1 de Janeiro de
                2026 para grandes contribuintes, fornecedores do Estado e operações de valor igual ou superior a
                Kz 25 000 000, alargando-se aos restantes contribuintes dos regimes Geral e Simplificado do IVA a
                partir de 1 de Janeiro de 2027. Os contribuintes do Regime de Exclusão não estão obrigados à
                factura electrónica, mas continuam obrigados a emitir facturas pelos meios legalmente admitidos
                (por exemplo, o Portal do Contribuinte).
              </div>
              <div>
                <strong>Numeração.</strong> Os documentos são numerados de forma sequencial e cronológica por tipo
                de documento e por ano económico, numa ou mais séries identificadas. Na factura electrónica, as
                séries são geradas pela AGT; facturas de séries não comunicadas são consideradas não emitidas.
              </div>
              <div>
                <strong>Anulação.</strong> Documentos emitidos não são apagados. A correcção faz-se por nota de
                crédito ou anulação, mantendo o registo do número e do motivo. O A&amp;F implementa esta lógica de
                forma interna (não certificada).
              </div>
              <div>
                <strong>Menções obrigatórias.</strong> Entre outros elementos, a factura deve identificar emitente
                e adquirente (nome, NIF, endereço), o número e a série, a data de emissão, a data/hora e o local de
                colocação dos bens ou prestação dos serviços, descrição, quantidade, preço unitário, descontos,
                base tributável, taxa e valor do imposto, o total, o motivo da não liquidação quando aplicável e a
                identificação do software validado com o respectivo código e número de certificação.
              </div>
              <div>
                <strong>Regimes de IVA.</strong> Apenas os sujeitos passivos do regime geral liquidam IVA na
                factura. No regime simplificado o imposto é apurado sobre o valor recebido; no regime de exclusão
                não há liquidação e a factura deve conter a menção ao regime. Confirme o seu enquadramento no
                Portal do Contribuinte antes de configurar as taxas.
              </div>
            </div>
            <div style="margin-top:16px;display:grid;gap:8px">
              ${FONTES.map((fonte) => `
                <div class="definicoes-lista__linha" style="display:block">
                  <strong>${fonte.titulo}</strong>
                  <div class="pequeno muted" style="margin-top:2px">${fonte.nota}</div>
                </div>
              `).join('')}
            </div>
            <p class="pequeno muted" style="margin-top:14px">
              Informação recolhida em Dezembro de 2026 a partir de fontes públicas. Confirme sempre nos serviços da
              AGT e no texto consolidado dos diplomas antes de tomar decisões fiscais.
            </p>
          `,
        })}

        ${cartao({
          titulo: 'Onde confirmar',
          corpo: `
            <div class="definicoes-lista">
              <div class="definicoes-lista__linha"><span>Autoridade Tributária e Aduaneira</span><strong><a href="${URL_AGT}" target="_blank" rel="noopener noreferrer">agt.minfin.gov.ao</a></strong></div>
              <div class="definicoes-lista__linha"><span>Portal do Contribuinte</span><strong><a href="${URL_PORTAL_CONTRIBUINTE}" target="_blank" rel="noopener noreferrer">portaldocontribuinte.minfin.gov.ao</a></strong></div>
              <div class="definicoes-lista__linha"><span>Lista de software validado</span><strong>publicada pela AGT (confirmar versão em vigor)</strong></div>
            </div>
            <p class="pequeno muted" style="margin-top:12px">
              Procure a lista oficial de programas de facturação validados e o procedimento de certificação antes
              de usar qualquer software para documentos fiscais.
            </p>
          `,
        })}

        ${cartao({
          titulo: 'Privacidade e dados',
          corpo: `
            <p class="limitado pequeno">
              O A&amp;F funciona inteiramente no navegador do seu dispositivo. Não existe conta, servidor nem envio
              de dados para terceiros nesta versão. O reverso da medalha: se limpar os dados do navegador ou perder
              o dispositivo sem cópia de segurança, os documentos perdem-se. Exporte regularmente a cópia de
              segurança em Definições.
            </p>
          `,
        })}

        ${cartao({
          titulo: 'Próximos passos previstos',
          corpo: `
            <ol class="limitado" style="margin:0;padding-left:18px;line-height:1.8;font-size:13.5px">
              <li>Fechar o modelo de dados alinhado com o Decreto Executivo n.º 683/25 e com o SAF-T (AO).</li>
              <li>Preparar o processo de validação junto da AGT, com testes formais e documentação.</li>
              <li>Integrar a transmissão à AGT e o bloqueio após 60 dias sem comunicação.</li>
              <li>Só depois de a validação estar concluída: substituir o modo de preparação, apresentar o número de
                  certificação e emitir documentos fiscais.</li>
            </ol>
          `,
        })}
      </div>
    </div>
  `);

  return raiz;
}
