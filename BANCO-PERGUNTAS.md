# Banco de perguntas do app (`perguntas-app.js` + `perguntas-tecnicas.js`)

O app já **não depende do Firebase para ter perguntas**. O ficheiro `perguntas-app.js`
traz **7 670 perguntas** e `perguntas-tecnicas.js` adiciona **125 perguntas técnicas**;
o banco activo tem portanto **7 795 perguntas**, carregado em todas as páginas, mais um
**gerador** de perguntas (`gerador-perguntas.js`). A bibliografia está em
[`BIBLIOGRAFIA-PLURAL-INIDE.md`](BIBLIOGRAFIA-PLURAL-INIDE.md).

```html
<script src="perguntas-app.js?v=6"></script>
<script src="perguntas-tecnicas.js?v=2"></script>
```

## O que está coberto

| Ministério | Nível | Pares classe × disciplina | Pares que chegam a 25 | Perguntas |
|---|---|---|---|---|
| MED | Educação Pré-Escolar | 6 | **6 (100%)** | 86 |
| MED | Ensino Primário (1ª–6ª) | 54 | **54 (100%)** | 543 |
| MED | I Ciclo (7ª–9ª) | 42 | **42 (100%)** | 258 (+1 186 em `perguntas-iciclo.js`) |
| MED | II Ciclo (10ª–12ª, 3 cursos) | 99 | **99 (100%)** | 1 052 |
| MED | Ensino Técnico Médio Profissional (20 cursos, 10ª–13ª) | 1 001 | **1 001 (100%)** | 4 883 (+125 no lote técnico) |
| MESCTI | Ciências da Saúde | 279 | 236 (85%) | 254 |
| MESCTI | Ciências Exatas e Engenharias | 287 | 47 (16%) | 54 |
| MESCTI | Ciências Sociais e Humanas | 153 | 81 (53%) | 90 |
| MESCTI | Ciências Agrárias e Naturais | 221 | 101 (46%) | 128 |
| MESCTI | Ciências da Educação | 302 | 164 (54%) | 118 |

A coluna **“Pares que chegam a 25”** descreve a possibilidade de o quiz completar com revisão e
fallback; não significa que cada par tenha 25 perguntas próprias. A meta de todo o currículo é
preencher essas perguntas próprias, disciplina a disciplina.

**Todos os níveis até ao ensino técnico (1 202 pares) chegam às 25 no quiz com o fallback descrito.** No ensino
superior (MESCTI, 1 242 pares) o banco ainda é fino: as cadeiras do 3.º ano em diante não têm
perguntas nenhumas (85 pares vazios), sobretudo em engenharias.

Além disso entraram as **415 perguntas** que estavam em `perguntas.json` (PR #3), incluindo
Formação Média-Técnica (180) e Ciências Médicas/Fisiologia (108).

O técnico tem agora **20 cursos** (os 13 de saúde/tecnologia + Agropecuária, Construção Civil,
Hotelaria e Turismo, Formação de Professores, Electrónica e Telecomunicações, Geologia e Minas,
Secretariado e Administração). Muitas disciplinas técnicas têm 3–9 perguntas por disciplina e
classe; cinco células técnicas já têm 25 perguntas próprias. As gerais
(Matemática, Língua Portuguesa, Inglês, Física, Química, Filosofia,
Empreendedorismo, EMC…) reaproveitam o banco do II Ciclo.

### Lote técnico de 2026-12-27.23

`perguntas-tecnicas.js` adiciona **125 perguntas** ao **Técnico de Agropecuária**:
25 em cada uma das disciplinas de 10.ª classe — Agricultura Geral, Zootecnia Geral, Botânica Agrícola
e Solos e Fertilidade — e 25 em Produção Vegetal da 11.ª classe.
O lote foi validado contra o currículo efectivo, com quatro opções distintas, índice de resposta,
explicação, metadados e ausência de duplicados exactos face ao banco histórico. O carregamento é
idempotente e não altera Firebase, currículo, acesso nem as regras de revisão/fallback.

A [bibliografia Plural/INIDE](BIBLIOGRAFIA-PLURAL-INIDE.md) fica separada do banco. Os catálogos
e documentos de classes anteriores estão identificados como referências de base; o programa
os programas técnicos específicos das disciplinas dos blocos continuam por verificar nas fontes MED/INIDE/INADE.

### Perguntas factuais escritas à mão (reforço de 2026-12-27.13)

Foram escritas **95 perguntas novas** (repetidas por classe e nível) para as disciplinas com
mais turmas e menos banco: Empreendedorismo, Informática, Educação Física, Filosofia, Biologia,
Trabalho de Fim de Curso (metodologia científica), Educação Moral e Cívica, Ética e Deontologia,
Anatomia, Fisiologia, Histologia, Bioquímica e Saúde Pública — com **explicação em cada uma**.

No ensino superior estas mesmas perguntas cobrem as cadeiras equivalentes
(`Anatomia I`, `Fisiologia II`, `Bioquímica I`, `Metodologia de Investigação Científica`, …)
através de uma tabela de equivalências em `fact.py`.

## Níveis de dificuldade (2026-12-30.3)

Todo o app tem o mesmo seletor **6. Nível de dificuldade**: Todos os níveis, Fácil, Médio, Difícil, Muito Difícil. Exceção: o **Pré-Escolar** não tem níveis, por isso o campo fica escondido.
Vale para o quiz normal (Praticar), o **Modo Preparatório** e as perguntas geradas. O I Ciclo já tinha o seu próprio cartão com níveis.

- Sem nível escolhido, o quiz usa todas as perguntas, como antes.
- Pergunta sem campo `dificuldade` conta como **Médio**.
- O valor antigo `Super Difícil` (25 perguntas) conta como **Muito Difícil**.
- Se o nível não tiver perguntas nessa disciplina, o quiz não arranca e a app diz qual nível faltou.
- Se tiver menos de 25, o quiz joga com as que há e avisa o número.
- O gerador (`gerador-perguntas.js`) só cria Fácil, Médio e Difícil. Muito Difícil depende do banco.

**Lacuna de conteúdo:** nem todas as classes têm os quatro níveis. Por exemplo, o Pré-Escolar, a Formação Média-Técnica e algumas classes do Ensino Primário não têm Muito Difícil, e algumas combinações têm poucas perguntas por nível. Para chegar a 8 por nível em cada disciplina de cada classe faltam cerca de 31 000 perguntas.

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
5. Último recurso (curso novo, sem banco próprio): outras disciplinas da mesma classe e do
   mesmo nível, para o aluno nunca ficar sem perguntas.

As perguntas de revisão aparecem identificadas no topo do quiz:
`Pergunta 7 de 25 · revisão de Anatomia · 10ª Classe`.

O quiz **completa sempre até 25** dentro do mesmo curso — nunca mistura cursos diferentes
(foi o que dava Estágio de Enfermagem dentro de Mecânica).

## Relatório do ADM (painel do administrador)

O cartão **📊 Dashboard** mostra agora duas coisas diferentes, para não haver confusão:

| Linha | De onde vem |
|---|---|
| **Total no Firebase** | só as perguntas que foram enviadas para a nuvem (`perguntas`) |
| **📦 Banco do app (já no telemóvel)** | `perguntas-app.js` + `perguntas-tecnicas.js` — **7 795** perguntas + repartição por nível |
| **⚙️ Gerador** | 22 disciplinas com perguntas criadas na hora |

A lista **📚 Disciplinas com Perguntas** conta também o banco do app, por isso já não aparece
tudo a zero quando ainda não se enviou nada para o Firebase:

- ✅ tem perguntas no banco do app
- ☁️ só existe na nuvem
- ⚪ sem perguntas próprias (o quiz completa com outras disciplinas do curso)

O botão **📥 Enviar banco do app** passou a mostrar o número real (7 795) em vez do valor antigo.

## Imagens do Pré-Escolar (corrigido em 2026-12-27.17)

O banco tem perguntas com **emoji no campo `imagem`** (`🍎`, `🦵🦵`, `⭐⭐⭐⭐⭐`) e o quiz
desenha-os em grande. Se desapareciam depois de o aluno jogar uma vez, a causa era o **cache**:
as perguntas guardadas no telemóvel (sem imagem) tapavam as do banco, porque têm o mesmo texto.

Correcções:

1. **O banco é a referência** — ao montar o quiz, se a cópia guardada não tiver `imagem`,
   `explicacao` ou `dificuldade`, é completada com a versão do banco.
2. **Cache com selo de versão** (`brain_cache_ver`): quando o banco muda de tamanho, as perguntas
   que também existem no banco saem do cache e voltam frescas. As criadas no ADM ficam.
3. **ADM → Importar → 🧹 Limpar perguntas guardadas** — força o telemóvel a recarregar tudo.
4. Build do banco passou a ser **determinístico** (`PYTHONHASHSEED=0`): antes variava 1–2
   perguntas de máquina para máquina.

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

- **Ensino superior (MESCTI)**: 1 242 pares, só 629 chegam às 25 e **85 estão vazios**
  (3.º ano em diante das engenharias, sobretudo). É o maior buraco do banco.
- **Cursos técnicos novos**: o lote de Agropecuária preenche 25 perguntas próprias em cinco
  células — quatro disciplinas da 10.ª classe e Produção Vegetal da 11.ª classe. As demais cadeiras
  técnicas (incluindo Betão Armado, Cozinha e Topografia) continuam por preencher; o quiz ainda pode
  completar com disciplinas gerais do mesmo curso, mas isso não equivale a 25 perguntas próprias de
  cada disciplina.
- **Aprofundar**: o objectivo de **todo o currículo** continua por completar, começando pelos
  cursos técnicos. Cada par classe × disciplina deve ter 25 perguntas próprias e validadas.
- O ficheiro pesa ~2,7 MB (≈ 500 KB comprimido). Se pesar na net lenta, pode ser dividido
  por níveis.
