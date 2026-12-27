# Banco de perguntas do app (`perguntas-app.js`)

O app já **não depende do Firebase para ter perguntas**. O ficheiro `perguntas-app.js`
traz um banco embutido com **5 079 perguntas**, carregado em todas as páginas, mais um **gerador** de perguntas (`gerador-perguntas.js`).

```html
<script src="perguntas-app.js?v=1"></script>
```

## O que está coberto

| Ministério | Nível | Pares classe × disciplina | Com perguntas | Perguntas |
|---|---|---|---|---|
| MED | Educação Pré-Escolar | 6 | **6** | 71 |
| MED | Ensino Primário (1ª–6ª) | 54 | **54** | 453 |
| MED | I Ciclo (7ª–9ª) | 42 | — (noutro ficheiro) | 951 em `perguntas-iciclo.js` |
| MED | II Ciclo (10ª–12ª, 3 cursos) | 99 | **99** | 1 788 |
| MED | Ensino Técnico Médio Profissional (13 cursos, 10ª–13ª) | 673 | **673** | 2 609 |
| MESCTI | Ciências da Saúde | 213 | 0 | — (faltam) |
| MESCTI | Ciências Exatas e Engenharias | 97 | 0 | — (faltam) |
| MESCTI | Ciências Sociais e Humanas | 93 | 0 | — (faltam) |

Além disso entraram as **415 perguntas** que estavam em `perguntas.json` (PR #3), incluindo
Formação Média-Técnica (180) e Ciências Médicas/Fisiologia (108).

No técnico, cada curso tem as suas disciplinas profissionais (Enfermagem, Análises Clínicas,
Farmácia, Fisioterapia, Radiologia, Estomatologia, Optometria, Nutrição, Saúde Ambiental,
Informática, Electricidade, Mecânica, Contabilidade) com **3 perguntas por disciplina e classe**,
e as disciplinas gerais (Matemática, Língua Portuguesa, Inglês, Física, Química, Filosofia,
Empreendedorismo, EMC…) reaproveitam o banco do II Ciclo.

## Perguntas geradas na hora (`gerador-perguntas.js`)

Algumas disciplinas **não precisam de banco**: as perguntas são calculadas no telemóvel no
momento em que o aluno escolhe a disciplina e a classe. São sempre novas e sempre com a
resposta certa conferida pelo próprio cálculo.

| Família | Disciplinas | Exemplos |
|---|---|---|
| Matemática | Matemática, Matemática Aplicada | somas/multiplicações por classe, percentagens, áreas, equações, PA, sen 30°/45°/60°, logaritmos |
| Física | Física, Física Médica, Física das Radiações, Física Óptica | v = d/t, F = m·a, U = R·I, P = m·g |
| Química | Química, Química Geral/Clínica/Orgânica/Ambiental | n = m/M, C = n/V, massas moleculares, pH |
| Estatística | Estatística, Estatística Aplicada | média, mediana, amplitude com dados aleatórios |
| Contabilidade | Contabilidade Geral/Financeira/Analítica/Avançada | juros simples, capital próprio, IVA |
| Electricidade | Eletricidade Básica, Electrotecnia, Medidas/Instalações Elétricas | I = U/R, P = U·I, consumo em kWh |

O quiz mostra `Pergunta 3 de 25 · gerada agora` nas perguntas criadas desta forma.

As disciplinas **factuais** (Anatomia, História, Enfermagem, Direito…) não podem ser inventadas
por um programa: essas vêm do banco escrito.

## Como o quiz chega às 25 perguntas

1. Perguntas **da disciplina escolhida, na classe certa**.
2. Se forem poucas, perguntas **da mesma disciplina noutras classes** (revisão da matéria).
3. Se ainda faltarem, perguntas **de outras disciplinas da mesma classe e do mesmo curso**
   (ex.: num curso de Enfermagem, perguntas de Anatomia e Saúde Pública).
4. Por fim, do **mesmo curso** em qualquer classe.

As perguntas de revisão aparecem identificadas no topo do quiz:
`Pergunta 7 de 25 · revisão de Anatomia · 10ª Classe`.

O quiz só mistura o curso quando a disciplina tem **menos de 10 perguntas**; a partir daí
joga-se só a matéria da disciplina (é o caso de Matemática do Primário, que tem 25 próprias).

## Como o quiz usa o banco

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

- **MESCTI**: Ciências da Saúde (213 pares), Exatas e Engenharias (97), Sociais e Humanas (93).
- **Aprofundar**: as disciplinas técnicas têm 3 a 9 perguntas próprias (Enfermagem/Saúde já
  têm 9); o Pré-Escolar tem ~11 por disciplina e o II Ciclo 6 por classe/disciplina.
  O quiz completa com revisão do curso, mas o objectivo é ter 25 próprias.
- O ficheiro pesa ~1,7 MB (≈ 400 KB comprimido). Se pesar na net lenta, pode ser dividido
  por níveis.
