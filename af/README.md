# A&F — Facturação para empresários e empreendedores em Angola

Aplicação de facturação independente, pensada para o mercado angolano: empresa,
clientes, artigos/serviços, orçamentos, facturas em PDF, notas de crédito,
recibos de pagamento, controlo de numeração, retenção na fonte, cobrança
(contas correntes, antiguidade de saldos e lembretes), anulação com registo e
relatório mensal de facturação/IVA. Funciona como **web app responsiva e PWA instalável**,
sem servidor e sem dependências em tempo de execução.

> **Aviso importante — leia antes de usar**
>
> O A&F está em **modo de preparação**. Não é software validado nem certificado
> pela AGT (Administração Geral Tributária) e **não tem qualquer número de
> certificação, código de software ou assinatura atribuídos**. Os PDF gerados
> levam essa marca e **não servem como factura para efeitos fiscais**.
> Nenhum certificado é simulado e não são usadas credenciais de terceiros.
> Para documentos fiscais, use um programa que conste da lista oficial de
> software validado pela AGT. Ver [`CONFORMIDADE-AGT.md`](CONFORMIDADE-AGT.md).

**Apresentação rápida:** [`docs/APRESENTACAO.md`](docs/APRESENTACAO.md) — o que a
aplicação faz, como abrir e o percurso de três minutos.

---

## Estado actual (v1.2.0)

| Área | Estado |
| --- | --- |
| Cadastro da empresa (NIF, endereço, regime de IVA) | ✅ |
| Clientes e artigos/serviços | ✅ |
| Facturas: rascunho → emissão → anulação | ✅ |
| Notas de crédito com série própria e ligação à factura corrigida | ✅ |
| Exportação CSV de documentos (Excel, separador `;`) | ✅ |
| Recibos de pagamento: série própria, ligação à factura e limite ao valor em falta | ✅ |
| Orçamentos: série própria, validade, conversão em factura | ✅ |
| Retenção na fonte na factura (0 %, 6,5 %, 10 %, 15 %) e líquido a receber | ✅ |
| Cobrança: estado por factura (paga/parcial/pendente/vencida), contas correntes, antiguidade de saldos e lembrete para WhatsApp/cópia | ✅ |
| Partilha do PDF pelo telemóvel (partilha do sistema) | ✅ |
| Relatório anual: mapa mensal de facturação/IVA/recebimentos, IVA por taxa, principais clientes | ✅ |
| Dados de demonstração e reinício limpo, nas definições | ✅ |
| Numeração sequencial por série e ano, sem reutilização | ✅ |
| PDF A4 gerado no dispositivo (sem internet, sem bibliotecas) | ✅ |
| Impressão digital SHA-256 encadeada + verificação de integridade | ✅ |
| Registo de auditoria e cópia de segurança (exportar/importar) | ✅ |
| PWA offline instalável | ✅ |
| Notas de débito, envio por e-mail, logótipo no PDF | ❌ (ver roadmap) |
| Validação/certificação AGT, transmissão, SAF-T (AO) | ❌ (ver roadmap) |

## Como correr

Requisitos: um navegador moderno. Para servir localmente, qualquer servidor
estático serve (os módulos ES não funcionam por `file://`).

```bash
cd af
npm run dev      # servidor estático próprio, sem dependências
# abrir http://localhost:4173
```

(Alternativa: `python3 -m http.server 4173`. O servidor incluído acerta os
tipos MIME do `manifest.webmanifest` e desliga a cache, o que ajuda ao
desenvolver.)

Testes (núcleo, PDF e fluxo de interface com jsdom):

```bash
cd af
npm install        # apenas jsdom, para o teste de interface
npm test
```

Se só quiser os testes sem jsdom, `node --test tests/nucleo.test.js tests/repositorio.test.js tests/pdf.test.js`.

Exemplos de PDF gerados pela aplicação (dados fictícios):
[`docs/exemplo-factura.pdf`](docs/exemplo-factura.pdf),
[`docs/exemplo-nota-credito.pdf`](docs/exemplo-nota-credito.pdf),
[`docs/exemplo-recibo.pdf`](docs/exemplo-recibo.pdf) e
[`docs/exemplo-orcamento.pdf`](docs/exemplo-orcamento.pdf) — regenerar com
`node tools/gerar-exemplo-pdf.mjs`.

## Funcionalidades do MVP

- **Empresa**: nome, NIF, endereço, município/província, contactos, website,
  actividade e regime de IVA (Geral, Simplificado ou Exclusão).
- **Clientes**: nome, NIF, endereço, contactos; pesquisa; arquivo automático
  quando existem facturas emitidas (para não quebrar o histórico).
- **Artigos e serviços**: descrição, referência, unidade, preço e taxa de IVA.
- **Facturas**:
  - rascunhos editáveis, que **não consomem numeração**;
  - emissão com número definitivo, totais e imposto por taxa;
  - anulação com motivo obrigatório (mínimo 8 caracteres), mantendo o número
    consumido e o motivo no PDF;
  - duplicação para novo rascunho;
  - PDF A4 com cabeçalho da empresa, dados do cliente, linhas, resumo de IVA,
    observações, rodapé de software/hash e marca de água quando anulada.
- **Notas de crédito** (a correcção de documentos emitidos):
  - criadas a partir da factura, com **série própria** (`NC`) e numeração
    independente — a factura mantém número e data;
  - motivo obrigatório, impresso no PDF e no registo de auditoria;
  - **credita-se apenas o que resta** da factura (`total − notas já emitidas`);
    quantidades limitadas às facturadas;
  - anuláveis como qualquer documento; a anulação devolve o crédito ao saldo;
  - o PDF identifica a factura corrigida e assinala `TOTAL DO CRÉDITO`.
- **Orçamentos** (proposta antes do trabalho):
  - **série própria** (`OR`), com «Válido até» e aviso quando não tem prazo;
  - o PDF diz **ORÇAMENTO** e «não é uma factura nem tem valor fiscal»;
  - **Converter em factura** cria o rascunho com as mesmas linhas e cliente
    (o orçamento fica marcado com a factura gerada e não pode ser convertido
    duas vezes); a numeração só é consumida quando a factura é emitida;
  - não entram na facturação, nos totais nem na antiguidade de saldos.
- **Retenção na fonte** (contratos de serviços):
  - percentagem por factura (0 %, 6,5 %, 10 %, 15 %), sobre a base sem IVA;
  - o PDF mostra a retenção e o **valor a receber**;
  - o saldo em dívida, o estado de pagamento e os recibos passam a descontar a
    retenção: um recibo pelo líquido liquida a factura;
  - a retenção entra na impressão digital de integridade (versão 3 do cálculo).
- **Cobranças**:
  - mapa de **antiguidade de saldos** (a vencer, 1–30, 31–60, 61–90, +90 dias);
  - **lembrete de cobrança** gerado a partir da factura, com texto pronto a
    copiar ou a enviar por WhatsApp (`wa.me`) — sem envio automático;
  - **partilhar** o PDF pela partilha do sistema (telemóvel) ou descarregar.
- **Exportação CSV**: todos os documentos visíveis na lista (respeitando
  pesquisa e filtros), pronta para Excel em português.
- **Recibos e cobrança**:
  - recibo com série própria (`RC`), ligado à factura e limitado ao valor ainda
    em falta (`total − notas de crédito − recibos`);
  - estado de pagamento em cada factura — **paga, parcial, pendente, vencida** —
    calculado a partir do vencimento;
  - cartão «Cobrança» no documento com recibos, notas e saldo;
  - recibos podem ser parciais (adiantamentos) e anulam-se com motivo, devolvendo
    a dívida à factura; a factura só se anula depois de anulados os recibos.
- **Relatórios**: mapa mensal de um exercício (facturas, notas, base, IVA,
  total líquido, recibos e recebido), IVA por taxa, principais clientes,
  **contas correntes por cliente** (facturado, creditado, recebido, em dívida e
  vencido), com exportação CSV. É um mapa de gestão — não substitui o
  apuramento fiscal.
- **Dados de demonstração**: um clique cria empresa fictícia, quatro clientes,
  cinco artigos, facturas (uma anulada, uma em rascunho) e uma nota de crédito,
  com uma faixa de aviso permanente e um botão para apagar tudo e recomeçar.
- **Controlo de numeração**: `PREFIXO/ANO/0001`, contínuo por série e por ano;
  pré-visualização do próximo número; séries configuráveis; detecção de falhas
  e duplicados na auditoria.
- **Integridade**: cada documento emitido tem uma impressão digital SHA-256 que
  inclui a impressão do documento anterior (cadeia). A verificação acusa
  alterações ou remoções. A versão 3 do cálculo cobre também o documento
  relacionado, o motivo e a retenção na fonte; os documentos antigos continuam
  a verificar-se com a versão gravada em cada um (v1 e v2).
- **Auditoria**: registo de criação/alteração/emissão/anulação, cópias de
  segurança, verificações e alterações de configuração.
- **Definições**: empresa, regras de facturação, séries, exportar/importar
  cópia de segurança (JSON) e restaurar a versão anterior.
- **PWA**: instalável, funciona offline, atalhos para "Nova factura" e
  "Clientes".

## Moeda, impostos e formatos

- Moeda **AOA (Kz)**, formatação angolana: `Kz 1.234.567,89`.
- Valores em **cêntimos inteiros** e quantidades em **milésimos** — nunca
  vírgula flutuante para dinheiro.
- Taxas de IVA configuráveis, com valores iniciais: 14 % (taxa geral),
  5 % (equipamento industrial), 1 % (regime de Cabinda) e isento.
  Confirme a taxa aplicável à sua actividade e ao seu regime antes de facturar.
- Datas `dd/mm/aaaa`, fuso `Africa/Luanda`.

## Dados e privacidade

- Tudo é guardado **no dispositivo** (IndexedDB; `localStorage` como
  alternativa), com duas cópias rotativas internas.
- Não existe conta, servidor nem telemetria nesta versão.
- Consequência: se limpar os dados do navegador ou perder o dispositivo sem
  cópia, os documentos perdem-se. **Exporte a cópia de segurança com
  regularidade** (Definições → Dados e segurança).

## Estrutura

```
af/
├── index.html                  ponto de entrada (shell + arranque)
├── manifest.webmanifest        metadados da PWA
├── sw.js                       service worker (offline)
├── assets/
│   ├── css/app.css             folha de estilos única
│   ├── img/                    ícones (SVG + PNG gerados por tools/)
│   └── js/
│       ├── main.js             moldura, encaminhador, arranque
│       ├── app-config.js       identidade e versão
│       ├── core/               regras puras (dinheiro, impostos, retenção,
│       │                       numeração, integridade, validação, datas,
│       │                       relatórios e antiguidade de saldos)
│       ├── data/               persistência (IndexedDB/memória) e repositório
│       ├── pdf/                escritor de PDF e composição da factura
│       └── ui/                 utilitários de DOM, componentes e vistas
├── docs/                       exemplo de PDF gerado
├── tests/                      node:test (núcleo, repositório, PDF, interface)
└── tools/                      servidor de desenvolvimento e geradores
                                (métricas PDF, ícones, exemplo de factura)
```

## Decisões técnicas em resumo

- **Sem build step**: módulos ES nativos, servidos tal como estão. Deploy em
  qualquer alojamento estático (GitHub Pages, Netlify, Cloudflare Pages).
- **Sem dependências de runtime**: o gerador de PDF e as métricas tipográficas
  são código próprio (`assets/js/pdf/`). A única dependência (jsdom) é de
  desenvolvimento, para os testes.
- **Regras de negócio isoladas** em `core/` e `data/`, sem DOM, para poderem
  ser testadas e reutilizadas quando existir backend.
- Detalhes e alternativas avaliadas em [`ARQUITETURA.md`](ARQUITETURA.md).

## Limitações conhecidas

- Um único emitente (empresa) por instalação.
- Sem multi-utilizador, sem sincronização entre dispositivos.
- Sem notas de débito (existem factura, orçamento, nota de crédito e recibo).
- Sem envio por e-mail nem WhatsApp automático: o lembrete é copiado ou aberto
  no WhatsApp pelo utilizador. Sem pagamentos online nem reconciliação
  bancária.
- Sem facturação recorrente (planos/assinaturas) nem multi-empresa.
- Sem logótipo no PDF (usa monograma com as iniciais).
- Sem assinatura digital, transmissão à AGT nem ficheiro SAF-T (AO). Os
  relatórios e exportações são de gestão, não fiscais.
- Sem certificação AGT — ver [`CONFORMIDADE-AGT.md`](CONFORMIDADE-AGT.md).

## Roadmap sugerido

1. **Consolidar o MVP** com utilizadores reais: testes de usabilidade,
   correcções de fluxo, mais validações de NIF e de moradas.
2. **Notas de débito** (juros de mora, acertos a mais), envio de documentos por
   e-mail com o próprio cliente de correio e logótipo no PDF.
3. **Exportações fiscais**: ficheiro no formato SAF-T (AO) — só com o esquema
   oficial e o processo de validação à frente — e ligação ao Portal do
   Contribuinte.
4. **Validação AGT**: só com processo formal — contrato, especificações
   técnicas, testes e certificado. Nada disso é simulado neste repositório.
5. **Sincronização opcional** com backend próprio e cópias de segurança
   automáticas, mantendo os dados sob controlo do utilizador.

## Relação com o Bio Quiz

Este código é um projecto **independente**, alojado na pasta `af/` para
conveniência do repositório de trabalho. Não importa nem partilha código, dados
ou estilos do Bio Quiz, e não deve ser publicado no mesmo site. Para o separar:

```bash
git subtree split --prefix=af -b af-standalone   # cria um histórico só do A&F
```

Depois basta criar um repositório novo com esse ramo e apontar o domínio
próprio (por exemplo `af.ao`).
