# Bloco de perguntas — I Ciclo do Ensino Secundário (7ª, 8ª e 9ª classes)

Ficheiro novo: **`perguntas-iciclo.js`** (já incluído no `index.html` depois do script principal).

## O que ficou pronto

| Item | Estado |
|---|---|
| 3 classes (7ª, 8ª, 9ª) | ✅ |
| 14 disciplinas do currículo oficial | ✅ |
| 4 níveis: Fácil → Médio → Difícil → Muito Difícil | ✅ |
| Cartão novo em **Praticar** (Classe › Disciplina › Nível) | ✅ |
| Jogar **sem internet e sem Firebase** | ✅ |
| Botão no ADM → separador **Importar** → envia o bloco para o Firestore | ✅ |
| IDs determinísticos (reenviar não duplica perguntas) | ✅ |
| Nível “Muito Difícil” também no formulário do ADM | ✅ |
| ⏳ **Contagem decrescente por pergunta** (20/30/45/60 s ou sem limite): esgotou = resposta errada | ✅ |
| Explicação fica no ecrã até tocar em **Continuar →** (sem passagem automática) | ✅ |
| Tempo total gasto mostrado no resultado | ✅ |
| Contagem “Fácil 8/25 · Médio 8/25 · …” logo no cartão do bloco | ✅ |

## Perguntas que já existem

**951 perguntas**, todas validadas (4 opções, resposta correcta, explicação, sem repetições):

- 7ª Classe — 457 (todas as 14 disciplinas já com **8 ou mais por nível**)
- 8ª Classe — 251
- 9ª Classe — 243

O alvo que definiste é **25 por nível, por disciplina e por classe** (4 200 no total). O que falta está a ser
acrescentado célula a célula; vê o estado real em **Praticar → Bloco I Ciclo → 📊 Ver progresso do bloco**
(verde = nível completo, laranja = a crescer, cinzento = ainda vazio).

## Como jogar

1. Abre **Praticar**.
2. No cartão **🎯 Bloco I Ciclo do Ensino Secundário** escolhe Classe, Disciplina e Nível.
3. Escolhe o **tempo por pergunta** (20/30/45/60 segundos ou ∞ sem limite) — fica guardado no telemóvel.
4. Toca em **▶ COMEÇAR BLOCO - 25 PERGUNTAS**.

Durante o quiz: o relógio no canto mostra a **contagem decrescente** da pergunta actual (fica laranja a 10 s e vermelho a 5 s).
Se o tempo acabar, a pergunta **conta como errada**, a opção correcta fica destacada e a explicação aparece.
Depois de responderes, a explicação fica no ecrã — só avanças quando tocas em **Continuar →**.

As perguntas e as opções são baralhadas em cada tentativa; o quiz usa o mesmo ecrã, XP e estrelas do resto do app.

## Como enviar para o Firebase (opcional)

Serve para o bloco também aparecer aos alunos que procuram pelo caminho normal (MED › I Ciclo › classe › disciplina):

1. Entra no ADM (3 toques no cabeçalho).
2. Separador **📥 Importar**.
3. Botão **📥 ENVIAR BLOCO I CICLO (local) PARA O FIREBASE**.

Os documentos são gravados em `perguntas` com IDs `iciclo_<hash>`, por isso podes repetir o envio sem criar duplicados.

## Como acrescentar perguntas

No `perguntas-iciclo.js`, dentro de `BLOCO.dados[classe][disciplina][nivel]`:

```js
["Pergunta?", ["Opção A", "Opção B", "Opção C", "Opção D"], 0, "Explicação curta"],
```

O número antes da explicação é o índice da opção correcta (`0` = A, `1` = B, `2` = C, `3` = D).
Para um nível novo numa disciplina que ainda não existe, basta criar a chave do nível e a lista.

## Ficheiros alterados

- `perguntas-iciclo.js` — **novo** (banco + cartão + importação).
- `index.html` — carrega o novo ficheiro, opção “Muito Difícil” no ADM, botão de envio para o Firestore e atalho no cartão “Praticar Hoje”.
