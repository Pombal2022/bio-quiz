# Banco de perguntas do app (`perguntas-app.js`)

O app já **não depende do Firebase para ter perguntas**. O ficheiro `perguntas-app.js`
traz um banco embutido com **1 733 perguntas**, carregado em todas as páginas.

```html
<script src="perguntas-app.js?v=1"></script>
```

## O que está coberto

| Ministério | Nível | Pares classe × disciplina | Com perguntas | Perguntas |
|---|---|---|---|---|
| MED | Educação Pré-Escolar | 6 | **6** | 71 |
| MED | Ensino Primário (1ª–6ª) | 54 | **54** | 451 |
| MED | I Ciclo (7ª–9ª) | 42 | — (noutro ficheiro) | 951 em `perguntas-iciclo.js` |
| MED | II Ciclo (10ª–12ª, 3 cursos) | 99 | **99** | 1 788 |
| MED | Ensino Técnico Médio Profissional | 673 | 0 | — (faltam) |
| MESCTI | Ciências da Saúde | 213 | 0 | — (faltam) |
| MESCTI | Ciências Exatas e Engenharias | 97 | 0 | — (faltam) |
| MESCTI | Ciências Sociais e Humanas | 93 | 0 | — (faltam) |

Além disso entraram as **415 perguntas** que estavam em `perguntas.json` (PR #3), incluindo
Formação Média-Técnica (180) e Ciências Médicas/Fisiologia (108).

## Como o quiz usa o banco

1. O aluno escolhe Ministério → Nível → Curso → Classe → Disciplina.
2. O app procura no Firestore; se não houver (ou se estiver offline), usa o cache do telemóvel.
3. **Se ainda faltarem perguntas, completa até 25 com o banco embutido** (`comBancoApp`).
4. O resultado é que qualquer par classe/disciplina coberto **joga offline desde o primeiro dia**.

Funções globais:

| Função | Para que serve |
|---|---|
| `perguntasDoBancoApp({nivel, classe, disciplina})` | devolve perguntas do banco (baralhadas) |
| `comBancoApp(lista, filtro)` | completa uma lista até 25 com o banco |
| `estatisticasBancoApp()` | total e contagem por classe/disciplina |
| `importarBancoAppFirebase()` | ADM: envia o banco todo para o Firestore (curso corrigido pelo currículo) |
| `mostrarCoberturaBanco()` | ADM: mostra a cobertura por classe |

## No ADM (tab Importar)

- **📥 ENVIAR BANCO DO APP PARA O FIREBASE** — envia em lotes de 400; corrige o campo
  `curso` a partir do `curriculo.js` (para as perguntas aparecerem nas consultas do app).
- **📊 VER COBERTURA DO BANCO** — lista quantas perguntas existem por classe.

## Como acrescentar perguntas

Editar o gerador (`/tmp/banco/*.py` no ambiente de desenvolvimento) e voltar a correr
`python3 build.py`; ou, mais simples, escrever no ADM (as perguntas ficam no Firestore e no
cache do telemóvel).

Formato de cada pergunta no banco:

```js
{ministerio:"MED", nivel:"Ensino Primário", curso:"Ensino Primário", classe:"1ª Classe",
 disciplina:"Matemática", pergunta:"7 + 5 = ?", opcoes:["12","11","13","10"],
 correta:0, dificuldade:"Fácil", explicacao:"7 mais 5 dá 12.", imagem:null}
```

## Ainda falta

- **Ensino Técnico Médio Profissional** (673 pares) — maior lacuna do currículo.
- **MESCTI**: Ciências da Saúde (213), Exatas e Engenharias (97), Sociais e Humanas (93).
- Aumentar os pares mais finos para 25 perguntas cada (Pré-Escolar tem 11 por disciplina,
  II Ciclo tem 6 por classe/disciplina).
