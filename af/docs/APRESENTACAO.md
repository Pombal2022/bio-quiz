# A&F — aplicação de facturação para Angola

Aplicação web (PWA) de facturação para empresários e empreendedores em Angola.
Corre no navegador, funciona offline e guarda tudo no dispositivo: **não há
servidor, conta, subscrição nem telemetria**.

> **Modo de preparação.** O A&F não é software validado nem certificado pela AGT.
> Os PDF saem marcados como documento de preparação e **não substituem uma
> factura válida para efeitos fiscais**. Nenhum certificado é simulado.
> Detalhe em [`../CONFORMIDADE-AGT.md`](../CONFORMIDADE-AGT.md).

## Abrir

```bash
cd af
npm run dev      # http://localhost:4173
npm test         # 80 testes (núcleo, repositório, PDF, interface)
```

Também serve qualquer alojamento estático (GitHub Pages, Netlify, Cloudflare
Pages): não há build nem dependências em tempo de execução.

No primeiro ecrã pode configurar a empresa em dois passos **ou** escolher
«Só quero experimentar» e ver a aplicação já preenchida com dados fictícios.

## O que está incluído

| Área | O que faz |
| --- | --- |
| Empresa | Nome, NIF, endereço, contactos, actividade e regime de IVA. |
| Clientes | Cadastro, pesquisa, arquivo automático quando há documentos. |
| Artigos | Descrição, referência, unidade, preço e taxa de IVA. |
| Facturas | Rascunho → emissão → anulação com motivo; duplicação; PDF A4. |
| Orçamentos | Série própria (`OR`), validade, PDF «orçamento» e conversão em factura num clique. |
| Retenção na fonte | 0 %, 6,5 %, 10 % ou 15 % por factura; o PDF e os saldos mostram o líquido a receber. |
| Numeração | `FT/2026/0001` por série e ano, sem reutilização; séries configuráveis. |
| Notas de crédito | Série própria (`NC`), ligadas à factura, limitadas ao saldo. |
| Recibos e cobrança | Série própria (`RC`), pagamentos totais ou parciais, estado paga/parcial/pendente/vencida, antiguidade de saldos e lembrete para WhatsApp. |
| Partilha | Enviar o PDF pela partilha do telemóvel (WhatsApp, e-mail, drive) sem passar por servidores. |
| Relatórios | Mapa mensal (inclui recebimentos), IVA por taxa, clientes e contas correntes. |
| Exportações | CSV de documentos e CSV do mapa mensal (Excel em português). |
| Integridade | Impressão digital SHA-256 encadeada e verificação de alterações. |
| Auditoria | Registo de criações, emissões, anulações, cópias e configurações. |
| Cópias de segurança | Exportar/importar JSON e restaurar a versão anterior. |
| PWA | Instalável, offline, atalhos para nova factura e clientes. |

## Percurso de três minutos

1. **Configuração** — nome, NIF, endereço e regime de IVA; de seguida, série e
   taxa por omissão.
2. **Cliente** — «Novo cliente» com nome e NIF.
3. **Factura** — «Nova factura», escolher cliente, adicionar linhas (quantidade,
   preço, desconto, IVA), emitir.
4. **PDF** — descarregar, abrir em nova janela, imprimir ou partilhar.
5. **Correcção** — «Emitir nota de crédito» a partir da factura, com motivo.
6. **Pagamento** — «Registar pagamento» → valor, forma e referência → recibo.
7. **Cobrança** — numa factura vencida, «Lembrete de cobrança» → copiar ou
   enviar por WhatsApp.
8. **Fecho do mês** — «Relatórios» → mapa mensal e antiguidade de saldos →
   exportar CSV.

Percurso alternativo (quem vende por proposta): **Orçamentos → Novo orçamento**
→ emitir → **Converter em factura** quando o cliente aceitar.

## Decisões que interessam a quem usa

- **Dinheiro em inteiros** (cêntimos e milésimos): não há erros de vírgula
  flutuante nos totais.
- **Nada se apaga depois de emitido**: documentos anulam-se com motivo e número
  consumido; correcções fazem-se por nota de crédito e pagamentos por recibo.
- **Tudo local**: a cópia de segurança JSON é a única rede de protecção — exporte
  com regularidade (Definições → Dados e segurança).
- **Criptografia exige HTTPS ou localhost**: sem contexto seguro a emissão é
  bloqueada com mensagem clara, em vez de emitir sem impressão digital.

## Limites conhecidos

- Um emitente por instalação; sem multi-utilizador nem sincronização.
- Sem notas de débito nem facturação recorrente (planos/assinaturas); a
  cobrança é registada à mão (sem pagamentos online nem reconciliação
  bancária), embora haja lembrete pronto a enviar.
- Sem assinatura digital, transmissão à AGT, séries atribuídas pela AGT ou
  ficheiro SAF-T (AO).
- Sem logótipo no PDF (usa monograma com as iniciais).
- Relatórios e exportações são de **gestão**, não fiscais.

## Documentação

- [`../README.md`](../README.md) — visão geral, estado e roadmap.
- [`../GUIA-RAPIDO.md`](../GUIA-RAPIDO.md) — primeiro uso, passo a passo.
- [`../ARQUITETURA.md`](../ARQUITETURA.md) — camadas, modelo de dados, hash, PDF.
- [`../CONFORMIDADE-AGT.md`](../CONFORMIDADE-AGT.md) — requisitos legais,
  o que está implementado e o que falta para a validação.
- Exemplos de PDF: [`exemplo-factura.pdf`](exemplo-factura.pdf),
  [`exemplo-nota-credito.pdf`](exemplo-nota-credito.pdf),
  [`exemplo-recibo.pdf`](exemplo-recibo.pdf) e
  [`exemplo-orcamento.pdf`](exemplo-orcamento.pdf) (dados fictícios).
