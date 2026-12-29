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
| O cronómetro + “Continuar →” valem em **todos os quizzes** (não só no bloco) | ✅ |
| **Imagens nas perguntas** (Pré-Escolar): campo `imagem`/`imagemUrl` ou link no texto, e opções que são desenhos | ✅ |
| ADM: campo “Link da imagem (opcional)” ao criar/editar perguntas | ✅ |
| Etiqueta de **versão** no fundo da página + aviso “versão nova” (via `versao.txt`) | ✅ |
| Contagem “Fácil 8/25 · Médio 8/25 · …” logo no cartão do bloco | ✅ |

## Perguntas que já existem

**1 186 perguntas** no bloco:

- 7ª Classe — 524 (todas as 14 disciplinas já com **8 ou mais por nível**)
- 8ª Classe — 335
- 9ª Classe — 327

**Informática está completa nas três classes:** 100 perguntas por classe, com 25 em cada um dos
quatro níveis — 300 perguntas no total. Estas perguntas foram validadas (4 opções, resposta correcta,
explicação e sem repetições exactas na disciplina).

O alvo que definiste é **25 por nível, por disciplina e por classe** (4 200 no total). As restantes
células continuam a ser completadas; vê o estado real em **Praticar → Bloco I Ciclo → 📊 Ver progresso do bloco**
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

## Imagens (Pré-Escolar e outras)

O ecrã do quiz passou a mostrar imagens. Basta, na pergunta, ter um destes campos:

```json
{ "pergunta": "Qual é o animal?", "imagem": "https://.../cavalo.png" }
```

Também funciona se o link estiver dentro do texto da pergunta, e há suporte para
`opcoesImagens: ["urlA","urlB","urlC","urlD"]` (opções que são desenhos) ou para opções
que sejam directamente links de imagem.

No ADM há agora o campo **“Link da imagem (opcional)”**, com pré-visualização do link
enquanto escreves.

### Emojis como imagem (Pré-Escolar)

As perguntas do Pré-Escolar guardam **emojis** no campo `imagem` (ex.: `"🍎"`, `"🐶"`,
`"🍎🍎🍎"`, `"⭐⭐⭐⭐⭐"`). O quiz desenha-os **em grande** (até 64 px, ajustando o tamanho
ao número de símbolos) em vez de tentar abri-los como ficheiro. Opções que são só um emoji
também aparecem maiores. No ADM, o campo de imagem aceita **link ou emoji**, com pré-visualização.

### Se a imagem não carregar

O carregador tenta vários formatos do mesmo link antes de desistir:

- link normal, `<img src="...">` no texto, ou markdown `![](url)`;
- **Google Drive** (`file/d/ID/view`) → convertido para imagem directa (thumbnail);
- **Dropbox** → `?raw=1`;
- `http://` → tentado primeiro em `https://`;
- **caminho relativo** (`imagens/pre-escolar/bola.png`) → resolvido contra a página
  e ainda tentado dentro de `imagens/`, `fotos/`, `img/`, `imgs/`, `assets/`;
- sem internet → avisa e **recarrega sozinho** quando a rede volta.

Só depois de todas as tentativas aparece “⚠️ A imagem desta pergunta não carregou”, com
um link **“Abrir o link da imagem”** e o próprio link (para se perceber o que falhou).

Para ver o estado real dos links: **ADM → Importar → 🔍 DIAGNOSTICAR IMAGENS** —
lista as imagens das perguntas guardadas no telemóvel e marca cada uma ✅ abre / ❌ não abre.

## Versão / cache (se o telemóvel mostrar a versão antiga)

- O fundo da página mostra `Bloco I Ciclo · versão 2026-12-27.23`.
- Se aparecer no topo **“🔄 Versão nova disponível”**, basta tocar para actualizar.
- À mão: abrir `https://pombal2022.github.io/bio-quiz/?v=23` uma vez (muda o endereço,
  logo o browser não usa a cópia em cache).

## Ficheiros alterados

- `perguntas-iciclo.js` — **novo** (banco + cartão + importação).
- `index.html` — carrega o novo ficheiro, opção “Muito Difícil” no ADM, botão de envio para o Firestore e atalho no cartão “Praticar Hoje”.
