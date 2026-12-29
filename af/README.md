# A&F — Facturação para empresários e empreendedores em Angola

MVP de uma aplicação de facturação independente, pensada para o mercado angolano:
empresa, clientes, artigos/serviços, facturas em PDF, controlo de numeração e
anulação com registo. Funciona como **web app responsiva e PWA instalável**,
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

---

## Estado actual (v0.3.0)

| Área | Estado |
| --- | --- |
| Cadastro da empresa (NIF, endereço, regime de IVA) | ✅ |
| Clientes e artigos/serviços | ✅ |
| Facturas: rascunho → emissão → anulação | ✅ |
| Numeração sequencial por série e ano, sem reutilização | ✅ |
| PDF A4 gerado no dispositivo (sem internet, sem bibliotecas) | ✅ |
| Impressão digital SHA-256 encadeada + verificação de integridade | ✅ |
| Registo de auditoria e cópia de segurança (exportar/importar) | ✅ |
| PWA offline instalável | ✅ |
| Validação/certificação AGT, transmissão, SAF-T, notas de crédito | ❌ (ver roadmap) |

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

Exemplo de PDF gerado pela aplicação (dados fictícios):
[`docs/exemplo-factura.pdf`](docs/exemplo-factura.pdf) — regenerar com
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
- **Controlo de numeração**: `PREFIXO/ANO/0001`, contínuo por série e por ano;
  pré-visualização do próximo número; séries configuráveis; detecção de falhas
  e duplicados na auditoria.
- **Integridade**: cada documento emitido tem uma impressão digital SHA-256 que
  inclui a impressão do documento anterior (cadeia). A verificação acusa
  alterações ou remoções.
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
│       ├── core/               regras puras (dinheiro, impostos, numeração,
│       │                       integridade, validação, datas)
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
- Sem notas de crédito/débito nem recibos (apenas factura).
- Sem envio por e-mail, sem pagamentos e sem gestão de dívidas.
- Sem logótipo no PDF (usa monograma com as iniciais).
- Sem assinatura digital, transmissão à AGT, SAF-T (AO) ou exportações fiscais.
- Sem certificação AGT — ver [`CONFORMIDADE-AGT.md`](CONFORMIDADE-AGT.md).

## Roadmap sugerido

1. **Consolidar o MVP** com utilizadores reais: testes de usabilidade,
   correcções de fluxo, mais validações de NIF e de moradas.
2. **Notas de crédito e recibos** com séries próprias e ligação ao documento
   original (a anulação passa a ser sempre documentada).
3. **Exportações**: CSV/Excel mensal e ficheiro no formato SAF-T (AO).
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
