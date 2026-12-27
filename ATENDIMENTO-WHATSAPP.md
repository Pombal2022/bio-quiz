# Atendimento no WhatsApp — Bio Quiz (número 950 379 385)

> **Nota honesta:** eu não consigo ler nem enviar mensagens do teu WhatsApp — não há ligação ao
> WhatsApp nesta sessão (o conector não existe aqui). O que está feito é o que se usa antes da
> automação: **as respostas prontas dentro da app**, para responderes em 10 segundos, e a
> configuração do WhatsApp Business para reduzir trabalho repetido.

---

## 1. Onde estão as respostas (já funciona)

**ADM → 💬 Atendimento**

1. Escreves o **nome do cliente**.
2. Escolhes o **tipo** (Saúde 2 000 · Meu aluno 1 500 · Universitário 2 500 · Escola).
3. Escolhes a **situação** (apresentação, preço, teste, pagamento, entrega do código, não consegue
   entrar, renovação, «é caro», «sem net», «já tenho livros», escola, vendedor, indicações,
   reembolso).
4. **📋 Copiar** → cola no WhatsApp.
5. Se escreveres o telefone (ex.: `244923111222`), o botão **💬 Abrir WhatsApp do cliente** abre a
   conversa já com o texto escrito.

Tudo funciona **offline**: o texto é montado no telemóvel.

---

## 2. Configurar o WhatsApp Business (30 minutos, uma vez)

Em **WhatsApp Business → Configurações**:

| Onde | O que pôr |
|---|---|
| **Perfil → Nome** | `Bio Quiz Angola` |
| **Perfil → Categoria** | Educação |
| **Perfil → Descrição** | `Perguntas do currículo angolano (7 670), com explicação e sem internet. Acesso de 30 dias. Escolas e alunos.` |
| **Catálogo** | 1 serviço: «Acesso Bio Quiz — 30 dias», 2 500 Kz, descrição: todas as disciplinas, offline, com explicação |
| **Mensagem de saudação** | `Olá! 👋 Bem-vindo ao Bio Quiz. Diz-me: 1) que classe/curso 2) que disciplinas queres treinar. Respondo já.` |
| **Mensagem de ausência** | `Obrigado pela mensagem! Estou em serviço e respondo até ao fim do dia. Se quiseres adiantar: preços — Saúde 2 000 Kz, meu aluno 1 500 Kz, universitário 2 500 Kz, escolas por pacote.` |
| **Respostas rápidas** (atalhos) | ver tabela abaixo — escreves `/preco` e sai o texto todo |
| **Etiquetas** | `Novo`, `Pagou`, `Activo`, `Renovar`, `Escola`, `Vendedor`, `Problema` |

### Respostas rápidas — atalhos a criar

| Atalho | Texto |
|---|---|
| `/preco` | Usa a mensagem «Responder ao preço» do ADM (2 000 / 1 500 / 2 500 Kz) |
| `/teste` | «3 dias grátis, um por pessoa» |
| `/pagar` | Multicaixa Express / Unitel Money **950 379 385** + pedir comprovativo |
| `/codigo` | «Pagamento confirmado ✅ O teu código é: …» |
| `/entrar` | Passos para activar; «liberto o telemóvel se mudaste» |
| `/renovar` | Aviso de 3 dias + valor |
| `/escola` | Apresentação ao director com margens (21 000 Kz num pacote de 30) |
| `/vendedor` | Regras: 500 Kz novo, 250 Kz renovação, pago à sexta |

---

## 3. Regras de atendimento (as que fazem dinheiro)

1. **Responder em menos de 1 hora** no horário 8h–21h. Quem espera, desiste.
2. **Nunca dar código sem pagamento confirmado.** Um código entregue «para pagar amanhã» é
   dinheiro perdido.
3. **Registar sempre no ADM → 💰 Vendas**, com quem vendeu e o valor. Sem registo não há
   comissão nem contas certas.
4. **Pedir 2 indicações** a cada cliente satisfeito. É a publicidade mais barata que existe.
5. **Nunca discutir.** Se o cliente está irritado: «Entendo, deixa-me resolver isso hoje» e
   resolve. Uma reclamação bem tratada traz 2 clientes.
6. **Não prometer o que a app não faz** (não dá certificados, não substitui professor, não tem
   aulas em vídeo).

---

## 4. Os quatro fluxos que se repetem

### A. Cliente novo
1. Saudação + pergunta: **classe e disciplinas**.
2. Mostra **3 ecrãs** (pergunta, explicação, resultado) — pede print ao próprio cliente depois.
3. Preço do segmento certo.
4. **Teste de 3 dias** se hesitar.
5. Fecha: «Queres que active agora?»

### B. Cliente que pagou
1. Confirmar o comprovativo (Multicaixa/Unitel).
2. **Gerar o código no ADM** (30 dias, com o vendedor e o valor).
3. Enviar o código + como usar + «fica ligado ao teu telemóvel».
4. Etiqueta `Activo` e **data de expiração no teu caderno/ADM**.

### C. Cliente com problema
1. «Diz-me o que aparece no ecrã» — nunca «deve ser da net».
2. Se mudou de telemóvel → **ADM → Libertar telemóvel**.
3. Se expirou → renovar ou novo código.
4. Se a app não abre → confirmar que está a usar o link certo.

### D. Escola
1. Falar com o **director/coordenador**, fora da aula.
2. Levar a **tabela de margens** (10 alunos = 5 000 Kz para a escola … 50 alunos = 45 000 Kz).
3. Deixar **3 códigos grátis** (director + 2 professores) e **marcar dia para voltar**.
4. Fechar em pacote de 10 no primeiro mês. Nunca começar pelo de 50.
5. **Cobrar antes de gerar** os códigos do pacote.

---

## 5. Horários e volume (para não falhar)

| Momento | Porque é quando vendes |
|---|---|
| **Sexta à tarde / sábado** | alunos com tempo, pais em casa, escolas com actividades |
| **Véspera de testes e exames** | dor máxima — preparação |
| **Início do mês** | dinheiro disponível |
| **Fim do mês** | mais difícil: usa teste grátis e fecha no início |

Responde aos pings **à hora do almoço e à noite** (20h–21h30) — é quando os alunos estão no
telemóvel.

---

## 6. Quando quiseres automatizar a sério

Isto que está feito é **atendimento assistido** (tu carregas em copiar). A automação real exige:

- **WhatsApp Business API** (Meta Cloud API, directa ou por um fornecedor angolano/internacional);
- número **verificado** e um **servidor** que receba e responda às mensagens (custo por conversa
  e mensalidade do fornecedor);
- regras de resposta automática para: preço, como pagar, entrega de código, renovação.

**Cuidado:** os códigos de acesso **não devem ser enviados automaticamente** — têm de ser gerados
por ti depois de confirmares o pagamento. Automatiza o *antes* (preço, dúvidas, teste) e deixa o
*código* para a tua mão.

Se quiseres seguir por aí, o que eu posso preparar é o guião completo de respostas automáticas e a
lista de dados que o sistema teria de receber (nome, telefone, pagamento confirmado → código).

---

## 7. Resumo

- **ADM → 💬 Atendimento** = as 14 respostas prontas, com o preço certo por segmento e o link
  directo para a conversa.
- **WhatsApp Business** = saudação, ausência, catálogo e 8 atalhos (`/preco`, `/pagar`, …).
- **Regra de ouro:** código só depois do pagamento; venda registada no ADM; 2 indicações por
  cliente satisfeito.
