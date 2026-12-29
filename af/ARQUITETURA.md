# Arquitectura do A&F

Notas de desenho para quem vai manter ou evoluir o projecto.

## 1. Princípios

1. **Sem build step.** Módulos ES nativos, servidos directamente. Deploy em
   qualquer alojamento estático. Abrir a pasta e funciona.
2. **Zero dependências em runtime.** O PDF é gerado por código próprio. A única
   dependência (jsdom) é de desenvolvimento, para testar a interface.
3. **Regras isoladas da interface.** `core/` não conhece DOM nem armazenamento;
   `data/` conhece armazenamento mas não DOM; `ui/` só desenha e delega.
4. **Dinheiro e quantidades em inteiros.** Cêntimos (`precoUnitario`,
   `totais`) e milésimos (`quantidade`); percentagens em pontos base
   (`taxaBp`, `descontoBp`, onde 10000 = 100 %). Nunca `float` para dinheiro.
5. **Dados no dispositivo, por omissão.** Sem contas, sem servidor, sem
   telemetria. A cópia de segurança é explícita e do utilizador.
6. **Honestidade fiscal codificada.** O modo de preparação e os avisos são
   parte do produto, não texto opcional (ver `CONFORMIDADE-AGT.md`).

## 2. Camadas

```
ui/  ──►  data/repositorio  ──►  core/ (money, taxes, numbering, integrity, validation, format)
                 │
                 └─►  data/persistencia (IndexedDB | localStorage | memória)

ui/  ──►  pdf/fatura-pdf ──►  pdf/pdf (+ pdf/metrics)
```

| Módulo | Responsabilidade |
| --- | --- |
| `core/money.js` | Leitura/escrita de valores no formato angolano, arredondamento inteiro. |
| `core/taxes.js` | Cálculo por linha (quantidade × preço − desconto + imposto), agregação por taxa e retenção na fonte. |
| `core/numbering.js` | Formato `PREFIXO/ANO/0001`, sequência por série/ano, auditoria de falhas. |
| `core/relatorios.js` | Agregações puras: resumo mensal, IVA por taxa, clientes, anos disponíveis, antiguidade de saldos, texto do lembrete de cobrança, linhas de CSV. |
| `core/csv.js` | CSV para Excel em português (separador `;`, vírgula decimal, BOM, CRLF). |
| `core/integrity.js` | JSON canónico, SHA-256 (Web Crypto), cadeia de documentos. |
| `core/validation.js` | Regras de empresa, cliente, artigo e documento (erro vs aviso). |
| `core/format.js` | Datas (fuso `Africa/Luanda`), identificadores, iniciais. |
| `data/persistencia.js` | Três adaptadores com a mesma interface `ler/gravar/remover`. |
| `data/repositorio.js` | Regras de negócio, numeração transaccional, auditoria, backup. |
| `pdf/pdf.js` | Escritor PDF (A4, Helvetica WinAnsi, texto, rect, linha, rotação). |
| `pdf/fatura-pdf.js` | Composição da factura, paginação e rodapés. |
| `ui/*` | Moldura, componentes, vistas, diálogos, notificações. |

## 3. Modelo de dados

Persistido num único documento lógico com duas cópias rotativas:

```
af.estado.actual      ← último estado gravado
af.estado.anterior    ← estado imediatamente anterior (rollback)
```

Forma do documento:

```js
{
  esquema: 4,                     // 5 quando o formato mudar de novo
  configuracao: {
    onboardingConcluido: bool,
    empresa: { nome, nif, endereco, municipio, provincia, telefone, email, website, actividade, regimeIva },
    faturacao: { seriePredefinidaId, taxas[], taxaPredefinidaBp, diasVencimento,
                 condicoesPagamento, localPrestacao, observacoesPredefinidas, retencaoBp },
    series: [{ id, tipo: 'factura' | 'orcamento' | 'nota-credito' | 'recibo', codigo, rotulo, largura, ativa }],
    software: { nome, versao, modo, validacaoAgt },
    seguranca: { ultimaCopiaEm, ultimaVerificacaoEm }
  },
  clientes: [{ id, nome, nif, endereco, municipio, telefone, email, arquivado, criadoEm, actualizadoEm }],
  produtos: [{ id, descricao, referencia, unidade, precoUnitario, taxaBp, criadoEm, actualizadoEm, arquivado }],
  faturas: [{
    id, tipo: 'factura' | 'orcamento' | 'nota-credito' | 'recibo',
    estado: 'rascunho' | 'emitida' | 'anulada',
    serieId, serieCodigo, serieRotulo, numero, ano, sequencia,
    clienteId, cliente: {…snapshot…}, emitente: {…snapshot…},
    linhas: [{ id, descricao, quantidade, precoUnitario, descontoBp, taxaBp }],
    totais: { bruto, desconto, base, imposto, total, porTaxa[] },
    dataEmissao, dataVencimento, localPrestacao, formaPagamento, observacoes,
    regimeIva, moeda: 'AOA',
    // notas de crédito e recibos:
    documentoRelacionadoId, documentoRelacionado: { id, tipo, numero, dataEmissao, total },
    motivo,               // só notas de crédito
    referencia,           // só recibos (transferência, cheque, …)
    retencaoBp, retencao, // só facturas (base × taxa; inteiro em cêntimos)
    conversao: { facturaId, em } | undefined,  // só orçamentos convertidos
    criadaEm, actualizadaEm, emitidaEm,
    hash, hashVersao, hashAnterior, cancelamento: { motivo, data, registadoPor } | null
  }],
  contadores: { [serieId]: { ano, ultimaSequencia } },
  auditoria: [{ id, em, tipo, entidade, entidadeId, resumo, … }],
  meta: { criadoEm, actualizadoEm, revisao, ultimoHash }
}
```

Decisões relevantes:

- **Snapshot de cliente e emitente** na emissão: alterações posteriores no
  cadastro não alteram documentos já emitidos.
- **Rascunhos** têm `numero: null` e não tocam nos contadores.
- **Eliminação**: rascunhos podem ser apagados; emitidos nunca. Clientes com
  facturas passam a `arquivado` em vez de desaparecerem.
- **Contadores por série** (não globais) e reinício em cada ano económico.
- **Quatro tipos de documento** na mesma tabela `faturas` (`tipo`): factura,
  orçamento, nota de crédito e recibo. Partilham numeração, hash, PDF e ciclo
  de vida (rascunho → emitida → anulada), mas cada um com a sua série.
- **Orçamentos** não são facturação: ficam fora dos totais, dos anos e da
  antiguidade de saldos; ao converter em factura, é criado um rascunho novo
  (o orçamento guarda apenas `conversao`, que não entra no hash).
- **Saldo da factura** = `total − retenção na fonte − notas de crédito −
  recibos`. É calculado, não guardado, para não haver dois valores que possam
  divergir. A retenção fica guardada no documento porque é acordada na emissão
  e não pode ser recalculada sem conhecer a taxa aplicada.
- **Anulação com créditos ou pagamentos**: uma factura com notas de crédito ou
  recibos emitidos não pode ser anulada antes deles; evita documentos sem
  origem válida e totais incoerentes.
- **Recibos**: têm uma linha única sem IVA (o valor recebido), para reutilizarem
  numeração, hash, PDF e ciclo de vida. O estado de cobrança
  (`paga`/`parcial`/`pendente`/`vencida`) é **calculado**, comparando o
  vencimento com a data de hoje e descontando créditos e recibos.
- **Relatórios calculados na hora** a partir dos documentos emitidos: não há
  totais materializados que possam ficar desactualizados.

## 4. Numeração

`proximaSequencia(contador, ano)` devolve 1 se o ano mudou; caso contrário
`ultimaSequencia + 1`. Na emissão, além disso, existe uma salvaguarda que
avança a sequência se já existir um documento com o mesmo `(serieId, ano,
sequencia)` — protege contra restauros de cópias antigas. A auditoria da série
usa `auditarSequencia` para listar números em falta e duplicados.

## 5. Integridade

`dadosParaHash` escolhe apenas campos que **não mudam depois da emissão**
(identificação, datas, partes, linhas, totais, `hashAnterior`). O estado de
anulação fica de fora, para que anular não invalide o documento original.

O conjunto de campos é versionado (`HASH_VERSAO`, actualmente 3: acrescentou a
retenção na fonte aos campos da v2) e a versão
usada fica gravada em cada documento (`hashVersao`). A v1 não cobria o código
da série; a v2 cobre ainda, nas notas de crédito, o número e a data da factura
corrigida e o motivo. Documentos antigos sem `hashVersao` continuam a ser
verificados com a v1, por isso nada quebra ao actualizar — mas a nota de
crédito não pode "trocar" de factura sem acusar.
O hash é `SHA-256(JSON canónico)`, com chaves ordenadas e sem espaços, o que
torna a verificação reprodutível em qualquer máquina.

`verificarCadeia` percorre os documentos emitidos por ordem de emissão e detecta
(a) conteúdo alterado (hash recalculado diferente) e (b) encadeamento quebrado
(`hashAnterior` diferente do hash do documento anterior, incluindo remoções).

## 6. PDF

Sem bibliotecas: `pdf/pdf.js` escreve a estrutura PDF 1.4 (objectos, streams,
xref, trailer, metadados em UTF-16BE) e usa as fontes padrão Helvetica /
Helvetica-Bold / Helvetica-Oblique com `WinAnsiEncoding`. As larguras dos
glifos vêm de `pdf/metrics.js`, gerado a partir dos AFM oficiais por
`tools/gerar-metricas-pdf.py` (não editar à mão).

- Texto é escrito em hexadecimal WinAnsi; caracteres fora de cp1252 tornam-se
  `?`. Português é integralmente suportado.
- Quebra de linha e alinhamento são calculados com as métricas reais, o que
  permite colunas numéricas alinhadas.
- Paginação: o cabeçalho de tabela repete-se; os rodapés são escritos no fim,
  quando já se conhece o total de páginas.
- Limitações: só texto e formas (sem imagens/logo, sem fontes embutidas, sem
  compressão de streams). Suficiente para facturas e mantém o ficheiro pequeno
  (~13 KB por documento).

## 7. Interface

- **Encaminhador por hash** (`#/facturas/:id`), sem dependências.
- Vistas são funções que devolvem um elemento; a moldura é construída uma vez e
  o conteúdo é substituído. `ctx.recarregar()` volta a montar a vista actual.
- HTML dinâmico passa por `esc()` em todos os dados do utilizador — as vistas
  nunca interpolam texto sem escape.
- Diálogos usam `<dialog>` nativo com `showModal()`, fecho por backdrop e tecla
  Escape.
- Formulários usam `data-campo` e `lerCampos`/`mostrarProblemas`, o que mantém
  a validação consistente entre vistas.
- Layout mobile-first: barra lateral em desktop, barra inferior em telemóvel.

## 8. Persistência e segurança dos dados

- IndexedDB (`af-facturacao` / loja `estado`) é a via principal; `localStorage`
  serve de alternativa; memória serve os testes.
- Cada gravação roda as cópias: o estado anterior fica em
  `af.estado.anterior`, o que permite «Restaurar versão anterior».
- A importação de cópia de segurança substitui os dados **depois** de confirmar
  e guarda o estado actual no slot anterior.
- `crypto.subtle` exige contexto seguro: HTTPS ou `localhost`. Em HTTP simples a
  emissão falha com mensagem explícita (não há hash — logo, não se emite).

## 9. Testes

| Ficheiro | Cobertura |
| --- | --- |
| `tests/nucleo.test.js` | Dinheiro, impostos, numeração, hash, validação, datas. |
| `tests/repositorio.test.js` | Emissão, sequência e ano, anulação, integridade, backups, auditoria, estatísticas. |
| `tests/recibo.test.js` | Liquidação total e parcial, limites, vencimento, anulação, contas correntes, hash e CSV. |
| `tests/relatorios.test.js` | Resumo mensal com sinais, IVA por taxa, CSV, antiguidade de saldos, lembrete de cobrança e dados de demonstração/reinício. |
| `tests/orcamento.test.js` | Orçamentos: série própria, validade, conversão única em factura, retenção na fonte e saldos. |
| `tests/nota-credito.test.js` | Numeração própria, ligação à factura, saldo, limites, anulação, hash, estatísticas líquidas, CSV. |
| `tests/pdf.test.js` | Estrutura PDF (xref/objectos), acentos, conteúdo da factura, nota de crédito, multi-página, fluxo completo. |
| `tests/interface.test.js` | Percurso completo no DOM com jsdom: onboarding → cliente → artigo → factura → nota de crédito → CSV → PDF → anulação → auditoria → backup. |
| `tests/orcamento-interface.test.js` | No DOM: orçamento → conversão em rascunho → factura com retenção → lembrete de cobrança → antiguidade de saldos. |

## 10. Evolução prevista

- **Backend opcional**: substituir `data/persistencia` por um cliente HTTP
  mantendo `Repositorio`. As regras de numeração teriam de passar a ser
  transaccionais no servidor (a salvaguarda local não chega para múltiplos
  utilizadores).
- ~~**Notas de crédito**~~ (feito na v0.4): `tipo: 'nota-credito'` e campo `documentoRelacionado`; séries
  próprias; a anulação passaria a ser sempre documentada por nota de crédito.
- **SAF-T / AGT**: novo módulo `core/fiscal/` com validadores e exportadores,
  activado apenas depois da validação formal.
- **Logótipo no PDF**: exigiria suporte a imagens (JPEG `DCTDecode`) no escritor.
