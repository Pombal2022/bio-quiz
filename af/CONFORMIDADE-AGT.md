# Conformidade fiscal e limites do A&F

Documento de trabalho do projecto. Regista **o que está verificado, o que está
por verificar e o que o produto se proíbe de fazer** enquanto não existir
validação oficial. Última revisão: **29 de Dezembro de 2026**.

---

## 1. Regra de ouro

> Nenhuma afirmação de conformidade é feita sem documentação oficial da AGT e
> sem processo de validação concluído.

Consequências práticas, já aplicadas no código:

- `APP.modo = 'preparacao'` e `APP.validacaoAgt = null` (`assets/js/app-config.js`);
- o modo não é editável na interface (só por alteração de código e revisão);
- **todos** os PDF levam o aviso «software em modo de preparação, NÃO validado
  pela AGT» e a frase «documento de preparação»;
- não existe, em nenhum sítio, número de certificação, código de software,
  assinatura, hash da AGT ou credencial inventada;
- a aplicação não se liga a serviços da AGT nem simula respostas de servidores.

## 2. Estado do produto

O A&F **não está certificado nem validado pela AGT**. É um MVP de gestão de
facturação que organiza empresa, clientes, artigos e documentos, com controlos
internos de numeração, imutabilidade e auditoria. Serve para:

- preparar e arquivar documentos de trabalho;
- testar processos internos antes de investir num software certificado;
- servir de base técnica para um futuro processo de validação.

**Não serve** como programa de facturação para efeitos fiscais. Para esses
efeitos, a empresa deve usar um programa que conste da lista oficial de
softwares validados pela AGT (ou outro meio legalmente admitido, conforme o
regime em que está enquadrada).

## 3. Enquadramento legal — resumo de investigação

> A informação abaixo foi recolhida a partir de fontes públicas em Dezembro de
> 2026, incluindo notas de sociedades de advogados e compilações fiscais. **Não
> substitui a leitura dos diplomas nem parecer de contabilista.** Antes de
> qualquer decisão, confirme os textos consolidados nos serviços da AGT
> (<https://agt.minfin.gov.ao/>) e no Portal do Contribuinte
> (<https://portaldocontribuinte.minfin.gov.ao/>).

| Instrumento | O que estabelece (resumo) |
| --- | --- |
| **Decreto Presidencial n.º 71/25, de 20 de Março** | Aprova o Regime Jurídico das Facturas e documentos equivalentes. Publicado em Março de 2025, entrou em vigor a 20 de Setembro de 2025. Regula emissão, rectificação, anulação, conservação e arquivo, e o regime sancionatório. |
| **Decreto Executivo n.º 683/25, de 22 de Agosto** | Define a estrutura de dados e o modelo técnico da factura electrónica (serviços web em JSON, assinatura do produtor do software, séries atribuídas pela AGT, limite de facturas por submissão). |
| **Código do IVA (Lei n.º 7/19, alterada pela Lei n.º 14/23 e pelas leis do OGE)** | Regimes de IVA, limites de facturação e regras de liquidação do imposto. |

Pontos relevantes que a investigação pública permite afirmar com razoável
segurança (a confirmar sempre no texto oficial):

1. **Obrigação faseada de facturação electrónica** — a obrigação de emitir
   facturas electrónicas com software validado aplica-se, segundo as fontes
   consultadas, a partir de 1 de Janeiro de 2026 aos grandes contribuintes,
   fornecedores do Estado e operações de valor igual ou superior a
   Kz 25 000 000; e a partir de 1 de Janeiro de 2027 aos restantes contribuintes
   dos regimes Geral e Simplificado do IVA.
2. **Regime de Exclusão do IVA** — contribuintes deste regime não estão
   obrigados à factura electrónica, mas continuam obrigados a emitir facturas
   pelos meios legalmente admitidos (por exemplo, o Portal do Contribuinte).
3. **Numeração** — sequencial e cronológica por tipo de documento e ano
   económico, em séries identificadas. Na factura electrónica as séries são
   atribuídas pela AGT; facturas de séries não comunicadas são consideradas
   **não emitidas**.
4. **Imutabilidade** — os documentos não podem ser apagados depois de emitidos;
   correcções fazem-se por nota de crédito ou anulação, com registo.
5. **Identificação do software** — a factura deve identificar o programa
   validado, o respectivo código/hash e o número de certificação ou validação.
6. **Requisitos técnicos do software** — capacidade de transmissão dos dados à
   AGT (modelo de comunicação em tempo real), hash por documento, bloqueio de
   novas facturas após 60 dias sem comunicação com a AGT e disponibilidade dos
   dados para inspecção.
7. **Consequências** — facturas processadas por software não validado, ou em
   séries não comunicadas, são consideradas não emitidas e estão sujeitas ao
   regime sancionatório aplicável.

Fontes públicas consultadas (para revisão):

- AGT — <https://agt.minfin.gov.ao/> e Portal do Contribuinte —
  <https://portaldocontribuinte.minfin.gov.ao/>
- Nota informativa PLMJ sobre facturação electrónica em Angola (fases de
  obrigatoriedade e recomendações da AGT), 2026.
- Compilação fiscal LookupTax — Guia do IVA em Angola (regimes, limites de
  facturação, menções obrigatórias), actualizada em 2026.
- Análise da Etreal Group sobre emissão legal de facturas em Angola, 2026.

## 4. O que o A&F implementa — e o que isso vale

| Requisito / boa prática | No A&F | Vale como conformidade? |
| --- | --- | --- |
| Numeração sequencial por série e ano | Sim: `core/numbering.js`, contadores por série/ano, número só na emissão | Não — é um controlo interno, não comunicado à AGT |
| Não reutilização de números | Sim: anulação mantém o número consumido | Não |
| Imutabilidade após emissão | Sim: emitidos não são editáveis nem apagáveis; só anulados com motivo | Não — sem garantia legal/certificada |
| Correcção por nota de crédito | Sim: `tipo: 'nota-credito'`, série própria, documento relacionado, motivo, limite ao saldo da factura | Não — o valor probatório depende da validação do software |
| Recibo de pagamento | Sim: `tipo: 'recibo'`, série própria, ligado à factura, com forma de pagamento e referência | Não — é um comprovativo interno, não validado pela AGT |
| Orçamento (proposta) | Sim: `tipo: 'orcamento'`, série própria (`OR`), validade e PDF com aviso de que não é factura | Não aplicável — um orçamento não é documento fiscal; o aviso evita que seja confundido com factura |
| Retenção na fonte | Sim: taxa por factura (0/6,5/10/15 %), valor impresso no PDF e líquido a receber nos saldos | Não — a aplicação **não** apura nem entrega o imposto retido; só o reflecte no documento e no saldo. Confirme taxas e obrigações declarativas com o contabilista |
| Rasto de auditoria | Sim: registo local de operações | Não |
| Impressão digital por documento | Sim: SHA-256 encadeado (`core/integrity.js`) | **Não** — não é o código/hash definido pela AGT |
| Menções da factura (emitente, adquirente, NIF, série, datas, descrição, quantidades, preços, descontos, base, taxa, imposto, total, local de prestação) | Sim, no PDF | Parcialmente — falta a identificação do software validado |
| Identificação do software + código + n.º de certificação | **Não existe** (por não haver validação) | Brecha assumida, sinalizada no PDF |
| Transmissão à AGT em tempo real | Não | Brecha assumida |
| Séries atribuídas/comunicadas à AGT | Não | Brecha assumida |
| SAF-T (AO) | Não | Brecha assumida |
| Bloqueio após 60 dias sem comunicação | Não aplicável (não há comunicação) | Brecha assumida |
| Arquivo pelos prazos legais | Só local, com cópia manual | Insuficiente para uso fiscal |

Nota sobre retenção na fonte: o A&F regista a retenção que o **cliente** desconta
ao pagar (típico em contratos de serviços). Não calcula o imposto a entregar ao
Estado, não gera guias nem declarações, e as taxas propostas são apenas valores
de partida — a taxa aplicável depende do tipo de rendimento e do regime do
adquirente.

## 5. Proibições internas do projecto

1. Não inventar nem apresentar números de certificação, códigos de software,
   assinaturas, QR fiscais ou «hashes da AGT».
2. Não usar credenciais de terceiros, certificados alheios ou ambientes de
   produção da AGT.
3. Não remover o aviso de modo de preparação dos PDF ou da interface sem
   validação formal documentada.
4. Não afirmar «conforme», «certificado», «validado» ou «homologado» em
   materiais comerciais com base neste MVP.
5. Não usar dados reais de contribuintes em testes públicos.

## 6. Caminho para a validação (proposta de trabalho)

1. **Recolher documentação oficial**: texto consolidado do DP 71/25, do
   DE 683/25 e anexos técnicos; procedimento de validação de software em vigor;
   lista de programas validados; requisitos de SAF-T (AO).
2. **Pedir esclarecimentos por escrito à AGT** sobre: modelo de adesão,
   requisitos de assinatura do produtor, obtenção de séries, ambiente de testes,
   conteúdo mínimo do SAF-T e prazos de conservação.
3. **Ajustar o modelo de dados** ao DE 683/25 (campos, códigos, identificadores
   de série, estruturas de imposto) e implementar exportação SAF-T.
4. **Implementar transmissão** com assinatura própria, contingência e bloqueio
   aos 60 dias, com testes documentados.
5. **Submeter o processo de validação** e obter o certificado/validação.
6. **Só então** activar o modo fiscal no produto, preenchendo
   `software.validacaoAgt` com os dados atribuídos, retirando o aviso de
   preparação e adicionando as menções obrigatórias do software.

Nenhum destes passos está concluído. Enquanto não estiverem, o A&F permanece
uma ferramenta de preparação.

## 7. Onde o modo é aplicado no código

| Local | Efeito |
| --- | --- |
| `assets/js/app-config.js` | `APP.modo`, `APP.modoRotulo`, `APP.validacaoAgt` |
| `assets/js/data/repositorio.js` | guarda `software.modo` em cada documento emitido |
| `assets/js/pdf/fatura-pdf.js` | faixa «DOCUMENTO DE PREPARAÇÃO» + rodapé com aviso e hash interno |
| `assets/js/ui/views/dashboard.js` | aviso permanente no painel |
| `assets/js/ui/views/ajuda.js` | explicação pública dos limites |
| `assets/js/ui/views/definicoes.js` | estado do modo, não editável |

## 8. Registo de revisões

| Data | Alteração |
| --- | --- |
| 2026-12-29 | Versão inicial do documento: enquadramento, matriz de requisitos, proibições, caminho de validação. |
| 2026-12-29 | v1.2: orçamentos (documento não fiscal) e retenção na fonte acrescentados à matriz, com os limites declarados. |
