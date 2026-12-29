# Guia rápido — primeira factura em 5 minutos

> Lembrete: o A&F está em **modo de preparação** (não validado pela AGT). Use-o
> para organizar a facturação, não para documentos fiscais.

## 1. Configurar a empresa (1 minuto)

Ao abrir a aplicação pela primeira vez:

1. Preencha **nome**, **NIF**, **endereço** e escolha o **regime de IVA**.
2. Confirme a **série** (por omissão `FT`) e o prazo de pagamento (30 dias).
3. Carregue em **Criar empresa e começar**.

Pode corrigir tudo depois em **Definições → Empresa**.

## 2. Criar clientes

**Clientes → Novo cliente**: nome e NIF são o essencial. Sem NIF, a factura não
identifica fiscalmente o adquirente (a aplicação avisa).

## 3. Criar artigos (opcional, poupa tempo)

**Artigos → Novo artigo**: descrição, preço unitário e taxa de IVA. Ao escrever
a descrição numa factura, o preço e a taxa são preenchidos automaticamente.

## 4. Emitir a factura

1. **Facturas → Nova factura**.
2. Escolha o cliente (a lista sugere os que já criou).
3. Preencha as linhas: descrição, quantidade, preço, desconto (%) e IVA.
4. Confirme datas e o local de prestação.
5. **Guardar rascunho** (não consome numeração) ou **Emitir factura**.

Ao emitir:

- o documento recebe o número `FT/ANO/0001` e passa a definitivo;
- é calculada a impressão digital de integridade;
- a operação fica na auditoria.

## 5. PDF e envio

Na página da factura: **Descarregar PDF**, **Abrir PDF em nova janela** ou
**Imprimir**. O PDF leva sempre a marca de documento de preparação.

## Anular (quando algo corre mal)

1. Abra a factura emitida.
2. **Anular factura** e escreva o motivo (mínimo 8 caracteres).
3. O número **não** volta a ser usado; o motivo aparece no PDF (com marca de
   água «ANULADA») e na auditoria.

Se quiser repetir a factura com correcções: **Duplicar para novo rascunho** e
emita com um número novo.

## Nota de crédito (corrigir uma factura emitida)

A nota de crédito é o documento certo quando a factura está **certa na forma mas
errada no valor** (devolução, desconto posterior, preço a mais). A factura não se
apaga nem se reescreve: emite-se uma nota de crédito contra ela.

1. Abra a factura emitida.
2. **Emitir nota de crédito** (na barra de acções ou no cartão «Créditos e saldo»).
3. Escreva o **motivo** (mínimo 8 caracteres) e ajuste as **quantidades a
   creditar** — pode ser parcial (ex.: 0,5 de 1 unidade).
4. Confirme. A nota recebe número próprio da série `NC` (ex.: `NC/2026/0001`).

Regras que a aplicação aplica:

- só se credita o que **resta** da factura; o cartão «Créditos e saldo» mostra
  o total, o já creditado e o saldo;
- facturas em rascunho ou anuladas não aceitam nota de crédito;
- a nota pode ser anulada (com motivo) e aí o saldo volta à factura;
- o painel passa a mostrar a facturação **líquida** de notas de crédito.

## Receber pagamentos (recibo)

1. Abra a factura emitida e escolha **Registar pagamento** (ou no cartão
   «Cobrança»).
2. Confirme o valor (vem pré-preenchido com o que falta receber — pode receber
   só parte), a data, a forma de pagamento e uma referência (transferência,
   cheque).
3. **Emitir recibo**. Fica com número próprio da série `RC` e liga-se à factura.

A factura passa a mostrar **Paga**, **Parcial**, **Pendente** ou **Vencida**
(conforme a data de vencimento) e a lista dos recibos. Um recibo anulado devolve
a dívida à factura. Uma factura com recibos só se anula depois de anular os
recibos.

## Relatórios e mapa de IVA

Em **Relatórios** escolha o exercício (ano) e veja:

- o **mapa mensal** — facturas, notas de crédito, base tributável, IVA, total
  líquido, recibos e recebido, com a linha do total do ano;
- o **IVA por taxa** (base e imposto, já líquido de créditos);
- os **principais clientes** do ano e o ticket médio;
- as **contas correntes** por cliente (facturado, creditado, recebido, em dívida
  e vencido).

**Exportar CSV** gera `af-mapa-mensal-ANO.csv`. É um mapa de gestão: confirme
sempre o IVA a entregar com o contabilista.

## Experimentar com dados de demonstração

No arranque, escolha **«Só quero experimentar»**; mais tarde, em
**Definições → Dados de demonstração**. Fica com uma empresa fictícia, clientes,
artigos, facturas (uma anulada, uma em rascunho) e uma nota de crédito. Aparece
uma faixa azul no topo enquanto estiver em demonstração, com o atalho para
**apagar tudo e recomeçar** (a versão anterior fica recuperável).

## Exportar para Excel

Em **Facturas → Exportar CSV** sai um ficheiro com os documentos que estão a ser
mostrados (respeita pesquisa e filtros): tipo, número, estado, datas, cliente,
NIF, base, IVA, total, documento corrigido, motivo e impressão digital. Abre
directamente no Excel em português (separador `;`, decimais com vírgula).

## Não perder dados

**Definições → Dados e segurança → Exportar cópia**. Guarde o ficheiro `.json`
num local seguro (pen, drive, e-mail para si próprio). Para recuperar:
**Importar cópia**. Existe também **Restaurar versão anterior** para voltar ao
estado imediatamente anterior à última gravação.

## Instalar no telemóvel

Abra a aplicação no navegador e escolha **Adicionar ao ecrã principal**
(Android/Chrome) ou **Partilhar → Adicionar ao ecrã principal** (iPhone/Safari).
Passa a abrir como aplicação, incluindo sem internet.

## Perguntas frequentes

**Porque diz «não validado pela AGT»?**
Porque o processo de validação/certificação ainda não existe neste produto. É
uma exigência legal para documentos fiscais. Ver `CONFORMIDADE-AGT.md`.

**Posso usar o A&F para facturar a clientes reais?**
Pode usar os documentos como controlo interno, orçamentos ou preparação. Para
efeitos fiscais, use um software da lista oficial da AGT (ou o Portal do
Contribuinte, quando aplicável ao seu regime).

**Os dados vão para a internet?**
Não. Ficam no seu dispositivo. Sem cópia de segurança, não há recuperação.
