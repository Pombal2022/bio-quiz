/* ============================================================================
   perguntas-iciclo.js
   BLOCO DE PERGUNTAS — I CICLO DO ENSINO SECUNDÁRIO (7ª, 8ª e 9ª classes)

   Carregar DEPOIS do script principal do index.html:
       <script src="perguntas-iciclo.js?v=1"></script>

   O que este ficheiro faz:
   1. Guarda um banco de perguntas do I Ciclo em 4 NÍVEIS de dificuldade
      (Fácil, Médio, Difícil, Muito Difícil) para TODAS as disciplinas.
   2. Cria um cartão novo em "Praticar" (Classe > Disciplina > Nível) para
      jogar este bloco mesmo SEM internet e SEM Firebase.
   3. Dá ao ADM um botão para enviar o bloco para o Firestore (com IDs
      determinísticos: reenviar não duplica perguntas).

   Formato de autor (compacto, para ser fácil acrescentar perguntas):
     dados[classe][disciplina][nivel] = [
        ["Pergunta?", ["Opção A","Opção B","Opção C","Opção D"], 0, "Explicação"],
        ...
     ]
   O número (0-3) é o índice da resposta correcta.

   ALVO: 25 perguntas por nível, por disciplina e por classe.
   O painel "📊 Ver progresso do bloco" mostra quanto falta em cada célula.
   ========================================================================== */
(function () {
  "use strict";
  if (window.__blocoICicloOk) return;

  var BLOCO = {
    bloco: "I Ciclo do Ensino Secundário",
    ministerio: "MED",
    nivel: "I Ciclo do Ensino Secundário",
    curso: "I Ciclo - Ensino Geral",
    classes: ["7ª Classe", "8ª Classe", "9ª Classe"],
    niveis: ["Fácil", "Médio", "Difícil", "Muito Difícil"],
    alvoPorNivel: 25,
    disciplinas: [
      "Língua Portuguesa",
      "Matemática",
      "História",
      "Geografia",
      "Biologia",
      "Química",
      "Física",
      "Inglês",
      "Educação Física",
      "Educação Moral e Cívica",
      "Educação Musical",
      "Educação Visual e Plástica",
      "Educação Laboral",
      "Informática",
    ],
    /* ------------------------------------------------------------------
       BANCO DE PERGUNTAS
       dados[classe][disciplina][nivel] = [ [pergunta, [A,B,C,D], correcta, explicação], ... ]
       ------------------------------------------------------------------ */
    dados: {},
  };

  /* ==================== 7ª CLASSE — 1º trimestre de cada disciplina ==== */

  BLOCO.dados["7ª Classe"] = BLOCO.dados["7ª Classe"] || {};

  BLOCO.dados["7ª Classe"]["Matemática"] = {
    "Fácil": [
      ["Qual é o simétrico (oposto) do número -7?", ["7", "-7", "0", "14"], 0, "O simétrico de -7 é 7: está à mesma distância de zero, mas do lado oposto."],
      ["Qual é o valor de |-15| (módulo de menos quinze)?", ["15", "-15", "0", "225"], 0, "O módulo é sempre positivo ou nulo: |-15| = 15."],
      ["Quanto é (-8) + (+3)?", ["-5", "5", "-11", "11"], 0, "Sinais diferentes: subtrai-se e fica o sinal do maior módulo. 8 - 3 = 5, com sinal negativo."],
      ["Quanto é (-6) × (-4)?", ["24", "-24", "10", "-10"], 0, "Menos por menos dá mais: 6 × 4 = 24."],
      ["Quanto é 2³?", ["8", "6", "9", "12"], 0, "2³ = 2 × 2 × 2 = 8."],
      ["Quantos graus tem um ângulo recto?", ["90°", "180°", "45°", "360°"], 0, "Um ângulo recto mede 90°."],
      ["A soma dos ângulos internos de qualquer triângulo é:", ["180°", "90°", "360°", "270°"], 0, "Em qualquer triângulo a soma dos três ângulos internos é 180°."],
      ["Quanto é 25% de 200?", ["50", "25", "75", "100"], 0, "25% é um quarto: 200 ÷ 4 = 50."],
    ],
    "Médio": [
      ["Quanto é (-12) ÷ (-3)?", ["4", "-4", "9", "-9"], 0, "Menos a dividir por menos dá mais: 12 ÷ 3 = 4."],
      ["Quanto é -5 + 8 - 3?", ["0", "6", "-6", "10"], 0, "8 - 5 = 3 e 3 - 3 = 0."],
      ["Resolve a equação 3x - 4 = 11.", ["x = 5", "x = 3", "x = 7", "x = 15"], 0, "3x = 11 + 4 = 15, logo x = 15 ÷ 3 = 5."],
      ["Resolve 2(x + 1) = 10.", ["x = 4", "x = 5", "x = 9", "x = 6"], 0, "x + 1 = 5, logo x = 4."],
      ["Quanto é 15% de 60?", ["9", "6", "15", "4"], 0, "10% de 60 = 6 e 5% = 3; 6 + 3 = 9."],
      ["Qual é a média dos números 4, 6, 8 e 10?", ["7", "6", "8", "28"], 0, "Soma = 28; 28 ÷ 4 = 7."],
      ["Simplifica a fracção 12/18.", ["2/3", "3/4", "1/2", "6/9"], 0, "Divide ambos por 6: 12 ÷ 6 = 2 e 18 ÷ 6 = 3. (6/9 ainda se pode simplificar.)"],
      ["Qual é a área de um rectângulo com 8 cm de comprimento e 5 cm de largura?", ["40 cm²", "13 cm²", "26 cm²", "80 cm²"], 0, "Área do rectângulo = comprimento × largura = 8 × 5 = 40 cm²."],
      ["Dois ângulos dizem-se complementares quando a sua soma é:", ["90°", "180°", "360°", "45°"], 0, "Complementares somam 90°; suplementares somam 180°."],
    ],
    "Difícil": [
      ["Resolve 5(x - 2) = 3x + 4.", ["x = 7", "x = 3", "x = 2", "x = 9"], 0, "5x - 10 = 3x + 4 → 2x = 14 → x = 7."],
      ["Resolve x/2 + 3 = 7.", ["x = 8", "x = 2", "x = 5", "x = 14"], 0, "x/2 = 4, logo x = 8."],
      ["Um número somado com o seu triplo dá 48. Qual é esse número?", ["12", "16", "24", "36"], 0, "x + 3x = 48 → 4x = 48 → x = 12."],
      ["A soma de dois números naturais consecutivos é 45. Quais são?", ["22 e 23", "20 e 25", "21 e 24", "23 e 24"], 0, "x + (x+1) = 45 → 2x = 44 → x = 22; os números são 22 e 23."],
      ["Um produto custa 500 Kz e sofre um aumento de 20%. Qual é o novo preço?", ["600 Kz", "520 Kz", "550 Kz", "480 Kz"], 0, "20% de 500 = 100; 500 + 100 = 600 Kz."],
      ["Quatro operários levam 12 dias a fazer uma obra. Quantos dias levam 6 operários (mesmo ritmo)?", ["8 dias", "18 dias", "9 dias", "6 dias"], 0, "Proporcionalidade inversa: 4 × 12 = 6 × d → d = 48 ÷ 6 = 8 dias."],
      ["Quanto é (-2)³ + (-3)²?", ["1", "-17", "-1", "17"], 0, "(-2)³ = -8 e (-3)² = 9; -8 + 9 = 1."],
      ["Qual é o valor de √144?", ["12", "14", "24", "72"], 0, "12 × 12 = 144, logo √144 = 12."],
      ["Numa turma de 60 alunos, 45 foram aprovados. Qual é a percentagem de aprovados?", ["75%", "70%", "80%", "45%"], 0, "45/60 = 0,75 = 75%."],
    ],
    "Muito Difícil": [
      ["Resolve 2x/3 - 1/2 = x/6 + 1.", ["x = 3", "x = 6", "x = 1", "x = 9"], 0, "Multiplica tudo por 6: 4x - 3 = x + 6 → 3x = 9 → x = 3."],
      ["Resolve 3[2(x - 1) + 3] = 27.", ["x = 4", "x = 2", "x = 5", "x = 3"], 0, "2(x-1)+3 = 9 → 2x - 2 = 6 → 2x = 8 → x = 4."],
      ["Um depósito está com 20% da sua capacidade. Depois de se juntarem 30 litros fica com 70%. Qual é a capacidade total?", ["60 litros", "45 litros", "75 litros", "50 litros"], 0, "30 litros correspondem a 50% da capacidade; 100% = 60 litros."],
      ["Dois números diferem de 7 unidades e a sua soma é 31. Qual é o maior?", ["19", "24", "12", "17"], 0, "x + (x - 7) = 31 → 2x = 38 → x = 19 (o maior); o outro é 12."],
      ["A média de quatro números é 12. Três deles são 10, 14 e 11. Qual é o quarto?", ["13", "12", "15", "45"], 0, "Soma total = 4 × 12 = 48; 48 - (10 + 14 + 11) = 48 - 35 = 13."],
      ["Sabendo que y = 60/x, qual é o valor de y quando x = 5?", ["12", "300", "55", "65"], 0, "y = 60 ÷ 5 = 12 (proporcionalidade inversa)."],
      ["Num empréstimo de 5 000 Kz com juro simples de 10% ao ano, quanto se paga de juro em 2 anos?", ["1 000 Kz", "500 Kz", "100 Kz", "1 500 Kz"], 0, "Juro por ano = 10% de 5 000 = 500; em 2 anos = 1 000 Kz."],
      ["Um artigo de 1 000 Kz tem 10% de desconto e, sobre o novo preço, mais 20%. Quanto se paga?", ["720 Kz", "700 Kz", "750 Kz", "680 Kz"], 0, "Após 10%: 900 Kz; após 20%: 900 - 180 = 720 Kz. Os descontos não se somam (30% daria 700)."],
    ],
  };

  BLOCO.dados["7ª Classe"]["Língua Portuguesa"] = {
    "Fácil": [
      ["Que classe de palavras é a palavra «bonito»?", ["Adjectivo", "Nome", "Verbo", "Advérbio"], 0, "Adjectivo qualifica o nome (ex.: rapaz bonito)."],
      ["Qual destas palavras é um verbo?", ["correr", "cidade", "feliz", "rapidamente"], 0, "Correr é verbo: indica acção."],
      ["«Rapidamente» pertence à classe dos:", ["advérbios", "nomes", "adjectivos", "pronomes"], 0, "O advérbio modifica o verbo: correr rapidamente."],
      ["O plural de «animal» é:", ["animais", "animals", "animes", "animales"], 0, "As palavras terminadas em -l fazem o plural em -is: animal > animais."],
      ["Escreve-se correctamente:", ["Ele fez o trabalho.", "Ele fes o trabalho.", "Ele feis o trabalho.", "Ele fês o trabalho."], 0, "O verbo fazer no passado é fez, com z."],
      ["Qual é o sinónimo de «casa»?", ["moradia", "estrada", "cidade", "jardim"], 0, "Sinónimo é uma palavra com significado semelhante: casa e moradia."],
      ["Qual é o antónimo (contrário) de «alto»?", ["baixo", "grande", "elevado", "longo"], 0, "Antónimo de alto é baixo."],
      ["A frase «A Maria estuda» tem como sujeito:", ["A Maria", "estuda", "Maria estuda", "não tem sujeito"], 0, "O sujeito é quem pratica a acção: A Maria."],
    ],
    "Médio": [
      ["Na frase «O Pedro comeu um bolo», qual é o complemento directo?", ["um bolo", "O Pedro", "comeu", "nenhum"], 0, "O complemento directo completa o verbo sem preposição: um bolo."],
      ["Qual é a forma correcta: «Ele ___ ao mercado ontem.»", ["foi", "vai", "irá", "fôra"], 0, "Ontem pede o pretérito perfeito: foi."],
      ["Que tempo verbal está em «nós cantávamos»?", ["Pretérito imperfeito", "Presente", "Futuro", "Pretérito perfeito"], 0, "Cantávamos indica acção contínua no passado: pretérito imperfeito."],
      ["Qual destas palavras está bem escrita?", ["excepção", "exceção", "excessão", "exeção"], 0, "Em Portugal e Angola escreve-se exceção (sem p), depois do Acordo Ortográfico."],
      ["O narrador que participa na história como personagem é:", ["narrador-personagem", "narrador-observador", "narrador omnisciente", "narrador ausente"], 0, "Quando narra na 1ª pessoa e participa nas acções é narrador-personagem."],
      ["Qual é a função sintáctica de «em Luanda» em «Vivo em Luanda»?", ["Complemento circunstancial de lugar", "Sujeito", "Predicado", "Complemento directo"], 0, "Indica o lugar da acção: complemento circunstancial de lugar."],
      ["Na frase «Que calor!», o «que» exprime:", ["intensidade", "dúvida", "ordem", "desejo"], 0, "É uma frase exclamativa que exprime intensidade."],
      ["O plural de «cidadão» é:", ["cidadãos", "cidadães", "cidadões", "cidadans"], 0, "Cidadão faz o plural em cidadãos."],
      ["Qual é a função do adjectivo numa frase?", ["Caracterizar o nome", "Substituir o verbo", "Ligar orações", "Indicar acção"], 0, "O adjectivo caracteriza/qualifica o substantivo."],
    ],
    "Difícil": [
      ["Na frase «O livro que comprei é bom», a palavra «que» é:", ["pronome relativo", "conjunção coordenativa", "advérbio", "preposição"], 0, "Retoma o antecedente livro: pronome relativo."],
      ["Que figura de estilo está em «os seus olhos são duas estrelas»?", ["Metáfora", "Comparação", "Hipérbole", "Onomatopeia"], 0, "Identifica um elemento com outro sem usar como: metáfora."],
      ["Qual destas formas verbais está no pretérito mais-que-perfeito?", ["partira", "partiu", "partia", "partirá"], 0, "Partira é o pretérito mais-que-perfeito simples."],
      ["Na frase «Ainda que chova, vou sair», a oração «Ainda que chova» é:", ["subordinada concessiva", "subordinada causal", "coordenada", "subordinada final"], 0, "Expresa uma concessão: subordinada adverbial concessiva."],
      ["Qual é a palavra que se escreve com «ss»?", ["assembleia", "azas", "passaro", "esperto"], 0, "Assembleia escreve-se com ss; as outras grafias estão erradas."],
      ["Em «Ele disse-me a verdade», o «me» é:", ["complemento indirecto", "sujeito", "complemento directo", "predicativo"], 0, "O pronome me equivale a a mim: complemento indirecto."],
      ["Qual é o feminino de «actor»?", ["actriz", "actora", "actoresa", "actorina"], 0, "O feminino de actor é actriz."],
      ["Qual destas palavras é proparoxítona?", ["lâmpada", "caderno", "papel", "café"], 0, "Lâmpada tem a sílaba tónica na antepenúltima: proparoxítona (todas acentuadas)."],
      ["Na frase «Se estudares, passarás», a oração subordinada é:", ["condicional", "causal", "temporal", "consecutiva"], 0, "Exprime condição: subordinada adverbial condicional."],
    ],
    "Muito Difícil": [
      ["Em «O aluno cujas notas melhoraram foi premiado», «cujas» é:", ["pronome relativo possessivo", "conjunção", "adjectivo", "advérbio"], 0, "Cujas liga as orações e exprime posse: pronome relativo com valor possessivo."],
      ["Que figura de estilo predomina em «choravam as paredes da casa»?", ["Personificação", "Comparação", "Pleonasmo", "Anáfora"], 0, "Atribui-se acção humana a uma coisa: personificação (prosopopeia)."],
      ["Na frase «Foi ele quem resolveu o problema», a oração «quem resolveu o problema» é:", ["subordinada substantiva predicativa", "subordinada adjectiva", "subordinada adverbial", "oração coordenada"], 0, "Completa o predicativo do sujeito ele: subordinada substantiva predicativa."],
      ["Qual das frases tem sujeito nulo (subentendido)?", ["Chegámos tarde.", "O comboio chegou tarde.", "Ela chegou tarde.", "Chegou o comboio."], 0, "A terminação -mos indica nós, que fica subentendido: sujeito nulo."],
      ["Qual é a função sintáctica de «de saúde» em «Ele precisa de saúde»?", ["Complemento oblíquo", "Complemento directo", "Sujeito", "Predicativo"], 0, "Precisar exige a preposição de: complemento oblíquo (ou indirecto, conforme a gramática adoptada)."],
      ["Identifica a palavra correctamente acentuada:", ["húmil", "humilde", "rúbrica", "júri"], 0, "Humilde não tem acento; as outras (húmil, rúbrica) são grafias erradas."],
      ["Em «Ainda não tinha chegado quando o filme começou», o tempo composto «tinha chegado» exprime:", ["acção anterior a outra no passado", "acção futura", "acção presente", "hipótese"], 0, "Mais-que-perfeito composto: acção concluída antes de outra no passado."],
      ["A oração «que todos chegassem cedo» em «Ordenei que todos chegassem cedo» é:", ["subordinada substantiva completiva", "subordinada adjectiva relativa", "subordinada adverbial causal", "coordenada explicativa"], 0, "Completa o sentido do verbo ordenar: subordinada substantiva completiva."],
    ],
  };

  BLOCO.dados["7ª Classe"]["História"] = {
    "Fácil": [
      ["O que é a História?", ["A ciência que estuda o passado da humanidade", "O estudo do futuro", "O estudo das plantas", "A arte de escrever poemas"], 0, "A História estuda os factos do passado humano e as suas consequências."],
      ["Como se chama o período antes da invenção da escrita?", ["Pré-História", "Idade Média", "Idade Contemporânea", "Renascimento"], 0, "A Pré-História termina com o aparecimento da escrita."],
      ["Qual foi o primeiro metal usado pelo Homem?", ["Cobre", "Ferro", "Ouro", "Alumínio"], 0, "O cobre foi dos primeiros metais trabalhados, seguido do bronze e do ferro."],
      ["As pirâmides de Gizé ficam em:", ["Egipto", "Grécia", "Roma", "Mali"], 0, "As pirâmides são monumentos funerários do antigo Egipto."],
      ["Quem escreveu a Carta de Pero Vaz de Caminha?", ["Pero Vaz de Caminha", "Vasco da Gama", "Diogo Cão", "Paulo Dias de Novais"], 0, "A carta é do escrivão Pero Vaz de Caminha, sobre a chegada ao Brasil em 1500."],
      ["O rio que atravessa o antigo Egipto é o:", ["Nilo", "Congo", "Zambeze", "Kwanza"], 0, "A civilização egípcia desenvolveu-se ao longo do Nilo."],
      ["A fonte histórica que é um objecto antigo chama-se:", ["fonte material", "fonte oral", "fonte escrita", "fonte imaginária"], 0, "Objectos (utensílios, ruínas) são fontes materiais ou arqueológicas."],
    ],
    "Médio": [
      ["A escravatura transatlântica levou africanos sobretudo para:", ["América", "Ásia Central", "Austrália", "Europa do Norte"], 0, "Milhões de africanos foram levados à força para as Américas entre os séculos XVI e XIX."],
      ["O Reino do Kongo tinha como capital:", ["Mbanza Kongo", "Luanda", "Mbanza Ndongo", "Benguela"], 0, "Mbanza Kongo (hoje cidade de Mbanza Kongo, Angola) era a capital do reino."],
      ["A rainha Njinga Mbandi governou os reinos de:", ["Ndongo e Matamba", "Kongo e Loango", "Bailundo e Bié", "Benguela e Huambo"], 0, "Njinga Mbandi (séc. XVII) governou Ndongo e depois Matamba, resistindo aos portugueses."],
      ["A Escrita cuneiforme foi criada na:", ["Mesopotâmia", "Grécia", "Roma", "Núbia"], 0, "Os sumérios, na Mesopotâmia, criaram a escrita cuneiforme."],
      ["Qual destes impérios africanos ficou famoso pelo comércio de ouro e sal?", ["Império do Mali", "Império Romano", "Império Bizantino", "Império Inca"], 0, "O Mali controlava rotas transaarianas de ouro e sal; Mansa Musa foi seu imperador."],
      ["O regime político da antiga Grécia em que o povo votava chamava-se:", ["democracia", "monarquia absoluta", "teocracia", "feudalismo"], 0, "Em Atenas nasceu a democracia directa."],
      ["A chegada de Diogo Cão à foz do rio Zaire ocorreu em:", ["1482", "1498", "1575", "1648"], 0, "Diogo Cão chegou à foz do Zaire em 1482, iniciando os contactos com o Kongo."],
    ],
    "Difícil": [
      ["A Conferência de Berlim (1884-1885) serviu para:", ["partilhar África entre potências europeias", "acabar com a escravatura", "criar a ONU", "libertar Angola"], 0, "Na Conferência de Berlim as potências europeias dividiram o continente africano."],
      ["A batalha de Ambuíla (1665) resultou na:", ["derrota e morte do rei do Kongo", "vitória do Kongo sobre Portugal", "fundação de Luanda", "independência de Angola"], 0, "Em Ambuíla os portugueses derrotaram o Kongo e o rei António I morreu."],
      ["O reino de Ndongo era governado pelo título de:", ["Ngola", "Manicongo", "Soba", "Mwenemutapa"], 0, "Do título Ngola deriva o nome Angola."],
      ["A Revolução Neolítica caracterizou-se pela:", ["descoberta da agricultura e domesticação de animais", "invenção da imprensa", "descoberta do fogo", "invenção da escrita"], 0, "No Neolítico o Homem passou a produzir alimentos e a sedentarizar-se."],
      ["A expansão marítima portuguesa foi impulsionada sobretudo pela:", ["procura de novas rotas para o comércio de especiarias", "vontade de emigrar", "falta de terras", "guerra com o Egipto"], 0, "Portugal procurava chegar às Índias por mar, evitando intermediários."],
      ["Qual foi a primeira capital de Angola fundada por Paulo Dias de Novais?", ["Luanda", "Mbanza Kongo", "Benguela", "Lubango"], 0, "Paulo Dias de Novais fundou Luanda em 1576."],
      ["O tráfico de escravos a partir de Angola teve grande impacto porque:", ["despovoou e desorganizou as comunidades locais", "aumentou a população", "acabou com as guerras", "trouxe a escrita para o interior"], 0, "A captura de pessoas e as guerras associadas enfraqueceram e despovoaram regiões."],
    ],
    "Muito Difícil": [
      ["A Carta de Lei de 1836 e o decreto de 1854 em Angola estão relacionados com:", ["tentativas de abolição do tráfico e da escravatura", "a fundação de Luanda", "a Conferência de Berlim", "a independência"], 0, "Foram passos legislativos do século XIX contra o tráfico e a escravatura, com aplicação difícil."],
      ["A resistência de Njinga Mbandi incluiu sobretudo:", ["guerra e diplomacia alternadas com os portugueses", "aliança permanente com Portugal", "abandono do poder", "migração para o Brasil"], 0, "Njinga combinou negociação (tratado de 1622) com guerra prolongada."],
      ["O sistema de «prazos» na Zambézia consistia em:", ["concessão de terras a colonos com obrigações sobre a população", "impostos sobre o gado", "escolas missionárias", "tribunais tradicionais"], 0, "Os prazos foram grandes concessões de terra exploradas por colonos e companhias."],
      ["A Conferência de Berlim reconheceu a Angola portuguesa com base no princípio de:", ["ocupação efectiva", "descobrimento", "herança dinástica", "compra de terras"], 0, "Passou a exigir-se ocupação efectiva do território, o que levou às campanhas de «pacificação»."],
      ["O império do Monomotapa situava-se na região do actual:", ["Zimbabué e centro de Moçambique", "Angola sul", "Cabo Verde", "Egipto"], 0, "O Monomotapa dominava o vale do Zambeze, ligado ao comércio de ouro."],
      ["As fontes orais são importantes para a História de Angola porque:", ["muitos povos não deixaram registos escritos antigos", "substituem todos os documentos", "são mais exactas que a arqueologia", "só existem no litoral"], 0, "A tradição oral (griots, sobas) preserva a memória de povos sem escrita."],
    ],
  };

  BLOCO.dados["7ª Classe"]["Geografia"] = {
    "Fácil": [
      ["Qual é o objecto de estudo da Geografia?", ["A superfície da Terra e a relação do Homem com ela", "Apenas os rios", "Apenas as cidades", "Os astros"], 0, "A Geografia estuda o espaço geográfico e a acção humana sobre ele."],
      ["Quantos são os pontos cardeais?", ["4", "8", "2", "6"], 0, "Norte, Sul, Este e Oeste são os 4 pontos cardeais."],
      ["O ponto cardeal onde o Sol nasce é o:", ["Este (Nascente)", "Oeste (Poente)", "Norte", "Sul"], 0, "O Sol nasce a Este e põe-se a Oeste."],
      ["Um mapa que representa toda a Terra chama-se:", ["planisfério", "planta", "croqui", "carta topográfica"], 0, "O planisfério (mapa-múndi) representa toda a superfície terrestre."],
      ["Qual é o rio mais extenso de Angola?", ["Rio Kwanza", "Rio Congo", "Rio Cunene", "Rio Cubango"], 0, "O Kwanza é o rio mais extenso que nasce e desagua em Angola."],
      ["A capital de Angola é:", ["Luanda", "Benguela", "Huambo", "Lubango"], 0, "Luanda é a capital e maior cidade de Angola."],
      ["O continente onde Angola se localiza é:", ["África", "Ásia", "América", "Europa"], 0, "Angola fica na África Austral, na costa ocidental."],
    ],
    "Médio": [
      ["Numa escala 1:100 000, 1 cm no mapa representa:", ["1 km no terreno", "100 m", "10 km", "100 km"], 0, "100 000 cm = 1 000 m = 1 km."],
      ["A linha imaginária que divide a Terra em hemisférios Norte e Sul é:", ["o Equador", "o Meridiano de Greenwich", "o Trópico de Câncer", "a linha do horizonte"], 0, "O Equador (latitude 0°) divide a Terra em dois hemisférios."],
      ["O clima de Angola é predominantemente:", ["tropical", "polar", "mediterrânico", "desértico frio"], 0, "Angola tem clima tropical, com estação chuvosa e estação seca (cacimbo)."],
      ["O ponto mais alto de Angola é:", ["Morro de Moco", "Monte Faria", "Serra da Leba", "Monte Bumba"], 0, "O Morro de Moco (Huambo) atinge cerca de 2 620 m."],
      ["As curvas de nível num mapa servem para representar:", ["o relevo", "a população", "a temperatura", "as estradas"], 0, "Cada curva une pontos com a mesma altitude, mostrando o relevo."],
      ["A latitude mede-se a partir do:", ["Equador", "Meridiano de Greenwich", "Trópico de Capricórnio", "pólo"], 0, "A latitude é a distância angular de um ponto ao Equador."],
      ["A corrente marítima fria que passa na costa de Angola é a de:", ["Benguela", "Brasil", "Guiné", "Moçambique"], 0, "A corrente de Benguela torna a costa mais seca e fresca."],
    ],
    "Difícil": [
      ["A inversão do sentido dos rios (ex.: Kwanza a jusante) em Angola explica-se pela:", ["queda do relevo do interior para o litoral", "influência das marés", "acção do vento", "desmatamento"], 0, "O relevo desce da meseta central para a planície costeira, condicionando a drenagem."],
      ["Angola tem como países vizinhos a Norte:", ["República Democrática do Congo e Congo", "Namíbia", "Zâmbia e Zimbabué", "África do Sul"], 0, "A Norte: RDC e Congo; a Leste: Zâmbia; a Sul: Namíbia."],
      ["A bacia hidrográfica do rio Zambeze em Angola interessa sobretudo o:", ["leste do país", "litoral norte", "sul desértico", "planalto do Bié apenas"], 0, "O Zambeze nasce no leste angolano (Moxico) e corre para Moçambique."],
      ["A propósito da população, o êxodo rural caracteriza-se por:", ["saída de pessoas do campo para a cidade", "migração da cidade para o campo", "emigração para o estrangeiro", "crescimento das aldeias"], 0, "O êxodo rural é a deslocação do campo para a cidade."],
      ["Duas cidades com longitude 15°E e 30°E têm uma diferença de tempo de:", ["1 hora", "2 horas", "30 minutos", "3 horas"], 0, "Cada 15° de longitude corresponde a 1 hora: 15° de diferença = 1 hora."],
      ["As chuvas em Angola concentram-se sobretudo entre:", ["Outubro e Abril", "Junho e Agosto", "Maio e Setembro", "Janeiro e Dezembro igualmente"], 0, "A estação chuvosa vai de Outubro a Abril; o cacimbo (seco) de Maio a Setembro."],
      ["O clima semiárido do sul de Angola (Namibe) é influenciado pela:", ["corrente fria de Benguela e relevo", "monção asiática", "corrente do Golfo", "altitude nula"], 0, "A corrente fria de Benguela reduz a evaporação e a chuva, criando aridez costeira."],
    ],
    "Muito Difícil": [
      ["O planalto central angolano (meseta) tem altitudes médias de:", ["1 000 a 1 800 m", "0 a 200 m", "2 500 a 3 000 m", "300 a 500 m"], 0, "A meseta angolana situa-se sobretudo entre 1 000 e 1 800 m."],
      ["A subida do nível do mar e a erosão costeira em Luanda estão ligadas a:", ["erosão marinha e ocupação desordenada da orla", "sismos frequentes", "vulcanismo activo", "glaciares"], 0, "A erosão costeira agrava-se com a construção em zonas de praia e com a subida do nível do mar."],
      ["A diferença entre clima e tempo atmosférico é que o clima:", ["é o conjunto de estados do tempo observado durante muitos anos", "é a previsão de amanhã", "é a temperatura de hoje", "não tem relação com a latitude"], 0, "Clima = média de longos períodos; tempo = estado momentâneo da atmosfera."],
      ["O rio Cunene é importante porque:", ["serve de fronteira com a Namíbia e permite a barragem de Ruacana", "nasce na Namíbia", "desagua no Atlântico em Benguela", "atravessa a Zâmbia"], 0, "O Cunene corre para Sul e serve de fronteira natural com a Namíbia."],
      ["Angola tem uma fachada atlântica de aproximadamente:", ["1 600 km", "300 km", "4 500 km", "700 km"], 0, "A costa angolana estende-se por cerca de 1 650 km, da foz do Cunene à foz do Zaire."],
      ["O tipo de vegetação do nordeste de Angola (Uíge, Malanje) é predominantemente:", ["floresta tropical húmida e savana húmida", "deserto", "estepe de altitude", "tundra"], 0, "Chuvas elevadas e calor permitem floresta tropical e savana húmida."],
    ],
  };

  BLOCO.dados["7ª Classe"]["Biologia"] = {
    "Fácil": [
      ["Qual é a unidade estrutural e funcional dos seres vivos?", ["A célula", "O átomo", "O órgão", "O tecido"], 0, "Todos os seres vivos são formados por células."],
      ["Qual destes é um ser vivo?", ["A mangueira", "A pedra", "A água", "O ar"], 0, "A mangueira é um ser vivo: nasce, cresce, reproduz-se e morre."],
      ["Como se chama o processo pelo qual as plantas produzem o seu alimento?", ["Fotossíntese", "Respiração", "Digestão", "Transpiração"], 0, "Na fotossíntese a planta usa água, sais minerais, CO2 e luz solar."],
      ["O gás libertado pelas plantas na fotossíntese é o:", ["Oxigénio", "Dióxido de carbono", "Azoto", "Hidrogénio"], 0, "A planta liberta oxigénio (O2) para a atmosfera."],
      ["O ser humano pertence ao reino:", ["Animal", "Vegetal", "Fungi", "Monera"], 0, "O Homem é um animal vertebrado, mamífero."],
      ["Quantas patas tem um insecto?", ["6", "8", "4", "10"], 0, "Os insectos têm 6 patas e o corpo dividido em cabeça, tórax e abdómen."],
      ["O instrumento usado para observar células é o:", ["microscópio", "telescópio", "barómetro", "termómetro"], 0, "O microscópio permite ampliar estruturas muito pequenas."],
    ],
    "Médio": [
      ["A membrana celular tem como função principal:", ["controlar a entrada e saída de substâncias", "produzir energia", "guardar o material genético", "fazer a fotossíntese"], 0, "A membrana é selectivamente permeável e regula trocas com o meio."],
      ["Qual organelo é responsável pela produção de energia na célula?", ["Mitocôndria", "Ribossoma", "Vacúolo", "Núcleo"], 0, "A mitocôndria realiza a respiração celular e produz energia (ATP)."],
      ["Os seres vivos que se alimentam de outros animais chamam-se:", ["carnívoros", "herbívoros", "produtores", "decompositores"], 0, "Carnívoros são consumidores que se alimentam de outros animais."],
      ["Numa cadeia alimentar, as plantas verdes são:", ["produtores", "consumidores primários", "consumidores secundários", "decompositores"], 0, "Produzem o próprio alimento: são produtores."],
      ["A fotossíntese ocorre sobretudo:", ["nas folhas", "nas raízes", "nas flores", "no caule subterrâneo"], 0, "As folhas têm clorofila e são o principal órgão fotossintético."],
      ["Os fungos obtêm alimento por:", ["absorção de matéria orgânica", "fotossíntese", "predação de insectos", "filtragem da água"], 0, "Os fungos são heterotróficos e absorvem nutrientes do meio."],
      ["A classificação dos seres vivos em grupos proposta por Lineu baseia-se em:", ["características semelhantes e parentesco", "cor apenas", "tamanho apenas", "local onde vivem"], 0, "Lineu criou a nomenclatura binominal e agrupou por semelhanças."],
    ],
    "Difícil": [
      ["A diferença entre célula procariota e eucariota é que a procariota:", ["não tem núcleo organizado", "tem vários núcleos", "não tem membrana", "só existe em plantas"], 0, "Na procariota o material genético não está envolvido por membrana nuclear."],
      ["Na equação da fotossíntese, além de glicose, forma-se:", ["oxigénio", "azoto", "metano", "amónia"], 0, "6CO2 + 6H2O + luz → C6H12O6 + 6O2."],
      ["O cloroplasto contém:", ["clorofila", "hemoglobina", "queratina", "insulina"], 0, "A clorofila capta a energia luminosa."],
      ["Um ecossistema é constituído por:", ["biocenose e biótopo", "apenas animais", "apenas plantas", "solo e água sem seres vivos"], 0, "Biocenose (seres vivos) + biótopo (meio físico) = ecossistema."],
      ["Os decompositores são importantes porque:", ["devolvem nutrientes ao solo", "produzem oxigénio", "comem os produtores", "impedem a fotossíntese"], 0, "Bactérias e fungos decompõem matéria orgânica e reciclam nutrientes."],
      ["A osmose é o movimento de água através de uma membrana:", ["do meio menos concentrado para o mais concentrado", "do mais concentrado para o menos", "sem membrana", "só em células mortas"], 0, "A água atravessa a membrana semipermeável para igualar concentrações."],
      ["Os vírus são considerados na fronteira dos seres vivos porque:", ["só se reproduzem dentro de células hospedeiras", "fazem fotossíntese", "têm vários núcleos", "são maiores que as bactérias"], 0, "Fora de uma célula hospedeira, o vírus não tem metabolismo próprio."],
    ],
    "Muito Difícil": [
      ["A respiração celular aeróbia produz, por molécula de glicose, cerca de:", ["36 a 38 ATP", "2 ATP", "100 ATP", "0 ATP"], 0, "A respiração aeróbia rende cerca de 36-38 ATP, contra 2 da fermentação."],
      ["A fermentação alcoólica, usada na produção de kinguila e pão, é realizada por:", ["leveduras", "bactérias lácticas", "musgos", "protozoários"], 0, "As leveduras (fungos) convertem açúcares em etanol e CO2."],
      ["A plasmolização de uma célula vegetal ocorre quando:", ["perde água em meio hipertónico", "ganha água em meio hipotónico", "está em meio isotónico", "morre por calor"], 0, "Em meio hipertónico a célula perde água e a membrana afasta-se da parede."],
      ["O Reino Monera inclui:", ["bactérias e cianobactérias", "algas e fungos", "protozoários", "vírus"], 0, "Monera agrupa seres procariotas: bactérias e cianobactérias."],
      ["Num ecossistema, a energia flui:", ["num só sentido e diminui em cada nível trófico", "em ciclo fechado", "do consumidor para o produtor", "sem perdas"], 0, "A energia perde-se como calor em cada transferência (regra dos 10%)."],
      ["A nomenclatura binominal de Lineu usa:", ["género e espécie", "família e ordem", "reino e filo", "classe e ordem"], 0, "Ex.: Homo sapiens — género Homo, espécie sapiens."],
    ],
  };

  BLOCO.dados["7ª Classe"]["Química"] = {
    "Fácil": [
      ["Qual é o objecto de estudo da Química?", ["A composição, estrutura e transformações da matéria", "Os astros", "Os seres vivos apenas", "Os números"], 0, "A Química estuda a matéria e as suas transformações."],
      ["Quais são os três estados físicos da matéria?", ["Sólido, líquido e gasoso", "Frio, morno e quente", "Duro, mole e pastoso", "Leve, médio e pesado"], 0, "A matéria apresenta-se nos estados sólido, líquido e gasoso."],
      ["A água ferve a 100 °C à pressão:", ["normal (1 atm)", "zero", "de 10 atm", "de vácuo absoluto"], 0, "À pressão normal a água ferve a 100 °C."],
      ["O símbolo químico do oxigénio é:", ["O", "Ox", "O2", "Oh"], 0, "Símbolo do elemento oxigénio: O. A molécula é O2."],
      ["A fórmula química da água é:", ["H2O", "HO2", "H2O2", "OH"], 0, "Dois átomos de hidrogénio e um de oxigénio: H2O."],
      ["Uma mudança de estado é uma transformação:", ["física", "química", "nuclear", "biológica"], 0, "Mudar de estado não altera a natureza da substância: é física."],
    ],
    "Médio": [
      ["Ao passar de líquido a gasoso, a água sofre:", ["vaporização", "fusão", "solidificação", "condensação"], 0, "Líquido → gás é vaporização (evaporação ou ebulição)."],
      ["Uma mistura homogénea chama-se:", ["solução", "suspensão", "colóide", "composto"], 0, "Numa solução os componentes não se distinguem a olho nu."],
      ["Para separar areia e água usa-se:", ["filtração", "destilação", "catação", "imantação"], 0, "A areia fica retida no filtro: filtração."],
      ["Para separar água e álcool (líquidos miscíveis) usa-se:", ["destilação fraccionada", "filtração", "peneiração", "decantação"], 0, "A destilação separa líquidos com pontos de ebulição diferentes."],
      ["Uma transformação química caracteriza-se por:", ["formar substâncias novas", "mudar apenas a forma", "mudar apenas o estado", "não alterar nada"], 0, "Nas reacções químicas formam-se novas substâncias."],
      ["O número atómico indica o número de:", ["protões do átomo", "neutrões", "electrões de valência", "camadas"], 0, "Z = número de protões (igual ao de electrões num átomo neutro)."],
    ],
    "Difícil": [
      ["Qual dos processos NÃO é uma transformação química?", ["Gelo a derreter", "Combustão do carvão", "Ferrugem do ferro", "Fermentação do milho"], 0, "O gelo a derreter é apenas uma mudança de estado: fenómeno físico."],
      ["A filtração a vácuo é preferível quando se quer:", ["filtrar mais depressa", "aquecer a mistura", "separar gases", "obter cristais"], 0, "O vácuo acelera a passagem do filtrado."],
      ["Na tabela periódica, os elementos do mesmo grupo têm:", ["o mesmo número de electrões de valência", "a mesma massa", "o mesmo número de neutrões", "o mesmo estado físico"], 0, "Os grupos reúnem elementos com igual configuração electrónica externa."],
      ["Separar sal da água do mar por evaporação é possível porque:", ["o sal não se volatiliza com a água", "o sal desaparece", "a água solidifica primeiro", "o sal é mais leve"], 0, "A água evapora e o sal fica no recipiente."],
      ["Quantos átomos de hidrogénio há em 2 moléculas de H2SO4?", ["4", "2", "8", "1"], 0, "Cada H2SO4 tem 2 H; em 2 moléculas são 4."],
    ],
    "Muito Difícil": [
      ["Um átomo com 11 protões, 12 neutrões e 11 electrões tem número de massa:", ["23", "11", "12", "34"], 0, "A = protões + neutrões = 11 + 12 = 23."],
      ["A cromatografia em papel serve para:", ["separar componentes de uma mistura por diferenças de solubilidade", "medir a temperatura", "filtrar sólidos", "produzir electricidade"], 0, "Cada componente sobe a velocidades diferentes, separando-se."],
      ["A massa molecular relativa do CO2 (C=12, O=16) é:", ["44", "28", "32", "12"], 0, "12 + (2 × 16) = 44."],
      ["Ao aquecer cristais de sulfato de cobre hidratado, a mudança de cor azul para branco indica:", ["perda de água de cristalização", "formação de oxigénio", "combustão", "sublimação"], 0, "A água de cristalização evapora e o sal fica anidro (branco)."],
      ["O isótopo do hidrogénio com 1 protão e 1 neutrão chama-se:", ["deutério", "trítio", "protão", "hélio"], 0, "Deutério (²H) tem 1 protão e 1 neutrão; o trítio tem 2 neutrões."],
    ],
  };

  BLOCO.dados["7ª Classe"]["Física"] = {
    "Fácil": [
      ["Qual é a unidade de comprimento no Sistema Internacional?", ["Metro (m)", "Quilograma (kg)", "Segundo (s)", "Newton (N)"], 0, "O metro é a unidade base de comprimento no SI."],
      ["Qual instrumento mede a temperatura?", ["Termómetro", "Barómetro", "Amperímetro", "Dinamómetro"], 0, "O termómetro mede a temperatura."],
      ["A unidade de massa no SI é o:", ["quilograma (kg)", "metro (m)", "litro (L)", "joule (J)"], 0, "O quilograma é a unidade base de massa."],
      ["A força mede-se em:", ["newton (N)", "joule (J)", "watt (W)", "pascal (Pa)"], 0, "A unidade de força é o newton."],
      ["A velocidade calcula-se com a fórmula:", ["v = d/t", "v = d × t", "v = t/d", "v = d + t"], 0, "Velocidade = distância percorrida a dividir pelo tempo gasto."],
      ["A água ferve a:", ["100 °C", "0 °C", "50 °C", "212 °C"], 0, "À pressão normal a água ferve a 100 °C."],
    ],
    "Médio": [
      ["Um carro percorre 120 km em 2 h. Qual é a sua velocidade média?", ["60 km/h", "120 km/h", "240 km/h", "40 km/h"], 0, "v = 120 ÷ 2 = 60 km/h."],
      ["A densidade de um corpo com massa 300 g e volume 100 cm³ é:", ["3 g/cm³", "0,33 g/cm³", "30 g/cm³", "300 g/cm³"], 0, "d = m/V = 300/100 = 3 g/cm³."],
      ["1 km corresponde a:", ["1 000 m", "100 m", "10 000 m", "10 m"], 0, "1 km = 1 000 m."],
      ["A força que atrai os corpos para o centro da Terra chama-se:", ["força gravítica (peso)", "força de atrito", "força magnética", "força elástica"], 0, "O peso é a força gravítica exercida pela Terra."],
      ["O atrito entre duas superfícies provoca:", ["aquecimento e perda de energia", "aumento da velocidade", "ausência de calor", "eliminação da massa"], 0, "O atrito dissipa energia em calor."],
      ["Converter 72 km/h em m/s:", ["20 m/s", "7,2 m/s", "200 m/s", "36 m/s"], 0, "Divide-se por 3,6: 72 ÷ 3,6 = 20 m/s."],
    ],
    "Difícil": [
      ["Um atleta corre 400 m em 50 s. A sua velocidade média é:", ["8 m/s", "4 m/s", "20 m/s", "0,8 m/s"], 0, "v = 400 ÷ 50 = 8 m/s."],
      ["Se a massa de um corpo é 5 kg e g = 10 m/s², o seu peso é:", ["50 N", "5 N", "2 N", "500 N"], 0, "P = m × g = 5 × 10 = 50 N."],
      ["Um corpo flutua na água quando a sua densidade é:", ["menor que a da água", "maior que a da água", "igual ao peso", "nula"], 0, "Corpos menos densos que a água flutuam."],
      ["A energia cinética de um corpo depende de:", ["massa e velocidade", "só da massa", "só da altura", "só do volume"], 0, "Ec = ½ m v²."],
      ["Duas horas e meia correspondem a:", ["9 000 s", "150 s", "2 500 s", "3 600 s"], 0, "2,5 h × 3 600 s = 9 000 s."],
      ["Ao subir uma montanha, a pressão atmosférica:", ["diminui", "aumenta", "mantém-se", "desaparece"], 0, "Há menos ar acima, logo menor pressão com a altitude."],
    ],
    "Muito Difícil": [
      ["Um corpo parte do repouso e atinge 20 m/s em 4 s. A sua aceleração média é:", ["5 m/s²", "4 m/s²", "80 m/s²", "0,2 m/s²"], 0, "a = Δv/Δt = 20 ÷ 4 = 5 m/s²."],
      ["A energia potencial gravítica de um corpo de 2 kg a 5 m de altura (g = 10 m/s²) é:", ["100 J", "10 J", "50 J", "25 J"], 0, "Ep = mgh = 2 × 10 × 5 = 100 J."],
      ["Um cubo de 2 cm de aresta tem volume:", ["8 cm³", "4 cm³", "6 cm³", "2 cm³"], 0, "V = a³ = 2³ = 8 cm³."],
      ["Uma força de 20 N actua sobre uma superfície de 0,5 m². A pressão é:", ["40 Pa", "10 Pa", "0,025 Pa", "20 Pa"], 0, "p = F/A = 20 ÷ 0,5 = 40 Pa."],
      ["Se a resultante das forças sobre um corpo é nula, então o corpo:", ["mantém o seu estado de repouso ou movimento rectilíneo uniforme", "acelera sempre", "para sempre", "muda de massa"], 0, "Primeira lei de Newton (inércia)."],
    ],
  };

  BLOCO.dados["7ª Classe"]["Inglês"] = {
    "Fácil": [
      ["What is the plural of «book»?", ["books", "bookes", "bookies", "book"], 0, "Regular plural: add -s → books."],
      ["Complete: «She ___ a student.»", ["is", "are", "am", "be"], 0, "Com «she» usa-se is (verbo to be)."],
      ["What is the number 12 in English?", ["twelve", "twenteen", "twelv", "tentwo"], 0, "12 = twelve."],
      ["Which word means «casa»?", ["house", "horse", "hour", "hat"], 0, "House = casa; horse = cavalo."],
      ["Complete: «___ are my friends.»", ["They", "He", "She", "It"], 0, "They (eles) leva o verbo are."],
      ["Which is a day of the week?", ["Monday", "January", "Summer", "One"], 0, "Monday = segunda-feira; January é mês."],
    ],
    "Médio": [
      ["Complete: «He ___ to school every day.»", ["goes", "go", "going", "went"], 0, "Present simple, 3ª pessoa do singular: goes."],
      ["Choose the correct sentence.", ["I don't like fish.", "I not like fish.", "I doesn't like fish.", "I no like fish."], 0, "Negativa no present simple: don't + verbo base."],
      ["What is the time «3:30»?", ["half past three", "half to three", "three past half", "quarter to three"], 0, "Half past three = três e meia."],
      ["Complete: «There ___ two chairs in the room.»", ["are", "is", "am", "be"], 0, "Plural (two chairs) → there are."],
      ["Which preposition: «The book is ___ the table.»", ["on", "at", "of", "to"], 0, "On the table = em cima da mesa."],
      ["What is the comparative of «big»?", ["bigger", "more big", "biggest", "big more"], 0, "Adjectivos curtos formam comparativo com -er."],
    ],
    "Difícil": [
      ["Complete: «She ___ her homework yesterday.»", ["did", "does", "do", "done"], 0, "Past simple de do: did."],
      ["Choose the correct question.", ["Where do you live?", "Where you live?", "Where does you live?", "Where live you?"], 0, "Pergunta no present simple: Where + do + sujeito + verbo."],
      ["Complete: «If it rains, I ___ at home.»", ["will stay", "stayed", "would stayed", "stays"], 0, "First conditional: if + present, will + verbo."],
      ["Which sentence is in the present continuous?", ["He is reading a book.", "He reads a book.", "He read a book.", "He has read a book."], 0, "Present continuous: to be + verbo-ing."],
      ["What is the opposite of «expensive»?", ["cheap", "rich", "costly", "valuable"], 0, "Cheap = barato; expensive = caro."],
      ["Complete: «I have lived here ___ 2015.»", ["since", "for", "from", "ago"], 0, "Since marca o momento inicial; for marca a duração."],
    ],
    "Muito Difícil": [
      ["Complete: «By the time we arrived, the film ___ .»", ["had started", "has started", "starts", "was starting"], 0, "Past perfect para acção anterior a outra no passado."],
      ["Choose the passive form of «They built the school in 1990».", ["The school was built in 1990.", "The school is built in 1990.", "The school built in 1990.", "The school has built in 1990."], 0, "Passiva no past simple: was/were + past participle."],
      ["Complete: «She asked me ___ I was tired.»", ["whether", "that", "what", "which"], 0, "Reported speech de pergunta sim/não usa whether/if."],
      ["Which is correct?", ["He suggested going to the beach.", "He suggested to go to the beach.", "He suggested go to the beach.", "He suggested we going to the beach."], 0, "Suggest + -ing (gerúndio)."],
      ["Complete: «The more you study, ___ you will learn.»", ["the more", "the most", "more", "most"], 0, "Estrutura «the more … the more» para proporção."],
    ],
  };

  BLOCO.dados["7ª Classe"]["Educação Física"] = {
    "Fácil": [
      ["Quantos jogadores tem uma equipa de futebol em campo?", ["11", "10", "12", "9"], 0, "Cada equipa joga com 11 jogadores, incluindo o guarda-redes."],
      ["O aquecimento antes do exercício serve para:", ["preparar o corpo e evitar lesões", "gastar energia", "aumentar o peso", "cansar o atleta"], 0, "O aquecimento aumenta a temperatura muscular e prepara o organismo."],
      ["Que modalidade usa uma bola e um cesto elevado?", ["Basquetebol", "Andebol", "Voleibol", "Futebol"], 0, "No basquetebol marca-se ponto encestando a bola."],
      ["A corrida de resistência desenvolve sobretudo:", ["a resistência cardiorrespiratória", "a força máxima", "a flexibilidade", "a velocidade de reacção"], 0, "Corridas longas melhoram a capacidade cardiovascular."],
      ["Qual destes é um desporto colectivo?", ["Voleibol", "Ténis", "Natação individual", "Atletismo de barreiras"], 0, "O voleibol joga-se em equipa (6 jogadores)."],
    ],
    "Médio": [
      ["O número de jogadores de uma equipa de voleibol em campo é:", ["6", "5", "7", "11"], 0, "O voleibol joga-se com 6 jogadores por equipa."],
      ["O «drible» é um gesto técnico do:", ["basquetebol", "voleibol", "atletismo", "xadrez"], 0, "No basquetebol o drible permite progredir com a bola."],
      ["A flexibilidade é melhorada com:", ["alongamentos", "levantamento de pesos", "corridas de velocidade", "saltos verticais"], 0, "Alongamentos regulares aumentam a amplitude dos movimentos."],
      ["Num jogo de andebol, quantos jogadores tem cada equipa?", ["7", "6", "11", "5"], 0, "O andebol joga-se com 7 jogadores por equipa."],
      ["A frequência cardíaca aumenta durante o exercício porque:", ["o corpo precisa de mais oxigénio nos músculos", "o coração fica menor", "o sangue diminui", "a temperatura baixa"], 0, "Mais oxigénio e nutrientes são necessários aos músculos activos."],
    ],
    "Difícil": [
      ["O «VO2 máximo» indica:", ["a capacidade máxima de consumo de oxigénio", "a força das pernas", "a flexibilidade", "o peso ideal"], 0, "É um indicador da capacidade aeróbia do atleta."],
      ["A regra dos três segundos no basquetebol limita:", ["a permanência na área restritiva", "os dribles", "os passes", "as faltas"], 0, "Um atacante não pode ficar mais de 3 segundos na área restritiva."],
      ["O teste de Cooper avalia:", ["a resistência aeróbia", "a força máxima", "a velocidade", "a coordenação"], 0, "Mede a distância percorrida em 12 minutos de corrida."],
      ["A sobrecarga de treino deve ser:", ["progressiva e adequada ao atleta", "sempre máxima", "igual todos os dias", "aleatória"], 0, "O princípio da progressividade evita lesões e melhora o rendimento."],
    ],
    "Muito Difícil": [
      ["A principal via energética usada num sprint de 100 m é:", ["anaeróbia aláctica (ATP-CP)", "aeróbia", "anaeróbia láctica", "glicólise aeróbia"], 0, "Esforços muito curtos e intensos usam fosfocreatina."],
      ["O limiar anaeróbio corresponde ao momento em que:", ["o lactato começa a acumular-se mais rapidamente que a sua remoção", "o atleta pára", "a frequência cardíaca baixa", "a gordura é a única fonte"], 0, "Acima do limiar a produção de lactato excede a eliminação."],
      ["A periodização do treino serve para:", ["organizar ciclos de carga e recuperação ao longo da época", "treinar sempre igual", "aumentar o peso corporal", "eliminar o aquecimento"], 0, "Distribui cargas em ciclos (micro, meso e macrociclos)."],
    ],
  };

  BLOCO.dados["7ª Classe"]["Educação Moral e Cívica"] = {
    "Fácil": [
      ["O que é cidadania?", ["O exercício de direitos e deveres na sociedade", "Um jogo", "Uma profissão", "Uma festa tradicional"], 0, "Ser cidadão é ter direitos e deveres e participar na vida pública."],
      ["Qual é um dever do aluno?", ["Estudar e respeitar os professores", "Chegar tarde sempre", "Não fazer os trabalhos", "Faltar às aulas"], 0, "Estudar e respeitar são deveres escolares básicos."],
      ["Os símbolos nacionais de Angola incluem:", ["a bandeira, o hino e o emblema", "o brasão de família", "o cartão de estudante", "a assinatura"], 0, "Bandeira, hino e emblema são símbolos nacionais."],
      ["Respeitar os mais velhos é um valor:", ["cultural e moral", "apenas desportivo", "económico", "tecnológico"], 0, "É um valor cultural e moral importante nas comunidades angolanas."],
      ["A paz é importante porque:", ["permite o desenvolvimento e a convivência", "aumenta as guerras", "impede o estudo", "acaba com o trabalho"], 0, "Sem paz não há desenvolvimento nem convivência harmoniosa."],
    ],
    "Médio": [
      ["A Constituição de Angola é:", ["a lei fundamental do país", "um romance", "um regulamento escolar", "um jornal"], 0, "A Constituição estabelece a organização do Estado e os direitos fundamentais."],
      ["A data da independência nacional de Angola é:", ["11 de Novembro de 1975", "4 de Fevereiro de 1961", "25 de Abril de 1974", "2 de Fevereiro de 1976"], 0, "A independência foi proclamada a 11 de Novembro de 1975."],
      ["A discriminação é errada porque:", ["nega a igualdade entre as pessoas", "aumenta a amizade", "melhora a escola", "é obrigatória"], 0, "Todos são iguais em dignidade e direitos."],
      ["O património cultural inclui:", ["línguas, danças, monumentos e tradições", "apenas edifícios", "apenas dinheiro", "apenas músicas estrangeiras"], 0, "O património é material e imaterial."],
      ["A corrupção prejudica o país porque:", ["desvia recursos do bem comum", "aumenta a produção", "melhora os serviços", "cria empregos"], 0, "A corrupção retira recursos que deviam servir todos."],
    ],
    "Difícil": [
      ["A liberdade de expressão, na Constituição angolana, tem limites como:", ["o respeito pela honra e a ordem pública", "não pode existir", "só para adultos", "apenas em línguas estrangeiras"], 0, "Os direitos têm limites no respeito pelos direitos de terceiros."],
      ["O tribunal constitucional tem a função de:", ["garantir a constitucionalidade das leis", "criar leis", "governar", "fazer eleições"], 0, "Verifica a conformidade das leis com a Constituição."],
      ["A 4 de Fevereiro de 1961 assinala:", ["o início da luta armada de libertação nacional", "a independência", "o fim da guerra civil", "a fundação da ONU"], 0, "Foi o ataque às prisões de Luanda, marco da luta de libertação."],
      ["Um dos principais objectivos da ONU é:", ["manter a paz e a segurança internacionais", "cobrar impostos aos países", "escolher governos", "gerir empresas"], 0, "A ONU foi criada em 1945 para manter a paz e cooperar internacionalmente."],
    ],
    "Muito Difícil": [
      ["A «descentralização administrativa» significa:", ["atribuir competências a órgãos locais", "concentrar poder no centro", "acabar com as províncias", "privatizar tudo"], 0, "Transfere competências e meios para autarquias e órgãos locais."],
      ["O Estado de Direito caracteriza-se por:", ["submissão de todos, incluindo governantes, à lei", "governo sem leis", "lei apenas para os cidadãos", "ausência de tribunais"], 0, "Ninguém está acima da lei."],
      ["Os direitos humanos são universais porque:", ["valem para todas as pessoas, sem distinção", "só valem para alguns", "são recentes", "dependem da riqueza"], 0, "A Declaração Universal de 1948 aplica-se a toda a humanidade."],
    ],
  };

  BLOCO.dados["7ª Classe"]["Educação Musical"] = {
    "Fácil": [
      ["Quantas notas musicais existem na escala diatónica?", ["7", "5", "12", "8"], 0, "Dó, ré, mi, fá, sol, lá, si: 7 notas."],
      ["A nota que vem depois de «mi» é:", ["fá", "sol", "ré", "lá"], 0, "A ordem é dó, ré, mi, fá, sol, lá, si."],
      ["A música é uma arte que se expressa através de:", ["sons e ritmos", "cores", "pedra", "números apenas"], 0, "A música organiza sons, ritmos e silêncios."],
      ["O instrumento de percussão é:", ["bateria", "violão", "flauta", "piano"], 0, "A bateria produz som por impacto."],
      ["Cantar em coro significa:", ["cantar em grupo", "cantar sozinho", "dançar", "tocar guitarra"], 0, "Coro é um conjunto de vozes."],
    ],
    "Médio": [
      ["A escala de dó maior tem:", ["nenhum acidente (sustenido/bemol)", "um sustenido", "dois bemóis", "três sustenidos"], 0, "Dó maior não tem sustenidos nem bemóis."],
      ["O compasso 4/4 indica:", ["quatro tempos por compasso", "quatro notas", "quatro vozes", "quatro instrumentos"], 0, "O numerador indica o número de tempos."],
      ["A voz feminina mais aguda é:", ["soprano", "contralto", "tenor", "baixo"], 0, "Soprano é a mais aguda; baixo a mais grave."],
      ["Um instrumento de cordas friccionadas é:", ["violino", "trompete", "flauta", "tambor"], 0, "O violino produz som pela fricção do arco nas cordas."],
      ["A pulsação da música chama-se:", ["batida (tempo)", "melodia", "harmonia", "timbre"], 0, "O tempo/batida é a pulsação regular da música."],
    ],
    "Difícil": [
      ["A síncopa é:", ["um deslocamento do acento rítmico", "uma pausa longa", "um tipo de escala", "uma nota alterada"], 0, "A síncopa acentua parte fraca do tempo."],
      ["A diferença entre maior e menor, numa escala, está na:", ["posição dos intervalos (3ª menor)", "velocidade", "altura do som apenas", "letra da canção"], 0, "A escala menor tem 3ª menor e intervalo de meio-tom característico."],
      ["O timbre de um som permite distinguir:", ["a fonte sonora", "a altura", "a duração", "o volume"], 0, "O timbre distingue, por exemplo, violino de flauta na mesma nota."],
      ["Uma quinta justa corresponde a:", ["7 semitons", "5 semitons", "12 semitons", "3 semitons"], 0, "Do (dó) ao (sol): 7 semitons."],
    ],
    "Muito Difícil": [
      ["A cadência perfeita termina em:", ["V-I", "I-V", "IV-V", "ii-V"], 0, "Dominante a seguir à tónica: V-I."],
      ["O modo dórico caracteriza-se por ter:", ["3ª menor e 6ª maior", "3ª maior e 7ª maior", "apenas 5 notas", "sem tónica"], 0, "É um modo menor com 6ª maior: som característico."],
      ["A transposição de uma melodia mantém:", ["os intervalos entre as notas", "as mesmas notas", "o mesmo ritmo apenas", "a mesma letra"], 0, "Transpor muda a altura sem alterar os intervalos relativos."],
    ],
  };

  BLOCO.dados["7ª Classe"]["Educação Visual e Plástica"] = {
    "Fácil": [
      ["Quais são as cores primárias?", ["Vermelho, azul e amarelo", "Verde, laranja e violeta", "Preto e branco", "Rosa e cinzento"], 0, "As primárias não resultam de misturas."],
      ["A mistura de azul com amarelo dá:", ["verde", "laranja", "violeta", "castanho"], 0, "Azul + amarelo = verde."],
      ["O desenho que representa a forma das coisas sem detalhe chama-se:", ["esboço", "escultura", "gravura", "colagem"], 0, "O esboço é um traço inicial."],
      ["Qual destes materiais serve para pintar a aguarela?", ["Tinta diluída em água", "Carvão", "Gesso", "Arame"], 0, "A aguarela usa tinta diluída em água."],
      ["A arte de esculpir trabalha com materiais:", ["sólidos como madeira e pedra", "apenas tinta", "apenas papel", "apenas som"], 0, "A escultura trabalha o volume em materiais sólidos."],
    ],
    "Médio": [
      ["As cores secundárias resultam da mistura de:", ["duas primárias", "três primárias", "preto e branco", "cores frias"], 0, "Verde, laranja e violeta são secundárias."],
      ["A perspectiva serve para representar:", ["a profundidade num plano", "a cor exacta", "o peso", "o som"], 0, "A perspectiva cria ilusão de profundidade."],
      ["As cores quentes são:", ["vermelho, laranja e amarelo", "azul, verde e violeta", "preto e cinza", "branco e rosa"], 0, "Cores quentes sugerem calor e avançam visualmente."],
      ["A técnica da colagem usa:", ["recorte e cola de materiais", "tinta a óleo", "barro", "cinzel"], 0, "A colagem junta materiais diversos numa composição."],
      ["O contraste numa composição serve para:", ["destacar elementos", "esconder formas", "reduzir a luz", "apagar cores"], 0, "O contraste cria destaque e dinamismo."],
    ],
    "Difícil": [
      ["Na teoria da cor, a cor complementar do vermelho é:", ["verde", "azul", "amarelo", "violeta"], 0, "Vermelho e verde são complementares."],
      ["A regra dos terços aplica-se em:", ["composição fotográfica e pictórica", "escultura apenas", "cerâmica", "gravura"], 0, "Divide a imagem em três partes para equilíbrio visual."],
      ["A diferença entre desenho e pintura está em que a pintura:", ["usa cor e mancha como elemento principal", "não usa linhas", "só usa lápis", "é sempre abstracta"], 0, "O desenho privilegia o traço; a pintura a cor e a mancha."],
      ["O claro-escuro é uma técnica que explora:", ["luz e sombra para dar volume", "apenas contornos", "colagem", "gravura em metal"], 0, "Luz e sombra criam a ilusão de volume (chiaroscuro)."],
    ],
    "Muito Difícil": [
      ["As cores análogas são:", ["vizinhas no círculo cromático", "opostas no círculo", "apenas primárias", "sempre frias"], 0, "Cores vizinhas criam harmonia."],
      ["O ponto de fuga na perspectiva cónica situa-se:", ["na linha do horizonte", "no canto inferior", "fora do quadro", "no centro da figura"], 0, "As linhas paralelas convergem num ponto da linha do horizonte."],
      ["A saturação de uma cor refere-se à:", ["sua pureza/intensidade", "sua temperatura", "sua luminosidade", "sua textura"], 0, "Quanto mais pura, mais saturada é a cor."],
    ],
  };

  BLOCO.dados["7ª Classe"]["Educação Laboral"] = {
    "Fácil": [
      ["A Educação Laboral ensina:", ["técnicas de trabalho manual e ofícios", "apenas matemática", "apenas gramática", "a dirigir carros"], 0, "Desenvolve competências práticas e vocacionais."],
      ["Qual ferramenta se usa para martelar pregos?", ["Martelo", "Serrote", "Formão", "Lima"], 0, "O martelo aplica golpes para cravar pregos."],
      ["Antes de trabalhar com ferramentas devemos:", ["usar equipamento de protecção", "correr", "brincar", "comer"], 0, "Óculos, luvas e calçado adequado previnem acidentes."],
      ["O serrote serve para:", ["cortar madeira", "aparafusar", "medir", "pintar"], 0, "O serrote corta madeira em traços rectos."],
      ["A horta escolar ensina sobretudo:", ["cultivo de hortícolas", "carpintaria", "mecânica", "costura"], 0, "A horta permite aprender sementeira, rega e colheita."],
    ],
    "Médio": [
      ["A madeira compensada é feita de:", ["folhas de madeira coladas em camadas", "plástico reciclado", "metal", "cimento"], 0, "As camadas cruzadas dão resistência."],
      ["O alicate de pressão serve para:", ["segurar e apertar peças", "serrar", "lixar", "colar"], 0, "Aperta e segura materiais durante o trabalho."],
      ["Na electricidade básica, o condutor de protecção é:", ["o fio terra", "o fase", "o neutro", "o fusível"], 0, "O fio terra protege contra choques eléctricos."],
      ["A sementeira deve ser feita a uma profundidade:", ["adequada ao tamanho da semente", "sempre de 10 cm", "na superfície sempre", "de 1 metro"], 0, "Sementes pequenas cobrem-se pouco."],
      ["A reciclagem consiste em:", ["transformar resíduos em novos produtos", "queimar tudo", "enterrar lixo", "exportar resíduos"], 0, "Reciclar reduz o consumo de recursos e o lixo."],
    ],
    "Difícil": [
      ["O «traçado» numa peça de madeira serve para:", ["marcar as medidas antes do corte", "envernizar", "lixar", "aquecer a cola"], 0, "Traçar garante medidas e ângulos correctos."],
      ["Um curto-circuito acontece quando:", ["fase e neutro entram em contacto directo", "falta terra", "há fusível", "a tensão é zero"], 0, "O contacto directo provoca corrente elevada e risco de incêndio."],
      ["A rotação de culturas no campo serve para:", ["não esgotar os nutrientes do solo", "aumentar a erosão", "usar mais adubo", "secar o solo"], 0, "Alternar culturas mantém a fertilidade e reduz pragas."],
      ["Um disjuntor protege a instalação porque:", ["corta o circuito em caso de sobrecarga", "aumenta a tensão", "aquece os fios", "produz energia"], 0, "Desliga automaticamente em sobrecarga ou curto-circuito."],
    ],
    "Muito Difícil": [
      ["Na compostagem, a relação adequada entre resíduos verdes e secos é de cerca de:", ["1 parte verde para 3 secas (rica em carbono)", "só verdes", "só secos", "metade plástico"], 0, "O equilíbrio carbono/azoto evita maus odores e acelera a decomposição."],
      ["A soldadura por arco usa:", ["corrente eléctrica para fundir o metal", "cola quente", "água sob pressão", "ar comprimido"], 0, "O arco eléctrico funde o metal de base e o eléctrodo."],
      ["Numa instalação eléctrica, o diferencial residual (DR) detecta:", ["fugas de corrente para a terra", "aumento de tensão apenas", "curto entre fases apenas", "temperatura"], 0, "O DR desliga quando há fuga de corrente, prevenindo electrocussão."],
    ],
  };

  BLOCO.dados["7ª Classe"]["Informática"] = {
    "Fácil": [
      ["O que é um computador?", ["Uma máquina que processa dados", "Um tipo de telefone apenas", "Um livro digital", "Uma impressora"], 0, "O computador recebe, processa e devolve informação."],
      ["Qual destes é um dispositivo de entrada?", ["Teclado", "Monitor", "Impressora", "Coluna"], 0, "O teclado introduz dados no computador."],
      ["O monitor é um dispositivo de:", ["saída", "entrada", "armazenamento", "rede"], 0, "Mostra a informação processada: saída."],
      ["O cérebro do computador é o:", ["processador (CPU)", "rato", "monitor", "teclado"], 0, "A CPU executa as instruções."],
      ["O que significa «ficheiro»?", ["Um documento guardado com nome", "Um cabo", "Uma impressora", "Uma pasta"], 0, "É a unidade de armazenamento de dados."],
    ],
    "Médio": [
      ["A memória RAM é:", ["volátil (perde dados ao desligar)", "permanente", "um disco externo", "uma impressora"], 0, "A RAM guarda dados temporariamente enquanto o PC está ligado."],
      ["Qual destes é um sistema operativo?", ["Windows", "Word", "Excel", "Photoshop"], 0, "Windows gere o hardware e o software."],
      ["A extensão .docx corresponde a um ficheiro de:", ["texto", "imagem", "som", "vídeo"], 0, "É um documento de texto do Word."],
      ["Um antivírus serve para:", ["proteger de software malicioso", "aumentar a memória", "imprimir", "digitalizar"], 0, "Detecta e remove vírus e outras ameaças."],
      ["A Internet é:", ["uma rede global de computadores", "um programa", "um tipo de impressora", "um vírus"], 0, "Liga milhões de dispositivos em todo o mundo."],
    ],
    "Difícil": [
      ["Uma «pasta» (directoria) serve para:", ["organizar ficheiros", "aumentar a RAM", "acelerar a CPU", "limpar a tela"], 0, "Agrupa ficheiros de forma organizada."],
      ["O que é um backup?", ["Uma cópia de segurança dos dados", "Um vírus", "Um programa de desenho", "Um cabo de rede"], 0, "O backup permite recuperar dados em caso de perda."],
      ["Um endereço de e-mail válido contém:", ["@", "#", "&", "%"], 0, "O símbolo @ separa utilizador e domínio."],
      ["Qual é a diferença entre hardware e software?", ["Hardware é a parte física; software são os programas", "São iguais", "Hardware são programas", "Software é a parte física"], 0, "Hardware toca-se; software são instruções."],
    ],
    "Muito Difícil": [
      ["Um algoritmo é:", ["uma sequência finita de passos para resolver um problema", "um vírus", "um tipo de memória", "uma linguagem de programação"], 0, "Descreve os passos lógicos de uma solução."],
      ["O armazenamento na «nuvem» significa:", ["dados guardados em servidores remotos", "dados no ar", "dados no teclado", "dados apagados"], 0, "Os ficheiros ficam em servidores acessíveis via Internet."],
      ["A diferença entre LAN e WAN é que a LAN:", ["cobre uma área pequena", "cobre países", "usa satélites sempre", "não usa cabos"], 0, "LAN = rede local; WAN = rede alargada."],
    ],
  };

  /* =========================== 8ª CLASSE ============================== */

  BLOCO.dados["8ª Classe"] = BLOCO.dados["8ª Classe"] || {};

  BLOCO.dados["8ª Classe"]["Matemática"] = {
    "Fácil": [
      ["O Teorema de Pitágoras afirma que, num triângulo rectângulo:", ["o quadrado da hipotenusa é igual à soma dos quadrados dos catetos", "a hipotenusa é a soma dos catetos", "os três lados são iguais", "os ângulos somam 90°"], 0, "h² = c₁² + c₂²."],
      ["Num triângulo rectângulo com catetos 3 cm e 4 cm, a hipotenusa mede:", ["5 cm", "7 cm", "6 cm", "12 cm"], 0, "h² = 9 + 16 = 25, logo h = 5 cm."],
      ["Qual é o grau do polinómio 3x² - 5x + 2?", ["2", "1", "3", "0"], 0, "O grau é o maior expoente da variável: 2."],
      ["Quanto é x² · x³?", ["x⁵", "x⁶", "x⁹", "2x⁵"], 0, "Na multiplicação de potências com a mesma base somam-se os expoentes."],
      ["Qual é a moda dos números 1, 2, 2, 3, 4?", ["2", "1", "3", "2,4"], 0, "A moda é o valor que mais se repete: 2."],
      ["A soma dos ângulos internos de um quadrilátero é:", ["360°", "180°", "270°", "540°"], 0, "(4 - 2) × 180° = 360°."],
    ],
    "Médio": [
      ["Resolve o sistema x + y = 10 e x - y = 2.", ["x = 6 e y = 4", "x = 4 e y = 6", "x = 5 e y = 5", "x = 8 e y = 2"], 0, "Somando as equações: 2x = 12 → x = 6; y = 4."],
      ["Factoriza x² - 9.", ["(x - 3)(x + 3)", "(x - 9)(x + 1)", "(x - 3)²", "(x + 9)(x - 1)"], 0, "É a diferença de quadrados: a² - b² = (a - b)(a + b)."],
      ["Desenvolve (x + 2)².", ["x² + 4x + 4", "x² + 2x + 4", "x² + 4", "x² + 4x + 2"], 0, "Quadrado do binómio: x² + 2·x·2 + 2²."],
      ["Escreve 4 500 em notação científica.", ["4,5 × 10³", "45 × 10²", "4,5 × 10⁴", "0,45 × 10⁴"], 0, "Notação científica: um algarismo (1-9) antes da vírgula."],
      ["O volume de um cilindro com raio 2 cm e altura 5 cm é (π ≈ 3,14):", ["62,8 cm³", "31,4 cm³", "20 cm³", "125,6 cm³"], 0, "V = π r² h = 3,14 × 4 × 5 = 62,8 cm³."],
      ["Dois triângulos semelhantes têm razão de semelhança 1:2. A razão entre as áreas é:", ["1:4", "1:2", "1:8", "2:1"], 0, "As áreas variam com o quadrado da razão linear: 1²:2² = 1:4."],
    ],
    "Difícil": [
      ["Resolve 2x² = 32.", ["x = 4 ou x = -4", "x = 4 apenas", "x = 16", "x = 2"], 0, "x² = 16, logo x = ±4."],
      ["Simplifica (x² - 4)/(x - 2), para x ≠ 2.", ["x + 2", "x - 2", "x² - 2", "1"], 0, "x² - 4 = (x - 2)(x + 2); cortando (x - 2) fica x + 2."],
      ["Num triângulo rectângulo a hipotenusa mede 13 cm e um cateto 5 cm. O outro cateto mede:", ["12 cm", "8 cm", "14 cm", "10 cm"], 0, "c² = 169 - 25 = 144 → c = 12 cm."],
      ["Resolve x² - 5x + 6 = 0.", ["x = 2 ou x = 3", "x = -2 ou x = -3", "x = 1 ou x = 6", "x = 5 ou x = 6"], 0, "(x - 2)(x - 3) = 0 → x = 2 ou x = 3."],
      ["Qual é a probabilidade de sair número par ao lançar um dado?", ["1/2", "1/3", "1/6", "2/3"], 0, "Casos favoráveis 2, 4, 6: 3 de 6 = 1/2."],
      ["Uma escada de 5 m está encostada a uma parede, com o pé a 3 m da parede. A altura alcançada é:", ["4 m", "2 m", "3,5 m", "5,8 m"], 0, "h² = 25 - 9 = 16 → h = 4 m."],
    ],
    "Muito Difícil": [
      ["Simplifica (x - 3)² - (x + 3)².", ["-12x", "12x", "0", "-6x"], 0, "(x²-6x+9) - (x²+6x+9) = -12x."],
      ["Resolve 1/(x - 2) = 3, com x ≠ 2.", ["x = 7/3", "x = 3", "x = 1/3", "x = 5"], 0, "1 = 3(x - 2) → 3x = 7 → x = 7/3."],
      ["Quanto é (6 × 10⁵) ÷ (2 × 10²)?", ["3 × 10³", "3 × 10⁷", "12 × 10³", "3 × 10²"], 0, "6÷2 = 3 e 10⁵⁻² = 10³."],
      ["Um cone tem raio 3 cm e altura 7 cm. O seu volume é (π ≈ 3,14):", ["65,94 cm³", "197,82 cm³", "21 cm³", "131,88 cm³"], 0, "V = (π r² h)/3 ≈ (3,14 × 9 × 7)/3 ≈ 65,94 cm³."],
      ["A média de três números é 15. Dois deles são 10 e 20. Qual é o terceiro?", ["15", "10", "20", "45"], 0, "Soma = 45; 45 - 30 = 15."],
      ["Num trapézio com bases 8 cm e 4 cm e altura 5 cm, a área é:", ["30 cm²", "60 cm²", "20 cm²", "40 cm²"], 0, "A = (B + b) × h / 2 = (8 + 4) × 5 / 2 = 30 cm²."],
    ],
  };

  BLOCO.dados["8ª Classe"]["Língua Portuguesa"] = {
    "Fácil": [
      ["O texto que descreve pessoas, objectos ou lugares chama-se:", ["texto descritivo", "texto narrativo", "texto dramático", "texto argumentativo"], 0, "Descrever é caracterizar o que se observa."],
      ["Um sinónimo de «belo» é:", ["bonito", "feio", "grande", "rápido"], 0, "Belo e bonito têm significado semelhante."],
      ["Qual é o plural de «cão»?", ["cães", "cãos", "cões", "cãens"], 0, "Cão faz o plural em cães."],
      ["A frase «Ele estuda muito» está na:", ["afirmativa", "negativa", "interrogativa", "exclamativa"], 0, "Afirma uma acção."],
    ],
    "Médio": [
      ["Um texto expositivo tem como objectivo:", ["explicar e informar sobre um tema", "contar uma história", "convencer o leitor", "descrever um lugar"], 0, "O expositivo explica factos de forma clara e objectiva."],
      ["Na frase «O aluno leu o livro», o verbo é:", ["transitivo directo", "intransitivo", "transitivo indirecto", "copulativo"], 0, "Leu pede complemento directo (o livro) sem preposição."],
      ["O narrador que sabe tudo sobre as personagens é:", ["omnisciente", "personagem", "observador", "ausente"], 0, "Narra na 3ª pessoa e conhece pensamentos e sentimentos."],
      ["Qual é a palavra correctamente escrita?", ["concessão", "conceção", "concesão", "conseção"], 0, "Concessão escreve-se com ss."],
      ["A frase «Se chover, não vou» é:", ["condicional", "causal", "final", "temporal"], 0, "Exprime condição."],
    ],
    "Difícil": [
      ["Em «Ainda que estudes, terás de praticar», a oração subordinada é:", ["concessiva", "condicional", "causal", "consecutiva"], 0, "Ainda que introduz concessão."],
      ["A figura de estilo em «Ele é forte como um leão» é:", ["comparação", "metáfora", "hipérbole", "ironia"], 0, "Usa «como», comparando explicitamente."],
      ["Qual é a função sintáctica de «de livre» em «O livro de Luís»?", ["complemento determinativo (nome)", "complemento directo", "sujeito", "predicativo"], 0, "Determina o nome, indicando posse."],
      ["Qual frase usa correctamente o pronome relativo?", ["O rapaz cujo pai é médico chegou.", "O rapaz quem pai é médico chegou.", "O rapaz que pai é médico chegou.", "O rapaz qual pai é médico chegou."], 0, "Cujo exprime posse e concorda com o nome seguinte."],
    ],
    "Muito Difícil": [
      ["Na frase «Foi ele que resolveu o problema», «que» é:", ["pronome relativo", "conjunção integrante", "advérbio", "preposição"], 0, "Retoma «ele» e introduz oração adjectiva relativa."],
      ["A oração «que ele venha» em «Espero que ele venha» é:", ["subordinada substantiva completiva", "subordinada adjectiva", "subordinada adverbial", "coordenada"], 0, "Completa o verbo esperar."],
      ["Que processo de formação de palavras está em «deslealdade»?", ["derivação prefixal e sufixal", "composição", "onomatopeia", "sigla"], 0, "Des- (prefixo) + leal + -dade (sufixo)."],
      ["Em «A casa onde nasci foi demolida», «onde» é:", ["advérbio relativo", "conjunção", "pronome pessoal", "preposição"], 0, "Introduz oração relativa com valor de lugar."],
    ],
  };

  BLOCO.dados["8ª Classe"]["História"] = {
    "Fácil": [
      ["Quem foi Njinga Mbandi?", ["Uma rainha que resistiu à ocupação portuguesa", "Uma navegadora portuguesa", "Uma escritora brasileira", "Uma missionária"], 0, "Njinga Mbandi governou Ndongo e Matamba no século XVII."],
      ["O que foi o tráfico de escravos?", ["A venda forçada de pessoas africanas para outros continentes", "Um comércio de tecidos", "Uma troca de terras", "Um imposto colonial"], 0, "Foi uma das maiores tragédias da história africana."],
      ["A luta armada de libertação em Angola começou em:", ["1961", "1975", "1951", "1980"], 0, "O 4 de Fevereiro de 1961 marca o início da luta armada."],
      ["A independência de Angola foi proclamada em:", ["1975", "1961", "1974", "1992"], 0, "11 de Novembro de 1975."],
      ["O primeiro presidente de Angola foi:", ["Agostinho Neto", "Jonas Savimbi", "Holden Roberto", "José Eduardo dos Santos"], 0, "Agostinho Neto proclamou a independência."],
    ],
    "Médio": [
      ["A Conferência de Berlim (1884-1885) determinou que a ocupação europeia de África devia ser:", ["efectiva", "apenas simbólica", "feita por africanos", "proibida"], 0, "Exigia ocupação efectiva do território."],
      ["A revolta de Bailundo (1902) foi uma:", ["resistência dos Ovimbundu à ocupação portuguesa", "festa tradicional", "reunião de comerciantes", "campanha militar portuguesa vitoriosa sem resistência"], 0, "Foi um dos maiores levantamentos contra a ocupação colonial em Angola."],
      ["A Revolução dos Cravos (1974) em Portugal levou a:", ["negociações que conduziram à independência das colónias", "uma nova guerra em Angola", "à divisão de Angola", "ao regresso do rei"], 0, "O 25 de Abril abriu o caminho para a descolonização."],
      ["O Acordo de Alvor (1975) previa:", ["a independência de Angola com governo de transição", "a divisão do país", "a anexação por Portugal", "a união com o Congo"], 0, "Foi assinado entre Portugal e os três movimentos."],
      ["O MPLA foi fundado em:", ["1956", "1961", "1975", "1966"], 0, "O Movimento Popular de Libertação de Angola foi fundado em 1956."],
    ],
    "Difícil": [
      ["Durante a I Guerra Mundial, Angola foi palco de confrontos no:", ["sul (Cunene), com forças alemãs vindas da Namíbia", "norte apenas", "litoral central", "leste com o Egipto"], 0, "Houve combates em Naulila (1914) contra tropas alemãs."],
      ["O «Estatuto do Indígena» (1954) instituía:", ["discriminação legal entre indígenas e assimilados", "igualdade total", "autonomia das colónias", "o direito de voto universal"], 0, "Criava categorias jurídicas discriminatórias."],
      ["A FNLA teve como principal líder:", ["Holden Roberto", "Agostinho Neto", "Jonas Savimbi", "Mário Pinto de Andrade"], 0, "Holden Roberto liderou a FNLA (UPA)."],
      ["A UNITA foi fundada em:", ["1966", "1956", "1961", "1974"], 0, "Fundada em 1966 por Jonas Savimbi."],
      ["A «Guerra do Ultramar» portuguessa em Angola caracterizou-se por:", ["guerrilha e apoio das populações locais aos movimentos", "guerra naval", "uso de armas nucleares", "conflito apenas diplomático"], 0, "Foi uma guerra de guerrilha prolongada."],
    ],
    "Muito Difícil": [
      ["O «Acto Colonial» (1930) e a Constituição de 1933 reforçaram:", ["o centralismo e o nacionalismo económico português sobre as colónias", "a autonomia angolana", "a abolição do trabalho forçado", "o federalismo"], 0, "Consolidaram o domínio colonial e o trabalho forçado."],
      ["O trabalho forçado em Angola foi juridicamente abolido em:", ["1961-1962", "1930", "1975", "1902"], 0, "Após pressões internacionais, foi abolido por decreto em 1961-1962, embora persistissem abusos."],
      ["A política de «assimilação» visava:", ["integrar uma minoria africana na cultura portuguesa", "dar independência", "acabar com o racismo legal", "criar universidades"], 0, "Criava a figura do «assimilado» com direitos limitados."],
      ["A Frente Leste da luta armada ficou associada sobretudo à:", ["abertura de frentes no leste por forças do MPLA", "acção da FNLA no sul", "intervenção da ONU", "resistência de Bailundo"], 0, "A Frente Leste foi importante a partir de 1966-1968."],
    ],
  };

  BLOCO.dados["8ª Classe"]["Geografia"] = {
    "Fácil": [
      ["Qual é a província mais populosa de Angola?", ["Luanda", "Huambo", "Benguela", "Huíla"], 0, "Luanda concentra a maior população do país."],
      ["A agricultura praticada para consumo da própria família chama-se:", ["subsistência", "comercial", "intensiva", "mecanizada"], 0, "Na agricultura de subsistência produz-se para o autoconsumo."],
      ["Qual é o principal recurso mineral exportado por Angola?", ["Petróleo", "Ouro", "Diamantes apenas", "Carvão"], 0, "O petróleo é a principal fonte de receita de exportação."],
      ["A capital da província do Huambo é:", ["Huambo", "Caála", "Bailundo", "Lubango"], 0, "A cidade do Huambo é a capital da província com o mesmo nome."],
      ["Angola está dividida em:", ["18 províncias", "10 províncias", "25 províncias", "12 províncias"], 0, "Desde 2014 Angola tem 18 províncias."],
    ],
    "Médio": [
      ["O café angolano é tradicionalmente produzido no:", ["Uíge e Kwanza Sul", "Namibe", "Cunene", "Luanda"], 0, "O Uíge foi o grande produtor de café de Angola."],
      ["A principal bacia hidrográfica do centro de Angola é a do:", ["Kwanza", "Zaire", "Cunene", "Zambeze"], 0, "O Kwanza drena grande parte do planalto central."],
      ["A população urbana de Angola cresceu sobretudo por:", ["êxodo rural e conflito armado", "imigração europeia", "política de colonização", "descoberta de ouro"], 0, "A guerra e a procura de emprego empurraram pessoas para as cidades."],
      ["A barragem de Capanda localiza-se no rio:", ["Kwanza", "Cunene", "Catumbela", "Cubango"], 0, "Capanda situa-se no médio Kwanza e produz energia hidroeléctrica."],
      ["A principal estrada de ligação entre o litoral e o interior de Angola é o:", ["Caminho de Ferro de Benguela", "Caminho de Ferro de Luanda", "Caminho de Ferro de Moçâmedes", "Rio Kwanza"], 0, "O CFB liga o Lobito ao Luena e à fronteira leste."],
    ],
    "Difícil": [
      ["O clima do interior angolano é ameno por influência da:", ["altitude", "latitude apenas", "corrente marítima", "vegetação"], 0, "A altitude elevada da meseta baixa a temperatura."],
      ["A produção de diamantes em Angola concentra-se sobretudo nas Lundas:", ["Norte e Sul", "e no Namibe", "e no Bengo", "e no Cuando Cubango"], 0, "As Lundas são as principais zonas diamantíferas."],
      ["A desertificação no sul de Angola é agravada por:", ["sobrepastoreio e queimadas", "excesso de chuva", "irrigação", "reflorestamento"], 0, "O uso excessivo do solo acelera a degradação."],
      ["O porto do Lobito serve sobretudo para exportar:", ["minérios e mercadorias do interior e países vizinhos", "apenas petróleo", "apenas pescado", "apenas café"], 0, "O CFB liga o porto ao interior e à Zâmbia/RDC."],
      ["A posição de Angola permite-lhe ser membro da:", ["SADC", "União Europeia", "NAFTA", "Mercosul"], 0, "Angola integra a Comunidade de Desenvolvimento da África Austral."],
    ],
    "Muito Difícil": [
      ["A razão da fraca densidade populacional do leste angolano é:", ["clima, solos arenosos e afastamento dos centros urbanos", "excesso de indústria", "relevo montanhoso extremo", "falta de rios"], 0, "O leste tem baixa densidade por condições naturais e económicas."],
      ["A corrente fria de Benguela contribui para a formação do deserto do Namibe porque:", ["estabiliza o ar e reduz a precipitação", "aumenta a humidade", "traz chuvas fortes", "aquece o oceano"], 0, "O ar frio é estável e não favorece a condensação."],
      ["A «fronteira agrícola» no leste de Angola enfrenta o problema de:", ["solos pobres e falta de infra-estruturas", "excesso de humidade", "relevo vulcânico", "sismos"], 0, "Os solos arenosos e a distância aos mercados limitam a produção."],
      ["O fenómeno do «cacimbo» corresponde a:", ["nevoeiro e tempo seco e fresco do litoral", "chuvas intensas", "vento do deserto", "cheia dos rios"], 0, "É típico da costa angolana entre Maio e Setembro."],
    ],
  };

  BLOCO.dados["8ª Classe"]["Biologia"] = {
    "Fácil": [
      ["Qual é a função do sistema digestivo?", ["Transformar os alimentos em nutrientes absorvíveis", "Bombear o sangue", "Filtrar o ar", "Produzir hormonas"], 0, "Digere e absorve os nutrientes."],
      ["O órgão que bombeia o sangue é o:", ["coração", "pulmão", "fígado", "estômago"], 0, "O coração é uma bomba muscular."],
      ["O sistema respiratório permite:", ["as trocas gasosas (O2 e CO2)", "a digestão", "a circulação", "a reprodução"], 0, "Nos alvéolos ocorrem as trocas gasosas."],
      ["Os ossos e os músculos formam o sistema:", ["locomotor", "digestivo", "nervoso", "endócrino"], 0, "Ossos, músculos e articulações permitem o movimento."],
      ["A pele é um órgão do sistema:", ["tegumentar", "digestivo", "respiratório", "urinário"], 0, "O sistema tegumentar protege o corpo."],
    ],
    "Médio": [
      ["A absorção dos nutrientes ocorre sobretudo no:", ["intestino delgado", "estômago", "esófago", "cólon"], 0, "As vilosidades do intestino delgado aumentam a superfície de absorção."],
      ["O sangue oxigenado sai do coração pela:", ["artéria aorta", "veia cava", "artéria pulmonar", "veia pulmonar"], 0, "A aorta leva sangue arterial ao corpo."],
      ["A unidade funcional do rim é o:", ["nefrónio", "alvéolo", "neurónio", "hepatócito"], 0, "O nefrónio filtra o sangue e forma a urina."],
      ["A insulina é produzida pelo:", ["pâncreas", "fígado", "tiróide", "estômago"], 0, "As células beta do pâncreas produzem insulina."],
      ["Os glóbulos vermelhos transportam:", ["oxigénio", "hormonas", "gorduras", "anticorpos"], 0, "A hemoglobina transporta o oxigénio."],
    ],
    "Difícil": [
      ["A troca de gases nos alvéolos ocorre por:", ["difusão", "osmose", "transporte activo", "filtração"], 0, "Os gases difundem-se do maior para o menor gradiente."],
      ["A circulação humana é:", ["dupla e completa", "simples e incompleta", "dupla e incompleta", "simples e completa"], 0, "Passa duas vezes pelo coração e não há mistura de sangues."],
      ["A digestão das proteínas começa no:", ["estômago", "boca", "intestino grosso", "esófago"], 0, "A pepsina actua em meio ácido no estômago."],
      ["A filtração glomerular retém normalmente:", ["proteínas e células", "água", "ureia", "glicose"], 0, "Grandes moléculas não passam para a cápsula de Bowman."],
      ["A diabetes tipo 1 deve-se a:", ["falta de produção de insulina", "excesso de insulina", "falta de glóbulos brancos", "excesso de plaquetas"], 0, "As células beta são destruídas, faltando insulina."],
    ],
    "Muito Difícil": [
      ["A pressão arterial sistólica corresponde à:", ["contracção ventricular", "relaxação ventricular", "contracção auricular", "diástole total"], 0, "É a pressão máxima, na sístole ventricular."],
      ["A reabsorção tubular renal devolve ao sangue sobretudo:", ["água, glicose e sais", "ureia e creatinina", "proteínas", "glóbulos vermelhos"], 0, "O que é útil é reabsorvido; os resíduos ficam na urina."],
      ["O surfactante pulmonar serve para:", ["reduzir a tensão superficial dos alvéolos", "transportar oxigénio", "digerir gorduras", "produzir mucus"], 0, "Evita o colapso alveolar."],
      ["A hormona antidiurética (ADH) aumenta a:", ["reabsorção de água nos rins", "produção de urina", "filtração glomerular", "pressão arterial apenas"], 0, "Mais ADH = menos urina e mais água retida."],
    ],
  };

  BLOCO.dados["8ª Classe"]["Química"] = {
    "Fácil": [
      ["Qual é o símbolo químico do sódio?", ["Na", "S", "So", "N"], 0, "Sódio = Na (do latim natrium)."],
      ["O símbolo Fe representa o:", ["ferro", "flúor", "fósforo", "fósforo e ferro"], 0, "Fe vem de ferrum, ferro."],
      ["A tabela periódica organiza os elementos por:", ["número atómico crescente", "massa apenas", "cor", "estado físico"], 0, "Mendeleev organizou; hoje ordena-se por número atómico."],
      ["Uma ligação entre metal e não-metal é geralmente:", ["iónica", "covalente", "metálica", "de hidrogénio"], 0, "Há transferência de electrões do metal para o não-metal."],
      ["O pH de uma solução neutra é:", ["7", "0", "14", "1"], 0, "pH 7 = neutro; abaixo é ácido, acima é básico."],
    ],
    "Médio": [
      ["Na reacção 2H₂ + O₂ → 2H₂O, quantas moléculas de água se formam por molécula de O₂?", ["2", "1", "4", "3"], 0, "A estequiometria indica 2H₂O por O₂."],
      ["O número de massa (A) é a soma de:", ["protões e neutrões", "protões e electrões", "neutrões e electrões", "apenas protões"], 0, "A = Z + N."],
      ["Uma solução com pH 3 é:", ["ácida", "básica", "neutra", "salina"], 0, "pH inferior a 7 é ácido."],
      ["Numa ligação covalente os átomos:", ["partilham electrões", "transferem electrões", "perdem protões", "ganham neutrões"], 0, "A partilha de electrões forma a ligação covalente."],
      ["A ferrugem é o resultado da:", ["oxidação do ferro", "redução do ferro", "fusão do ferro", "sublimação do ferro"], 0, "O ferro oxida-se em presença de oxigénio e água."],
    ],
    "Difícil": [
      ["O número de electrões do ião Na⁺ (Z = 11) é:", ["10", "11", "12", "9"], 0, "Perdeu um electrão: 11 - 1 = 10."],
      ["Acrescentar um catalisador a uma reacção:", ["aumenta a velocidade mas não é consumido", "aumenta o rendimento final", "muda os produtos", "consome-se na reacção"], 0, "O catalisador baixa a energia de activação."],
      ["A neutralização entre HCl e NaOH produz:", ["sal e água", "apenas água", "oxigénio", "hidrogénio"], 0, "Ácido + base → sal + água."],
      ["Na fórmula Al₂O₃, a valência do alumínio é:", ["3", "2", "1", "6"], 0, "2 × 3 = 3 × 2: o alumínio tem valência 3."],
      ["Os elementos do grupo 1 chamam-se:", ["metais alcalinos", "halogéneos", "gases nobres", "metais de transição"], 0, "Têm um electrão de valência e são muito reactivos."],
    ],
    "Muito Difícil": [
      ["A massa molar da água (H=1, O=16) é:", ["18 g/mol", "17 g/mol", "16 g/mol", "20 g/mol"], 0, "2 × 1 + 16 = 18 g/mol."],
      ["Quantos moles há em 36 g de água?", ["2 mol", "1 mol", "18 mol", "36 mol"], 0, "n = m/M = 36/18 = 2 mol."],
      ["A reacção 2H₂O → 2H₂ + O₂ é uma:", ["decomposição", "síntese", "neutralização", "precipitação"], 0, "Um composto decompõe-se em substâncias mais simples."],
      ["Um átomo de carbono-14 tem 6 protões e:", ["8 neutrões", "14 neutrões", "6 neutrões", "20 neutrões"], 0, "N = A - Z = 14 - 6 = 8."],
    ],
  };

  BLOCO.dados["8ª Classe"]["Física"] = {
    "Fácil": [
      ["A corrente eléctrica mede-se em:", ["ampere (A)", "volt (V)", "ohm (Ω)", "watt (W)"], 0, "O ampere mede a intensidade da corrente."],
      ["A tensão (diferença de potencial) mede-se em:", ["volt (V)", "ampere (A)", "joule (J)", "newton (N)"], 0, "O volt é a unidade de tensão."],
      ["Materiais que conduzem bem a electricidade chamam-se:", ["condutores", "isoladores", "isolantes", "dieléctricos"], 0, "Metais como o cobre são bons condutores."],
      ["A potência mede-se em:", ["watt (W)", "joule (J)", "volt (V)", "coulomb (C)"], 0, "Potência = energia por unidade de tempo."],
      ["A lei de Ohm relaciona:", ["tensão, corrente e resistência", "massa e peso", "calor e temperatura", "força e área"], 0, "U = R × I."],
    ],
    "Médio": [
      ["Um aquecedor de 2 000 W ligado durante 2 horas consome:", ["4 kWh", "2 kWh", "1 kWh", "4 000 kWh"], 0, "E = 2 kW × 2 h = 4 kWh."],
      ["Num circuito em série, a corrente é:", ["igual em todos os pontos", "diferente em cada ponto", "zero", "sempre máxima"], 0, "A corrente é a mesma em série; a tensão divide-se."],
      ["Num circuito em paralelo, a tensão é:", ["igual em todos os ramos", "diferente em cada ramo", "nula", "a soma das correntes"], 0, "Em paralelo cada ramo tem a mesma tensão da fonte."],
      ["A resistência de um fio aumenta quando:", ["aumenta o comprimento", "aumenta a secção", "aumenta a temperatura baixa", "diminui o comprimento"], 0, "R é proporcional ao comprimento e inversamente à secção."],
      ["Um íman atrai sobretudo:", ["ferro", "plástico", "madeira", "vidro"], 0, "Materiais ferromagnéticos são atraídos."],
    ],
    "Difícil": [
      ["Num condutor com U = 12 V e R = 4 Ω, a corrente é:", ["3 A", "48 A", "0,33 A", "16 A"], 0, "I = U/R = 12/4 = 3 A."],
      ["Três lâmpadas iguais em série com uma pilha de 9 V: cada uma fica com:", ["3 V", "9 V", "27 V", "1 V"], 0, "A tensão divide-se igualmente: 9/3 = 3 V."],
      ["A energia consumida por um aparelho de 500 W em 30 minutos é:", ["0,25 kWh", "15 kWh", "0,5 kWh", "1,5 kWh"], 0, "0,5 kW × 0,5 h = 0,25 kWh."],
      ["O calor específico da água é elevado, o que significa que a água:", ["aquece e arrefece lentamente", "aquece muito depressa", "ferve a 50 °C", "não conduz calor"], 0, "É preciso muita energia para variar a sua temperatura."],
      ["A potência dissipada num resistor com I = 2 A e R = 5 Ω é:", ["20 W", "10 W", "40 W", "2,5 W"], 0, "P = R I² = 5 × 4 = 20 W."],
    ],
    "Muito Difícil": [
      ["Em paralelo, duas resistências de 6 Ω e 3 Ω dão uma equivalente de:", ["2 Ω", "9 Ω", "4,5 Ω", "18 Ω"], 0, "1/Req = 1/6 + 1/3 = 1/2 → Req = 2 Ω."],
      ["Um fusível de 5 A protege um circuito de 220 V até à potência de:", ["1 100 W", "44 W", "225 W", "5 W"], 0, "P = U × I = 220 × 5 = 1 100 W."],
      ["A quantidade de calor para aquecer 2 kg de água em 10 °C (c = 4 200 J/kg·°C) é:", ["84 000 J", "42 000 J", "8 400 J", "420 J"], 0, "Q = m c ΔT = 2 × 4 200 × 10 = 84 000 J."],
      ["A eficiência de um motor que recebe 500 J e realiza 400 J de trabalho é:", ["80%", "20%", "125%", "90%"], 0, "η = 400/500 = 0,8 = 80%."],
    ],
  };

  BLOCO.dados["8ª Classe"]["Inglês"] = {
    "Fácil": [
      ["Complete: «They ___ football yesterday.»", ["played", "play", "plays", "playing"], 0, "Past simple regular: play → played."],
      ["What is the past of «go»?", ["went", "goed", "gone", "going"], 0, "Go é irregular: go → went."],
      ["Choose the correct plural: «child» →", ["children", "childs", "childes", "childrens"], 0, "Plural irregular: children."],
      ["Complete: «I ___ a student.»", ["am", "is", "are", "be"], 0, "Com I usa-se am."],
      ["What does «teacher» mean?", ["professor", "aluno", "escola", "livro"], 0, "Teacher = professor(a)."],
    ],
    "Médio": [
      ["Complete: «She is ___ than her sister.»", ["taller", "tallest", "more tall", "tall"], 0, "Comparativo de tall: taller."],
      ["Choose the superlative of «good».", ["the best", "the goodest", "the most good", "better"], 0, "Good → better → the best."],
      ["Complete: «I ___ to Angola next year.»", ["am going", "go", "went", "have gone"], 0, "Going to/be going to para planos futuros."],
      ["Complete: «You ___ stop at the red light.»", ["must", "musts", "can to", "should to"], 0, "Must + verbo base: obrigação."],
      ["Complete: «We have lived here ___ five years.»", ["for", "since", "during", "ago"], 0, "For + período de tempo."],
    ],
    "Difícil": [
      ["Complete: «When I arrived, they ___ dinner.»", ["were having", "have had", "had have", "are having"], 0, "Past continuous para acção em curso interrompida."],
      ["Choose the correct reported speech: He said, «I am tired».", ["He said he was tired.", "He said he is tired.", "He said I am tired.", "He says he was tired."], 0, "Recua um tempo verbal no discurso indirecto."],
      ["Complete: «She has ___ finished her work.»", ["already", "yet", "since", "ago"], 0, "Already em frases afirmativas com present perfect."],
      ["Which sentence is correct?", ["I am interested in music.", "I am interested on music.", "I am interested for music.", "I am interesting in music."], 0, "Interested in + nome/gerúndio."],
      ["Complete: «If I had money, I ___ buy a car.»", ["would", "will", "would have", "did"], 0, "Segundo condicional: if + past simple, would + verbo."],
    ],
    "Muito Difícil": [
      ["Choose the correct form: «By next year, she ___ here for ten years.»", ["will have worked", "will work", "has worked", "would work"], 0, "Future perfect: will have + particípio."],
      ["Complete: «Hardly ___ when it started to rain.»", ["had we arrived", "we had arrived", "we arrived", "did we arrived"], 0, "Inversão após hardly: hardly had + sujeito."],
      ["Which is correct?", ["He denied stealing the money.", "He denied to steal the money.", "He denied steal the money.", "He denied stole the money."], 0, "Deny + gerúndio."],
      ["Complete: «Neither the teacher ___ the students were ready.»", ["nor", "or", "and", "either"], 0, "Neither … nor é a correlação correcta."],
    ],
  };

  BLOCO.dados["8ª Classe"]["Educação Física"] = {
    "Fácil": [
      ["A prova de 100 m pertence ao:", ["atletismo", "basquetebol", "natação", "ciclismo"], 0, "É uma prova de velocidade do atletismo."],
      ["Qual destas modalidades se joga numa piscina?", ["Natação", "Andebol", "Voleibol", "Futebol"], 0, "A natação pratica-se na água."],
      ["O aquecimento deve ser feito:", ["antes do exercício", "depois do exercício", "nunca", "só em competição"], 0, "Prepara corpo e mente para o esforço."],
      ["O «fair play» significa:", ["jogo limpo e respeito", "ganhar a qualquer custo", "enganar o árbitro", "jogar sozinho"], 0, "É o espírito desportivo."],
    ],
    "Médio": [
      ["Uma maratona tem oficialmente:", ["42,195 km", "21 km", "10 km", "100 km"], 0, "Distância oficial da maratona."],
      ["A marcha atlética exige:", ["manter sempre um pé no chão", "correr sempre", "saltar", "usar bicicleta"], 0, "Não pode haver fase de voo."],
      ["A entrada de um jogador de reserva no futebol faz-se com:", ["autorização do árbitro e bola parada", "a bola em jogo", "sem avisar", "por decisão do público"], 0, "Só com a bola parada e autorização do árbitro."],
      ["Uma lesão muscular típica é:", ["distensão", "fractura exposta", "luxação do ombro", "entorse cervical"], 0, "A distensão afecta as fibras musculares."],
    ],
    "Difícil": [
      ["A capacidade de realizar esforços longos é a:", ["resistência", "velocidade", "força máxima", "flexibilidade"], 0, "Resistência é a capacidade de sustentar esforço."],
      ["O índice de massa corporal (IMC) calcula-se com:", ["massa/altura²", "massa × altura", "altura/massa", "massa + altura"], 0, "IMC = kg / m²."],
      ["O teste de 12 minutos (Cooper) mede:", ["distância percorrida", "número de saltos", "flexibilidade", "força de braços"], 0, "Avalia a resistência aeróbia."],
      ["O «doping» é proibido porque:", ["altera artificialmente o desempenho e prejudica a saúde", "aumenta o fair play", "é caro", "não é eficaz"], 0, "Além de ilegal, põe em risco a saúde do atleta."],
    ],
    "Muito Difícil": [
      ["A via energética predominante numa prova de 400 m é a:", ["anaeróbia láctica", "aeróbia", "ATP-CP apenas", "oxidativa"], 0, "Entre 30 s e 1-2 min predomina a glicólise anaeróbia."],
      ["A recuperação após esforço intenso é favorecida por:", ["recuperação activa (trote ligeiro)", "paragem imediata", "esforço máximo", "apneia"], 0, "Recuperação activa acelera a remoção de lactato."],
      ["A «periodização» do treino implica:", ["alternar cargas e recuperação em ciclos", "treinar sempre igual", "eliminar descanso", "aumentar sempre a carga"], 0, "Organiza micro, meso e macrociclos."],
      ["A supercompensação ocorre quando:", ["o organismo recupera acima do nível inicial após carga e descanso", "há excesso de treino", "o atleta pára de treinar", "há lesão"], 0, "É o fundamento da melhoria da forma física."],
    ],
  };

  BLOCO.dados["8ª Classe"]["Educação Moral e Cívica"] = {
    "Fácil": [
      ["A democracia é um regime em que:", ["o povo participa no poder", "governa uma só pessoa", "não há leis", "só os ricos votam"], 0, "O poder vem do povo, por eleição."],
      ["Votar é um direito e um:", ["dever cívico", "privilégio", "castigo", "imposto"], 0, "Participar na escolha dos governantes é dever cívico."],
      ["A Constituição é a lei:", ["fundamental", "municipal", "escolar", "comercial"], 0, "Define direitos e organização do Estado."],
      ["A tolerância significa:", ["respeitar opiniões e diferenças", "impor a nossa opinião", "ignorar os outros", "discriminar"], 0, "Aceitar a diferença é base da convivência."],
    ],
    "Médio": [
      ["A Assembleia Nacional tem a função de:", ["legislar (fazer as leis)", "julgar os crimes", "governar as províncias", "comandar as forças armadas"], 0, "É o órgão legislativo."],
      ["O direito à educação é:", ["um direito fundamental", "um privilégio", "uma escolha da escola", "só para alguns"], 0, "Está consagrado na Constituição."],
      ["A cidadania activa implica:", ["participar na comunidade", "ficar indiferente", "só pagar impostos", "viajar"], 0, "Participar e contribuir para o bem comum."],
      ["Poluir o ambiente é:", ["uma violação de direitos colectivos", "um direito", "uma tradição", "uma obrigação"], 0, "Todos têm direito a um ambiente sadio."],
    ],
    "Difícil": [
      ["Os três poderes do Estado democrático são:", ["executivo, legislativo e judicial", "civil, militar e religioso", "local, provincial e nacional", "económico, político e social"], 0, "Separação de poderes garante equilíbrio."],
      ["A liberdade de imprensa é importante porque:", ["permite informação independente e fiscalização", "garante lucros", "elimina o Estado", "substitui os tribunais"], 0, "É essencial ao controlo público dos governantes."],
      ["A Declaração Universal dos Direitos Humanos foi aprovada em:", ["1948", "1961", "1975", "1990"], 0, "Pela ONU, em 1948."],
      ["O «associativismo» juvenil consiste em:", ["organização de jovens para fins comuns", "fuga à escola", "isolamento", "proibição de reunião"], 0, "Cria participação, liderança e solidariedade."],
    ],
    "Muito Difícil": [
      ["A «constitucionalidade» de uma lei significa:", ["que respeita a Constituição", "que é nova", "que foi votada por todos", "que é internacional"], 0, "A Constituição prevalece sobre as outras leis."],
      ["A «descentralização» reforça:", ["o poder local e a participação", "o centralismo", "o poder judicial", "as fronteiras"], 0, "Aproxima decisões das comunidades."],
      ["O «Estado social» caracteriza-se por:", ["garantir serviços básicos e protecção social", "não intervir na economia", "eliminar impostos", "privatizar tudo"], 0, "Promove saúde, educação e protecção social."],
      ["Os direitos humanos são inter-dependentes, o que significa que:", ["a violação de um afecta os outros", "não se relacionam", "só existem em democracia", "dependem da economia"], 0, "Formam um conjunto indivisível."],
    ],
  };

  BLOCO.dados["8ª Classe"]["Educação Musical"] = {
    "Fácil": [
      ["A figura rítmica mais longa é a:", ["semibreve", "colcheia", "semicolcheia", "fusa"], 0, "A semibreve vale 4 tempos em 4/4."],
      ["Uma colcheia vale:", ["meio tempo", "um tempo", "dois tempos", "quatro tempos"], 0, "Duas colcheias valem um tempo."],
      ["O pentagrama tem:", ["5 linhas", "4 linhas", "6 linhas", "3 linhas"], 0, "A pauta musical tem 5 linhas e 4 espaços."],
      ["Um instrumento de sopro é:", ["trompete", "violino", "xilofone", "tambor"], 0, "O trompete produz som pelo sopro."],
    ],
    "Médio": [
      ["O compasso 3/4 tem:", ["3 tempos por compasso", "4 tempos", "3 colcheias", "2 tempos"], 0, "Numerador = número de tempos."],
      ["Uma semínima vale:", ["1 tempo", "2 tempos", "4 tempos", "meio tempo"], 0, "A semínima é a unidade de tempo por excelência."],
      ["A escala menor natural de lá começa com os intervalos:", ["tom, semitom", "semitom, tom", "tom, tom", "semitom, semitom"], 0, "Modo menor: tom, semitom, tom, tom, semitom, tom, tom."],
      ["O ritmo da semba angolana caracteriza-se por:", ["batida marcada e sincopada", "compasso ternário lento", "ausência de percussão", "ser sempre instrumental clássico"], 0, "A semba tem percussão forte e síncopas."],
    ],
    "Difícil": [
      ["Um intervalo de 8ª justa tem:", ["12 semitons", "7 semitons", "5 semitons", "14 semitons"], 0, "Uma oitava tem 12 semitons."],
      ["A tonalidade de sol maior tem:", ["um sustenido (fá#)", "dois sustenidos", "um bemol", "nenhum acidente"], 0, "Sol maior tem fá#."],
      ["A forma musical A-B-A chama-se:", ["ternária", "binária", "forma rondó", "sonata"], 0, "Três secções com repetição da primeira."],
      ["O baixo cifrado é típico do período:", ["barroco", "romântico", "século XX", "medieval"], 0, "Era comum no barroco (baixo contínuo)."],
    ],
    "Muito Difícil": [
      ["Um acorde maior é formado por:", ["3ª maior e 5ª justa", "3ª menor e 5ª diminuta", "2ª e 4ª", "apenas 3 notas iguais"], 0, "Tónica, 3ª maior e 5ª justa."],
      ["A modulação é:", ["mudança de tonalidade dentro da obra", "mudança de andamento", "mudança de instrumento", "repetição do tema"], 0, "Passa-se a outra tonalidade."],
      ["O contraponto consiste em:", ["melodias simultâneas independentes", "uma só melodia", "apenas ritmo", "improvisação livre"], 0, "Linhas melódicas que se combinam."],
      ["A «nota pedal» é:", ["nota sustentada enquanto a harmonia muda", "nota mais aguda", "nota de percussão", "pausa"], 0, "Mantém-se fixa sob harmonia variável."],
    ],
  };

  BLOCO.dados["8ª Classe"]["Educação Visual e Plástica"] = {
    "Fácil": [
      ["As linhas podem ser:", ["rectas, curvas, quebradas e mistas", "apenas rectas", "apenas curvas", "só horizontais"], 0, "As linhas variam em forma e direcção."],
      ["A cor branca resulta da:", ["ausência de pigmento", "mistura de todas as cores", "presença de preto", "mistura de azul e vermelho"], 0, "Em pigmentos, branco é ausência de cor."],
      ["A técnica da gravura usa:", ["matriz e impressão", "apenas tinta a óleo", "barro", "água"], 0, "Grava-se uma matriz e imprime-se o resultado."],
      ["O desenho técnico exige:", ["rigor e instrumentos de medida", "improviso", "só cor", "só sombra"], 0, "Precisa de precisão e escalas."],
    ],
    "Médio": [
      ["A simetria radial organiza-se em torno de:", ["um ponto central", "um eixo vertical", "duas linhas paralelas", "um canto"], 0, "Elementos repetem-se em volta de um centro."],
      ["A textura visual pode ser:", ["lisa, rugosa, granulada", "apenas lisa", "apenas rugosa", "invisível"], 0, "A textura indica a qualidade da superfície."],
      ["A perspectiva isométrica é usada em:", ["desenho técnico a três dimensões", "pintura abstracta", "música", "escultura em pedra"], 0, "Representa volumes com eixos a 30°."],
      ["O «design» preocupa-se com:", ["função e estética dos objectos", "apenas a cor", "apenas o preço", "a música"], 0, "Une utilidade e beleza."],
    ],
    "Difícil": [
      ["A cor complementar do amarelo é:", ["violeta", "verde", "laranja", "azul"], 0, "Amarelo e violeta são complementares."],
      ["A técnica da aguarela caracteriza-se por:", ["transparências e sobreposições", "opacidade total", "textura grossa", "uso de cinzel"], 0, "A água dilui a cor criando camadas transparentes."],
      ["O «ponto» na composição visual serve para:", ["criar ritmo e textura", "medir", "cortar", "colar"], 0, "Repetido cria ritmo, densidade e textura."],
      ["A escultura em relevo distingue-se da estatuária por:", ["estar ligada a um fundo", "ser sempre monumental", "usar apenas metal", "ser abstracta"], 0, "No relevo as figuras sobressaem de um fundo."],
    ],
    "Muito Difícil": [
      ["O «sfumato» de Leonardo da Vinci consiste em:", ["transições suaves entre luz e sombra", "contornos duros", "cores puras", "linhas geométricas"], 0, "Esbate contornos, criando profundidade."],
      ["Na teoria de Itten, o contraste de simultaneidade ocorre quando:", ["uma cor muda de aspecto conforme a vizinhança", "duas cores iguais se somam", "há apenas preto e branco", "a cor é pura"], 0, "A percepção da cor depende do contexto."],
      ["A «proporção áurea» é aproximadamente:", ["1,618", "0,5", "3,14", "2,5"], 0, "Razão áurea usada em arte e arquitectura."],
      ["A gravura em metal usa normalmente:", ["buril e ácido (água-forte)", "lápis de cera", "gesso", "aguarela"], 0, "O ácido corrói as zonas não protegidas da chapa."],
    ],
  };

  BLOCO.dados["8ª Classe"]["Educação Laboral"] = {
    "Fácil": [
      ["A craveira (paquímetro) serve para:", ["medir comprimentos com precisão", "cortar metal", "lixar", "soldar"], 0, "Mede dimensões internas e externas com rigor."],
      ["O berbequim serve para:", ["furar", "martelar", "serrar", "pintar"], 0, "Faz furos em madeira, metal ou parede."],
      ["A lixa serve para:", ["alisar superfícies", "colar", "medir", "furar"], 0, "Desbasta e alisa a superfície."],
      ["Antes de usar uma máquina devemos:", ["ler as instruções e usar protecção", "usar sozinho", "desligar a terra", "retirar as protecções"], 0, "A segurança vem primeiro."],
    ],
    "Médio": [
      ["A soldadura eléctrica requer:", ["máscara de protecção", "apenas luvas de látex", "óculos de sol", "nada em especial"], 0, "Protege os olhos da radiação do arco."],
      ["A chave de fendas adequada é a que:", ["encaixa exactamente no parafuso", "é maior que a ranhura", "é mais pequena", "serve sempre"], 0, "Evita danificar o parafuso e deslizar."],
      ["Na horta, a rega deve ser feita:", ["nas horas frescas", "ao meio-dia", "nunca", "só à noite com luz"], 0, "Menos evaporação e sem queimar as folhas."],
      ["A costura à máquina exige:", ["regular a tensão da linha", "usar sempre a mesma agulha", "ignorar o tecido", "desligar o pedal"], 0, "A tensão adequada evita franzir ou romper a linha."],
    ],
    "Difícil": [
      ["A diferença entre parafuso métrico M8 e M10 está no:", ["diâmetro", "comprimento", "material", "tipo de cabeça"], 0, "O número indica o diâmetro em mm."],
      ["Na ligação de fios, a fita isoladora deve:", ["cobrir totalmente a junção", "cobrir metade", "não ser usada", "ser substituída por papel"], 0, "Evita contactos e curtos-circuitos."],
      ["A rotação de culturas reduz:", ["pragas e desgaste do solo", "a produção", "a chuva", "a luz"], 0, "Quebra ciclos de pragas e repõe nutrientes."],
      ["O esquadro serve para verificar:", ["ângulos de 90°", "comprimentos", "temperaturas", "pesos"], 0, "Confirma perpendicularidade."],
    ],
    "Muito Difícil": [
      ["Uma junta de madeira «em cauda de andorinha» é usada por ser:", ["resistente à tracção sem cola", "mais rápida", "mais barata", "decorativa apenas"], 0, "O encaixe mecânico resiste ao puxão."],
      ["O «torque» de aperto é importante para:", ["garantir vedação e integridade do material", "acelerar o trabalho", "reduzir o custo", "aumentar o peso"], 0, "Aperto excessivo ou insuficiente danifica/afrouxa."],
      ["Num sistema fotovoltaico doméstico, o controlador de carga serve para:", ["regular a carga das baterias sem as danificar", "aumentar a tensão", "medir a chuva", "filtrar a água"], 0, "Evita sobrecarga e descarga profunda."],
      ["A compostagem termófila atinge temperaturas que:", ["eliminam agentes patogénicos e sementes", "congelam o composto", "secam tudo", "não têm efeito"], 0, "Fases acima de 55 °C higienizam o composto."],
    ],
  };

  BLOCO.dados["8ª Classe"]["Informática"] = {
    "Fácil": [
      ["Qual destes é um dispositivo de armazenamento?", ["Pen drive", "Monitor", "Teclado", "Rato"], 0, "A pen drive guarda dados."],
      ["Um processador de texto serve para:", ["escrever e formatar documentos", "desenhar casas", "ouvir música", "jogar"], 0, "Ex.: Word, Writer."],
      ["O rato é um dispositivo de:", ["entrada", "saída", "armazenamento", "impressão"], 0, "Permite introduzir comandos."],
      ["Para desligar correctamente o computador devemos:", ["usar a opção Encerrar", "desligar a ficha", "tirar a bateria", "fechar a tampa"], 0, "Evita perda de dados e danos."],
    ],
    "Médio": [
      ["Uma folha de cálculo é usada para:", ["cálculos e gráficos", "editar vídeo", "navegar na net", "imprimir fotos"], 0, "Ex.: Excel, Calc."],
      ["Ctrl+C e Ctrl+V servem para:", ["copiar e colar", "cortar e colar", "guardar e fechar", "imprimir"], 0, "São os atalhos de copiar/colar."],
      ["Um ficheiro com extensão .jpg é uma:", ["imagem", "folha de cálculo", "apresentação", "música"], 0, "JPG é um formato de imagem."],
      ["Uma password segura deve:", ["ter letras, números e símbolos", "ser o nome do dono", "ser curta", "ser sempre igual"], 0, "Complexidade e sigilo protegem a conta."],
    ],
    "Difícil": [
      ["O «phishing» é:", ["tentativa de obter dados por imitação de sites/mensagens", "um antivírus", "um tipo de rede", "um backup"], 0, "Engana o utilizador para roubar credenciais."],
      ["Uma «intranet» é uma rede:", ["privada de uma organização", "pública mundial", "sem fios apenas", "de satélites"], 0, "Restrita a uma instituição."],
      ["O «software livre» caracteriza-se por:", ["liberdade de usar, estudar e modificar", "ser gratuito sempre", "não ter código", "ser ilegal"], 0, "As liberdades definem o software livre."],
      ["O que faz um «firewall»?", ["Controla o tráfego de rede permitido", "Aumenta a memória", "Limpa a tela", "Compra antivírus"], 0, "Filtra ligações indesejadas."],
    ],
    "Muito Difícil": [
      ["A «computação em nuvem» implica:", ["serviços e armazenamento em servidores remotos", "usar só o disco local", "desligar a Internet", "imprimir na nuvem"], 0, "Recursos acedidos pela Internet."],
      ["Um «backup incremental» guarda:", ["apenas as alterações desde o último backup", "todos os dados sempre", "nada", "só o sistema operativo"], 0, "É mais rápido e ocupa menos espaço."],
      ["A criptografia simétrica usa:", ["uma única chave para cifrar e decifrar", "duas chaves", "nenhuma chave", "só hashes"], 0, "Assimétrica usa par de chaves."],
      ["A «banda larga» refere-se à:", ["capacidade de transmissão de dados", "largura do ecrã", "memória RAM", "velocidade do processador"], 0, "Mede-se em Mbps."],
    ],
  };

  /* =========================== 9ª CLASSE ============================== */

  BLOCO.dados["9ª Classe"] = BLOCO.dados["9ª Classe"] || {};

  BLOCO.dados["9ª Classe"]["Matemática"] = {
    "Fácil": [
      ["Uma função é uma relação que a cada valor de x faz corresponder:", ["um único valor de y", "vários valores de y", "dois valores", "nenhum valor"], 0, "Cada elemento do domínio tem uma só imagem."],
      ["Na função f(x) = 2x + 1, quanto é f(3)?", ["7", "6", "5", "8"], 0, "f(3) = 2×3 + 1 = 7."],
      ["A forma geral da equação do 2º grau é:", ["ax² + bx + c = 0", "ax + b = 0", "ax³ + b = 0", "y = mx"], 0, "Com a ≠ 0."],
      ["O discriminante de uma equação quadrática é:", ["b² - 4ac", "2a + b", "a² - 4bc", "b² + 4ac"], 0, "Δ = b² - 4ac."],
      ["Se Δ < 0, a equação quadrática:", ["não tem soluções reais", "tem duas soluções", "tem uma solução", "tem infinitas"], 0, "Discriminante negativo: sem raízes reais."],
      ["A razão trigonométrica seno é:", ["cateto oposto / hipotenusa", "cateto adjacente / hipotenusa", "oposto / adjacente", "hipotenusa / oposto"], 0, "sen = CO/H."],
    ],
    "Médio": [
      ["Resolve x² - 7x + 12 = 0.", ["x = 3 ou x = 4", "x = -3 ou x = -4", "x = 2 ou x = 6", "x = 7 ou x = 12"], 0, "(x-3)(x-4) = 0."],
      ["Na função f(x) = -2x + 4, a ordenada na origem é:", ["4", "-2", "2", "0"], 0, "É o valor de b na forma f(x) = mx + b."],
      ["Num triângulo rectângulo com hipotenusa 10 e cateto oposto 6, o seno do ângulo é:", ["0,6", "0,8", "1,6", "0,36"], 0, "sen = 6/10 = 0,6."],
      ["Qual é o declive da recta que passa por (0,1) e (2,5)?", ["2", "1", "4", "0,5"], 0, "m = (5-1)/(2-0) = 2."],
      ["A moda e a mediana de 2, 3, 3, 5, 7 são, respectivamente:", ["3 e 3", "3 e 5", "5 e 3", "2 e 3"], 0, "Moda = 3 (mais frequente); mediana = 3 (valor central)."],
    ],
    "Difícil": [
      ["Resolve x² + 2x - 8 = 0 pela fórmula resolvente.", ["x = 2 ou x = -4", "x = -2 ou x = 4", "x = 4 ou x = 8", "x = 1 ou x = -8"], 0, "Δ = 4 + 32 = 36; x = (-2 ± 6)/2 → 2 e -4."],
      ["A parábola y = x² - 4x + 3 tem vértice em:", ["(2, -1)", "(4, 3)", "(-2, 15)", "(1, 0)"], 0, "x = -b/2a = 2; y = 4 - 8 + 3 = -1."],
      ["Se cos α = 0,8 e α é agudo, então sen α é:", ["0,6", "0,8", "0,36", "1"], 0, "sen² + cos² = 1 → sen = 0,6."],
      ["O produto das raízes de x² - 5x + 6 = 0 é:", ["6", "5", "-6", "-5"], 0, "Produto = c/a = 6."],
      ["Qual é o 10º termo da sequência 3, 6, 9, 12, …?", ["30", "27", "33", "24"], 0, "Progressão aritmética de razão 3: a10 = 3 + 9×3 = 30."],
      ["A probabilidade de tirar dois reis seguidos (sem reposição) de um baralho de 52 é:", ["12/2652", "1/169", "8/52", "1/13"], 0, "(4/52) × (3/51) = 12/2652."],
    ],
    "Muito Difícil": [
      ["Resolve 2x² - 8 = 0 no conjunto dos números reais.", ["x = 2 ou x = -2", "x = 4", "x = 0", "não tem solução"], 0, "x² = 4 → x = ±2."],
      ["Se f(x) = x² - 3x e g(x) = 2x, então f(g(1)) é:", ["-2", "0", "2", "-1"], 0, "g(1) = 2; f(2) = 4 - 6 = -2."],
      ["A soma das raízes de 3x² - 12x + 9 = 0 é:", ["4", "3", "-4", "12"], 0, "Soma = -b/a = 12/3 = 4."],
      ["Num triângulo, o lado oposto a um ângulo de 30° mede 5 cm; a hipotenusa mede:", ["10 cm", "5 cm", "8,6 cm", "2,5 cm"], 0, "sen 30° = 0,5 → 5/H = 0,5 → H = 10 cm."],
      ["O domínio de f(x) = 1/(x - 3) é:", ["x ≠ 3", "x > 3", "x ≥ 3", "todos os reais"], 0, "O denominador não pode ser zero."],
      ["A expressão √50 + √8 simplifica-se em:", ["7√2", "5√2", "√58", "2√29"], 0, "√50 = 5√2 e √8 = 2√2 → 7√2."],
    ],
  };

  BLOCO.dados["9ª Classe"]["Língua Portuguesa"] = {
    "Fácil": [
      ["Um texto argumentativo tem como objectivo:", ["defender uma opinião com razões", "contar uma história", "descrever um lugar", "dar instruções"], 0, "Argumenta para convencer o leitor."],
      ["A «tese» num texto argumentativo é:", ["a ideia principal defendida", "a conclusão final", "um exemplo", "uma citação"], 0, "É a opinião central do autor."],
      ["Qual é uma figura de estilo?", ["Metáfora", "Sujeito", "Predicado", "Complemento"], 0, "Metáfora é uma figura de estilo."],
      ["Quem escreveu «Mayombe»?", ["Pepetela", "Luandino Vieira", "Agostinho Neto", "Ondjaki"], 0, "Pepetela publicou Mayombe em 1980."],
    ],
    "Médio": [
      ["A notícia responde sobretudo às perguntas:", ["O quê, quem, quando, onde, como e porquê", "Quem e onde apenas", "Quando e porquê", "Como e quanto"], 0, "São as 6 questões básicas do jornalismo."],
      ["Em «Ele corre como um foguete», a figura é:", ["comparação", "metáfora", "personificação", "pleonasmo"], 0, "Comparação explícita com «como»."],
      ["«Vou ao mercado.» — a oração é:", ["simples (um só verbo)", "composta", "subordinada", "coordenada"], 0, "Tem apenas um predicado verbal."],
      ["A obra «Luuanda» é de:", ["Luandino Vieira", "Pepetela", "Manuel Rui", "Castro Soromenho"], 0, "Luuanda (1963) é de Luandino Vieira."],
    ],
    "Difícil": [
      ["Em «Ele faltou porque estava doente», a oração subordinada é:", ["causal", "consecutiva", "condicional", "final"], 0, "«porque» introduz causa."],
      ["A ironia consiste em:", ["dizer o contrário do que se quer significar", "exagerar", "comparar", "repetir"], 0, "O sentido real é oposto ao literal."],
      ["A coesão textual é garantida sobretudo por:", ["conectores e retomas pronominais", "letra maiúscula", "pontuação apenas", "título"], 0, "Conectores e pronomes ligam as frases."],
      ["Na frase «Aspiro ao primeiro lugar», o verbo «aspirar» exige:", ["a preposição a", "complemento directo", "nenhum complemento", "a preposição em"], 0, "Aspirar (desejar) é transitivo indirecto: aspirar a."],
    ],
    "Muito Difícil": [
      ["Em «Ainda que insistam, não cederei», a oração subordinada exprime:", ["concessão", "condição", "consequência", "finalidade"], 0, "«Ainda que» é concessiva."],
      ["A «anáfora» é a repetição de:", ["uma palavra no início de versos ou frases", "sons finais", "uma ideia", "um verbo"], 0, "Repetição no início de unidades."],
      ["Em «O jovem a quem entreguei o livro chegou», «a quem» é:", ["complemento indirecto", "sujeito", "complemento directo", "predicativo"], 0, "Entregar a alguém: complemento indirecto."],
      ["Qual frase respeita a concordância?", ["Fui eu que fiz o trabalho.", "Fui eu que fez o trabalho.", "Fui eu quem fizeste o trabalho.", "Foram eu que fiz o trabalho."], 0, "O verbo concorda com o sujeito «eu»."],
    ],
  };

  BLOCO.dados["9ª Classe"]["História"] = {
    "Fácil": [
      ["A independência de Angola foi proclamada a:", ["11 de Novembro de 1975", "4 de Fevereiro de 1961", "25 de Abril de 1974", "2 de Fevereiro de 1990"], 0, "Data da proclamação por Agostinho Neto."],
      ["A guerra civil angolana terminou em:", ["2002", "1991", "1994", "1975"], 0, "Com os acordos de paz no Luena, em 2002."],
      ["O primeiro presidente de Angola foi:", ["Agostinho Neto", "José Eduardo dos Santos", "Jonas Savimbi", "Holden Roberto"], 0, "Agostinho Neto (1975-1979)."],
      ["O MPLA, a FNLA e a UNITA eram:", ["movimentos de libertação", "partidos estrangeiros", "empresas", "organizações religiosas"], 0, "Foram os três movimentos de libertação."],
    ],
    "Médio": [
      ["O Acordo de Bicesse (1991) previa:", ["eleições e paz entre o governo e a UNITA", "a divisão do país", "a independência", "a intervenção da ONU"], 0, "Bicesse (Portugal) estabeleceu um processo eleitoral."],
      ["As primeiras eleições multipartidárias em Angola realizaram-se em:", ["1992", "1991", "2002", "2008"], 0, "Setembro de 1992."],
      ["O Protocolo de Lusaka (1994) pretendia:", ["a reconciliação e o desarmamento", "a independência", "a criação da SADC", "a união com o Congo"], 0, "Buscava consolidar a paz após 1992."],
      ["Os acordos do Luena (2002) foram assinados entre:", ["governo e UNITA", "MPLA e FNLA", "Portugal e Angola", "Angola e Zâmbia"], 0, "Puseram fim à guerra civil."],
      ["A data de 4 de Fevereiro de 1961 assinala:", ["o início da luta armada de libertação", "a independência", "o fim da guerra", "a fundação do MPLA"], 0, "Ataque às prisões de Luanda."],
    ],
    "Difícil": [
      ["A Resolução 435/78 do Conselho de Segurança da ONU sobre a Namíbia e o «linkage» estavam ligadas à:", ["retirada cubana e independência namibiana", "divisão de Angola", "criação da SADC", "guerra do Congo"], 0, "Negociações que levaram à independência da Namíbia (1990)."],
      ["A «Segunda Guerra do Congo» teve impacto em Angola sobretudo por:", ["apoio a facções e instabilidade fronteiriça", "comércio de café", "tratados comerciais", "turismo"], 0, "A instabilidade regional afectou a frente interna angolana."],
      ["A Constituição de 2010 introduziu:", ["eleição indirecta do Presidente pela Assembleia", "eleição directa", "monarquia", "governo militar"], 0, "O Presidente passou a ser eleito pela lista vencedora."],
      ["A proclamação da República Popular de Angola em 1975 ocorreu num contexto de:", ["Guerra Fria e intervenção estrangeira", "unidade total dos movimentos", "acordo com a UNITA", "neutralidade internacional"], 0, "Foi marcada pela Guerra Fria e pela intervenção cubana e sul-africana."],
    ],
    "Muito Difícil": [
      ["O «Acordo Tripartido» de Nova Iorque (1988) envolveu:", ["Angola, Cuba e África do Sul", "Angola e Portugal", "MPLA e FNLA", "ONU e SADC"], 0, "Previa a retirada cubana e a independência da Namíbia."],
      ["A «Lei Constitucional» de 1991 e a revisão de 1992 permitiram:", ["a transição para o multipartidarismo", "o regresso ao partido único", "a independência", "a federalização"], 0, "Abriram caminho às eleições de 1992."],
      ["O movimento «Revolta Activa» (1973) surgiu dentro do:", ["MPLA, criticando a liderança", "FNLA", "UNITA", "governo colonial"], 0, "Foi uma corrente interna do MPLA."],
      ["A «Guerra Fria» influenciou a luta em Angola porque:", ["os blocos apoiavam movimentos diferentes", "não houve apoio externo", "Angola era neutra", "a ONU governava o país"], 0, "EUA/África do Sul apoiavam a UNITA e FNLA; URSS/Cuba o MPLA."],
    ],
  };

  BLOCO.dados["9ª Classe"]["Geografia"] = {
    "Fácil": [
      ["A indústria transforma:", ["matérias-primas em produtos", "pessoas em trabalhadores", "solo em água", "mapas em números"], 0, "Transforma matérias-primas em bens."],
      ["A urbanização é o crescimento:", ["das cidades", "das florestas", "dos rios", "das montanhas"], 0, "Aumento da população urbana."],
      ["O comércio externo inclui:", ["importações e exportações", "apenas vendas internas", "apenas transportes", "apenas turismo"], 0, "Troca de bens com outros países."],
      ["A principal moeda de Angola é o:", ["kwanza", "dólar", "euro", "franco"], 0, "O kwanza é a moeda nacional."],
    ],
    "Médio": [
      ["A balança comercial é positiva quando:", ["as exportações superam as importações", "as importações superam as exportações", "são iguais", "não há comércio"], 0, "Saldo positivo = superavit."],
      ["A principal fonte de energia eléctrica em Angola é:", ["hídrica", "nuclear", "solar apenas", "eólica apenas"], 0, "As barragens fornecem a maior parte da electricidade."],
      ["O sector que emprega mais pessoas em Angola é o:", ["primário (agricultura)", "secundário", "terciário", "quaternário"], 0, "A agricultura familiar emprega grande parte da população."],
      ["A SADC é uma organização de:", ["cooperação regional da África Austral", "países europeus", "empresas petrolíferas", "bancos"], 0, "Comunidade para o Desenvolvimento da África Austral."],
    ],
    "Difícil": [
      ["A dependência do petróleo na economia angolana torna-a vulnerável a:", ["variações do preço internacional", "secas apenas", "sismos", "inundações"], 0, "A queda do preço reduz receitas e divisas."],
      ["A indústria ligeira em Angola concentra-se sobretudo:", ["em Luanda e arredores", "no Namibe", "no Cunene", "no Cuando Cubango"], 0, "Luanda concentra a maior parte da indústria."],
      ["O «crescimento urbano desordenado» provoca:", ["défice de habitação e saneamento", "mais emprego formal", "redução da poluição", "melhor trânsito"], 0, "Gera bairros sem infra-estruturas."],
      ["O café e o algodão foram importantes em Angola como:", ["culturas de exportação coloniais", "produtos de importação", "minérios", "fontes de energia"], 0, "Foram culturas de exportação no período colonial."],
    ],
    "Muito Difícil": [
      ["A criação do Fundo Soberano de Angola teve como objectivo:", ["poupar parte das receitas petrolíferas para as gerações futuras", "financiar campanhas", "pagar dívidas externas apenas", "comprar petróleo"], 0, "Estabiliza receitas e poupa para o futuro."],
      ["A Zona de Comércio Livre Continental Africana (AfCFTA) procura:", ["eliminar barreiras tarifárias entre países africanos", "criar uma moeda única imediata", "proibir exportações", "acabar com a SADC"], 0, "Visa ampliar o comércio intra-africano."],
      ["A «diversificação económica» em Angola significa:", ["reduzir a dependência do petróleo", "aumentar a produção petrolífera", "privatizar tudo", "importar mais"], 0, "Desenvolver agricultura, indústria e turismo."],
      ["O «índice de desenvolvimento humano» combina:", ["esperança de vida, educação e rendimento", "apenas PIB", "população e território", "exportações e importações"], 0, "São as três dimensões do IDH."],
    ],
  };

  BLOCO.dados["9ª Classe"]["Biologia"] = {
    "Fácil": [
      ["O ADN contém:", ["a informação genética", "apenas água", "apenas proteínas", "sais minerais"], 0, "O ADN guarda a informação hereditária."],
      ["Os genes transmitem-se de:", ["pais para filhos", "professor para aluno", "amigos", "nada"], 0, "A hereditariedade passa pelos gâmetas."],
      ["As doenças causadas por mosquitos incluem:", ["malária", "tuberculose", "cólera", "tétano"], 0, "A malária é transmitida pelo Anopheles."],
      ["A mitose produz células:", ["iguais à célula-mãe", "com metade dos cromossomas", "sem núcleo", "sempre diferentes"], 0, "A mitose mantém o número de cromossomas."],
    ],
    "Médio": [
      ["A meiose produz células com:", ["metade dos cromossomas", "o dobro", "o mesmo número", "sem cromossomas"], 0, "Forma gâmetas haplóides."],
      ["O genótipo Aa corresponde a um indivíduo:", ["heterozigótico", "homozigótico dominante", "homozigótico recessivo", "mutante"], 0, "Alelos diferentes: heterozigótico."],
      ["A malária é transmitida por:", ["mosquito fêmea Anopheles", "mosca tsé-tsé", "barbeiro", "caracol"], 0, "A picada do Anopheles fêmea transmite o Plasmodium."],
      ["A sífilis e a gonorreia são doenças:", ["sexualmente transmissíveis", "respiratórias", "genéticas", "nutricionais"], 0, "Transmitem-se por contacto sexual."],
      ["A tuberculose afecta sobretudo:", ["os pulmões", "os rins", "a pele", "os ossos"], 0, "É uma infecção pulmonar pelo bacilo de Koch."],
    ],
    "Difícil": [
      ["No cruzamento Aa × Aa, a proporção fenotípica esperada é:", ["3 dominantes : 1 recessivo", "1:1", "2:1", "4:0"], 0, "Quadrado de Punnett: 3/4 dominante."],
      ["Os cromossomas sexuais da mulher são:", ["XX", "XY", "YY", "XO"], 0, "A mulher tem XX; o homem XY."],
      ["O daltonismo é mais frequente nos homens porque:", ["o gene está no cromossoma X", "está no Y", "é autossómico dominante", "não é hereditário"], 0, "Homens têm só um X, manifestando o gene recessivo."],
      ["A vacinação protege porque:", ["estimula a produção de anticorpos", "mata todos os vírus do corpo", "substitui o sistema imunitário", "transmite a doença"], 0, "Cria memória imunológica."],
      ["O HIV ataca sobretudo:", ["linfócitos T auxiliares (CD4)", "glóbulos vermelhos", "plaquetas", "neurónios"], 0, "Destrói a defesa imunológica."],
    ],
    "Muito Difícil": [
      ["Uma mulher portadora de hemofilia (XᴴXʰ) e um homem saudável (XᴴY) terão:", ["50% dos filhos rapazes hemofílicos", "todas as filhas hemofílicas", "nenhum filho afectado", "só filhas afectadas"], 0, "Cada rapaz tem 50% de herdar Xʰ."],
      ["A engenharia genética permite:", ["alterar genes de organismos", "curar todas as doenças", "eliminar a reprodução", "mudar a espécie humana"], 0, "Manipula o material genético."],
      ["A resistência aos antibióticos surge por:", ["selecção de bactérias resistentes", "uso correcto de antibióticos", "vacinação", "higiene"], 0, "A selecção natural favorece bactérias resistentes."],
      ["A «cadeia de ADN» é formada por:", ["nucleótidos (bases, açúcar e fosfato)", "aminoácidos", "lípidos", "sais"], 0, "A pentose, o fosfato e a base formam o nucleótido."],
    ],
  };

  BLOCO.dados["9ª Classe"]["Química"] = {
    "Fácil": [
      ["Uma solução ácida tem pH:", ["inferior a 7", "igual a 7", "superior a 7", "igual a 14"], 0, "pH < 7 é ácido."],
      ["O papel de tornassol fica azul em meio:", ["básico", "ácido", "neutro", "gasoso"], 0, "Base torna o tornassol azul; ácido, vermelho."],
      ["A fórmula do ácido clorídrico é:", ["HCl", "H₂SO₄", "HNO₃", "NaOH"], 0, "HCl é o ácido clorídrico."],
      ["A concentração em mol/L chama-se:", ["molaridade", "densidade", "solubilidade", "massa molar"], 0, "Molaridade = n/V (L)."],
      ["O metano (CH₄) é um:", ["hidrocarboneto", "álcool", "ácido", "sal"], 0, "Só tem carbono e hidrogénio."],
    ],
    "Médio": [
      ["A reacção NaOH + HCl → NaCl + H₂O é uma:", ["neutralização", "oxidação", "combustão", "precipitação"], 0, "Ácido + base → sal + água."],
      ["Quantos moles existem em 500 mL de solução 2 mol/L?", ["1 mol", "0,5 mol", "2 mol", "4 mol"], 0, "n = M × V = 2 × 0,5 = 1 mol."],
      ["O grupo funcional dos álcoois é:", ["-OH", "-COOH", "-CHO", "-NH₂"], 0, "O grupo hidroxilo define os álcoois."],
      ["Numa oxidação, a substância:", ["perde electrões", "ganha electrões", "não muda", "perde protões"], 0, "Oxidação = perda de electrões (aumento do nº de oxidação)."],
      ["A massa molar do NaOH (Na=23, O=16, H=1) é:", ["40 g/mol", "39 g/mol", "56 g/mol", "18 g/mol"], 0, "23 + 16 + 1 = 40 g/mol."],
    ],
    "Difícil": [
      ["Quantos gramas de NaCl (M = 58,5) há em 2 mol?", ["117 g", "58,5 g", "29,25 g", "234 g"], 0, "m = n × M = 2 × 58,5 = 117 g."],
      ["O pH de uma solução 0,01 mol/L de HCl (ácido forte) é:", ["2", "1", "12", "0,01"], 0, "pH = -log(10⁻²) = 2."],
      ["Na reacção 2Al + 3Cl₂ → 2AlCl₃, o alumínio:", ["oxida-se", "reduz-se", "não varia", "é catalisador"], 0, "O Al passa de 0 a +3: perde electrões."],
      ["A combustão completa de um hidrocarboneto produz:", ["CO₂ e H₂O", "CO e H₂", "C e O₂", "H₂O apenas"], 0, "Com oxigénio suficiente forma-se dióxido de carbono e água."],
      ["A solubilidade dos gases em água, com o aumento da temperatura:", ["diminui", "aumenta", "não varia", "duplica"], 0, "O calor reduz a solubilidade dos gases."],
    ],
    "Muito Difícil": [
      ["Qual volume de solução 0,5 mol/L contém 0,25 mol de soluto?", ["0,5 L", "2 L", "0,125 L", "1 L"], 0, "V = n/M = 0,25/0,5 = 0,5 L."],
      ["O número de oxidação do enxofre em H₂SO₄ é:", ["+6", "+4", "+2", "-2"], 0, "2(+1) + S + 4(-2) = 0 → S = +6."],
      ["O etanol (C₂H₅OH) pode ser obtido por:", ["fermentação de açúcares", "destilação do petróleo", "electrólise da água", "combustão do metano"], 0, "As leveduras convertem açúcar em etanol."],
      ["Se 4 g de hidrogénio reagem com 32 g de oxigénio, forma-se água até ao limite. A massa de água obtida é:", ["36 g", "32 g", "4 g", "28 g"], 0, "Conservação da massa: 4 + 32 = 36 g (2H₂ + O₂ → 2H₂O)."],
      ["Uma solução tampão resiste a variações de pH porque:", ["contém um par ácido/base conjugado", "tem pH 7 sempre", "não tem água", "é saturada"], 0, "Neutraliza pequenas adições de ácido ou base."],
    ],
  };

  BLOCO.dados["9ª Classe"]["Física"] = {
    "Fácil": [
      ["A unidade de frequência é o:", ["hertz (Hz)", "metro (m)", "watt (W)", "newton (N)"], 0, "Hz = vibrações por segundo."],
      ["A luz propaga-se em linha recta e a sua velocidade no vácuo é cerca de:", ["300 000 km/s", "300 km/s", "3 000 km/s", "30 000 km/s"], 0, "≈ 3 × 10⁸ m/s."],
      ["O som propaga-se:", ["em meios materiais", "no vácuo", "só em sólidos", "só na água"], 0, "Precisa de um meio material."],
      ["A reflexão da luz ocorre quando ela:", ["muda de direcção ao bater numa superfície", "é absorvida", "atravessa o vácuo", "muda de cor"], 0, "O raio volta ao meio de origem."],
      ["A lei de Ohm é:", ["U = R·I", "U = R/I", "I = U·R", "R = U·I"], 0, "Tensão = resistência × corrente."],
    ],
    "Médio": [
      ["Um corpo em movimento rectilíneo uniforme tem aceleração:", ["nula", "constante e positiva", "variável", "máxima"], 0, "A velocidade não varia, logo a = 0."],
      ["A imagem formada por um espelho plano é:", ["virtual, direita e do mesmo tamanho", "real e invertida", "maior", "sempre desfocada"], 0, "É simétrica em relação ao espelho."],
      ["A refracção acontece quando a luz passa de um meio para outro e:", ["muda de velocidade e direcção", "muda de cor", "para", "não muda nada"], 0, "A mudança de velocidade provoca desvio."],
      ["Uma onda com frequência 50 Hz e comprimento de onda 4 m tem velocidade:", ["200 m/s", "12,5 m/s", "54 m/s", "0,08 m/s"], 0, "v = f × λ = 50 × 4 = 200 m/s."],
      ["A unidade de carga eléctrica é o:", ["coulomb (C)", "ampere (A)", "volt (V)", "ohm (Ω)"], 0, "O coulomb mede carga."],
    ],
    "Difícil": [
      ["Um carro passa de 10 m/s a 30 m/s em 5 s. A aceleração é:", ["4 m/s²", "2 m/s²", "8 m/s²", "20 m/s²"], 0, "a = (30-10)/5 = 4 m/s²."],
      ["A distância percorrida em 10 s a 72 km/h é:", ["200 m", "72 m", "20 m", "720 m"], 0, "72 km/h = 20 m/s; d = 20 × 10 = 200 m."],
      ["Um objecto é colocado a 20 cm de um espelho côncavo de distância focal 10 cm: a imagem forma-se a:", ["20 cm", "10 cm", "40 cm", "infinito"], 0, "1/f = 1/do + 1/di → 1/10 = 1/20 + 1/di → di = 20 cm."],
      ["O som não se propaga no vácuo porque:", ["não há partículas para transmitir a vibração", "é demasiado forte", "a luz o impede", "a frequência é alta"], 0, "O som é uma onda mecânica."],
      ["A força electromotriz de uma pilha é medida em:", ["volt", "ampere", "watt", "joule"], 0, "A f.e.m. é uma tensão, em volts."],
    ],
    "Muito Difícil": [
      ["Um corpo em queda livre (g = 10 m/s²) após 3 s tem velocidade:", ["30 m/s", "10 m/s", "3 m/s", "90 m/s"], 0, "v = g·t = 10 × 3 = 30 m/s."],
      ["A distância percorrida em queda livre durante 3 s é:", ["45 m", "30 m", "90 m", "15 m"], 0, "d = ½ g t² = 0,5 × 10 × 9 = 45 m."],
      ["Numa onda estacionária, a distância entre dois nós consecutivos é:", ["λ/2", "λ", "2λ", "λ/4"], 0, "Meio comprimento de onda."],
      ["O índice de refracção do vidro é 1,5. A velocidade da luz no vidro é aproximadamente:", ["2 × 10⁸ m/s", "3 × 10⁸ m/s", "4,5 × 10⁸ m/s", "1,5 × 10⁸ m/s"], 0, "v = c/n = 3×10⁸/1,5 = 2×10⁸ m/s."],
      ["A potência de uma lâmpada percorrida por 0,5 A a 220 V é:", ["110 W", "440 W", "55 W", "220 W"], 0, "P = U × I = 220 × 0,5 = 110 W."],
    ],
  };

  BLOCO.dados["9ª Classe"]["Inglês"] = {
    "Fácil": [
      ["Complete: «I have ___ my homework.»", ["done", "did", "do", "doing"], 0, "Present perfect: have + past participle."],
      ["What is the past participle of «write»?", ["written", "wrote", "writed", "writing"], 0, "Write → wrote → written."],
      ["Complete: «She ___ to London last year.»", ["went", "has gone", "goes", "going"], 0, "Com «last year» usa-se past simple."],
      ["What does «borrow» mean?", ["pedir emprestado", "emprestar", "comprar", "vender"], 0, "Borrow = pedir emprestado; lend = emprestar."],
    ],
    "Médio": [
      ["Complete: «I have lived here ___ 2010.»", ["since", "for", "ago", "during"], 0, "Since + ponto no tempo."],
      ["Choose the passive: «They will build a school.»", ["A school will be built.", "A school will build.", "A school is built.", "A school built."], 0, "Futuro passivo: will be + particípio."],
      ["Complete: «If I were rich, I ___ travel.»", ["would", "will", "would have", "did"], 0, "Segundo condicional: would + verbo."],
      ["Choose the relative pronoun: «The man ___ lives here is a doctor.»", ["who", "which", "whose", "whom"], 0, "Who para pessoas (sujeito)."],
      ["Complete: «She asked me where I ___ from.»", ["came", "come", "coming", "comes"], 0, "Reported speech recua o tempo verbal."],
    ],
    "Difícil": [
      ["Complete: «I wish I ___ more time yesterday.»", ["had had", "have", "had", "would have"], 0, "Wish sobre o passado: had + particípio."],
      ["Choose the correct form: «He is used to ___ early.»", ["getting up", "get up", "got up", "gets up"], 0, "Be used to + gerúndio."],
      ["Complete: «The report ___ by the manager yesterday.»", ["was written", "wrote", "has wrote", "is writing"], 0, "Passiva no past simple: was + particípio."],
      ["Which sentence uses a third conditional?", ["If I had studied, I would have passed.", "If I study, I pass.", "If I studied, I would pass.", "I will study."], 0, "Terceiro condicional: had + would have + particípio."],
    ],
    "Muito Difícil": [
      ["Complete: «No sooner ___ the door than the phone rang.»", ["had I opened", "I had opened", "did I opened", "I opened"], 0, "Inversão depois de «no sooner»."],
      ["Choose the correct causative: «I ___ my car repaired yesterday.»", ["had", "did", "made", "have had"], 0, "Have something done = mandar fazer."],
      ["Complete: «It is high time we ___ .»", ["left", "leave", "will leave", "leaving"], 0, "It is high time + past simple (subjuntivo)."],
      ["Which is correct?", ["Despite the rain, we went out.", "Despite of the rain, we went out.", "Despite it rained, we went out.", "Despite raining, we went out."], 0, "Despite + nome/gerúndio (sem «of»)."],
    ],
  };

  BLOCO.dados["9ª Classe"]["Educação Física"] = {
    "Fácil": [
      ["O futebol joga-se em duas partes de:", ["45 minutos", "40 minutos", "50 minutos", "60 minutos"], 0, "Duas partes de 45 minutos."],
      ["O aquecimento específico inclui:", ["movimentos da modalidade a praticar", "apenas corrida lenta", "halterofilismo", "natação"], 0, "Prepara os grupos musculares usados."],
      ["A hidratação durante o exercício é:", ["importante", "dispensável", "proibida", "só no fim"], 0, "Evita desidratação e queda de rendimento."],
      ["O árbitro tem a função de:", ["fazer cumprir as regras", "jogar", "treinar", "vender bilhetes"], 0, "Garante o cumprimento das regras."],
    ],
    "Médio": [
      ["A resistência anaeróbia é solicitada em esforços de:", ["curta duração e alta intensidade", "longa duração e baixa intensidade", "repouso", "aquecimento ligeiro"], 0, "Ex.: 400 m, sprint repetido."],
      ["A flexibilidade deve ser treinada:", ["com regularidade e sem dor", "só em competição", "com cargas máximas", "uma vez por ano"], 0, "Alongamentos regulares e progressivos."],
      ["A técnica correcta no lançamento de peso exige:", ["coordenação de pernas, tronco e braço", "apenas força de braço", "corrida longa", "salto"], 0, "A técnica potencia a força."],
      ["A recuperação entre séries serve para:", ["restaurar energia e reduzir fadiga", "aumentar a fadiga", "perder massa", "aquecer"], 0, "Permite manter a qualidade do treino."],
    ],
    "Difícil": [
      ["O VO2 máx. é um indicador de:", ["potência aeróbia", "força máxima", "flexibilidade", "velocidade de reacção"], 0, "Reflecte a capacidade de consumo de oxigénio."],
      ["A «periodização» do treino organiza:", ["ciclos de carga e recuperação", "apenas aquecimentos", "as refeições", "o calendário escolar"], 0, "Micro, meso e macrociclos."],
      ["A avaliação da composição corporal inclui:", ["IMC e pregas cutâneas", "apenas peso", "apenas altura", "apenas idade"], 0, "Mede massa gorda e magra."],
      ["O «overtraining» manifesta-se por:", ["queda de rendimento e fadiga persistente", "melhoria rápida", "aumento de energia", "sono profundo"], 0, "Exige descanso e ajuste da carga."],
    ],
    "Muito Difícil": [
      ["A via anaeróbia aláctica é predominante em esforços até:", ["10 segundos", "2 minutos", "10 minutos", "30 minutos"], 0, "Usa ATP-CP em esforços muito curtos."],
      ["A «pliometria» desenvolve sobretudo:", ["potência e força explosiva", "resistência aeróbia", "flexibilidade", "coordenação fina"], 0, "Usa ciclos alongamento-encurtamento."],
      ["O limiar láctico corresponde ao ponto em que:", ["a produção de lactato excede a remoção", "a frequência cardíaca é mínima", "o atleta pára", "a gordura é a única fonte"], 0, "Acima dele o esforço não é sustentável."],
      ["A supercompensação justifica:", ["a alternância entre carga e descanso", "treinar todos os dias sem descanso", "nunca aumentar carga", "só treinar força"], 0, "O corpo recupera acima do nível inicial."],
    ],
  };

  BLOCO.dados["9ª Classe"]["Educação Moral e Cívica"] = {
    "Fácil": [
      ["A ONU foi criada em:", ["1945", "1919", "1960", "1975"], 0, "Após a II Guerra Mundial."],
      ["Os direitos da criança incluem:", ["educação e protecção", "trabalho infantil", "castigos físicos", "discriminação"], 0, "A Convenção de 1989 protege a criança."],
      ["A paz social depende de:", ["justiça e diálogo", "violência", "discriminação", "corrupção"], 0, "Justiça e diálogo constroem convivência."],
      ["Pagar impostos é:", ["um dever do cidadão", "uma escolha", "um privilégio", "proibido"], 0, "Financia serviços públicos."],
    ],
    "Médio": [
      ["O Tribunal Constitucional verifica:", ["a constitucionalidade das leis", "os resultados desportivos", "as contas das empresas", "a meteorologia"], 0, "Garante a supremacia da Constituição."],
      ["A liberdade de reunião permite:", ["reunir pacificamente", "ocupar casas", "impedir o trânsito sempre", "não cumprir a lei"], 0, "É um direito, com limites legais."],
      ["A corrupção afecta o desenvolvimento porque:", ["desvia recursos públicos", "aumenta a produção", "melhora as escolas", "cria empregos"], 0, "Retira recursos ao bem comum."],
      ["A igualdade de género significa:", ["iguais direitos e oportunidades", "superioridade de um género", "funções fixas por género", "diferenças salariais obrigatórias"], 0, "Igualdade de direitos e oportunidades."],
    ],
    "Difícil": [
      ["A «accountability» (responsabilização) exige que os governantes:", ["prestem contas das suas decisões", "não expliquem nada", "sejam eleitos vitaliciamente", "não tenham deveres"], 0, "Transparência e prestação de contas."],
      ["O «Estado de Direito» exige que:", ["todos, incluindo governantes, cumpram a lei", "só os cidadãos cumpram", "a lei seja secreta", "não existam tribunais"], 0, "Ninguém está acima da lei."],
      ["A participação eleitoral é importante porque:", ["legitima os governos e a democracia", "aumenta o turismo", "reduz impostos", "substitui o parlamento"], 0, "Dá legitimidade democrática."],
      ["Os Objectivos de Desenvolvimento Sustentável (ODS) são:", ["17 metas globais da ONU", "leis nacionais", "um partido", "um imposto"], 0, "Agenda 2030 com 17 ODS."],
    ],
    "Muito Difícil": [
      ["A «separação de poderes» evita:", ["a concentração do poder e o abuso", "a existência de leis", "as eleições", "a justiça"], 0, "Equilibra e fiscaliza o poder."],
      ["A «sociedade civil» inclui:", ["associações, ONG e movimentos sociais", "apenas o governo", "apenas empresas", "apenas partidos"], 0, "Organizações não estatais de participação."],
      ["Os direitos humanos são indivisíveis, o que significa que:", ["não se podem separar uns dos outros", "só alguns importam", "dependem da nacionalidade", "são opcionais"], 0, "Formam um todo coerente."],
      ["A «Justiça Restaurativa» procura:", ["reparar o dano e restaurar relações", "apenas punir", "ignorar a vítima", "aumentar penas"], 0, "Foca a reparação e a responsabilização."],
    ],
  };

  BLOCO.dados["9ª Classe"]["Educação Musical"] = {
    "Fácil": [
      ["Uma oitava tem:", ["12 semitons", "7 semitons", "5 semitons", "24 semitons"], 0, "Doze semitons formam a oitava."],
      ["O instrumento do músico angolano «mestre» da marimba é de:", ["percussão", "sopro", "cordas", "electrónico"], 0, "A marimba é um instrumento de percussão."],
      ["A dinâmica «piano» significa:", ["som suave", "som forte", "rápido", "lento"], 0, "Piano = suave; forte = intenso."],
      ["O andamento «allegro» significa:", ["rápido", "lento", "moderado", "muito lento"], 0, "Allegro = rápido e animado."],
    ],
    "Médio": [
      ["Uma escala maior tem os intervalos:", ["tom, tom, semitom, tom, tom, tom, semitom", "só tons", "só semitons", "tom, semitom, tom, semitom"], 0, "Estrutura da escala maior."],
      ["Um acorde de sétima é formado por:", ["4 notas", "3 notas", "2 notas", "5 notas"], 0, "Tríade + sétima."],
      ["O «semba» e a «kizomba» são:", ["géneros musicais angolanos", "instrumentos", "danças europeias", "escalas"], 0, "São géneros musicais nacionais."],
      ["A clave de sol serve para:", ["indicar a altura das notas no pentagrama", "marcar o tempo", "medir a intensidade", "afinar"], 0, "Define a posição das notas agudas."],
    ],
    "Difícil": [
      ["A cadência deceptiva é:", ["V-VI", "V-I", "IV-V", "I-V"], 0, "Termina na submediante em vez da tónica."],
      ["Um intervalo diminuto é:", ["um semitom menor que o menor", "maior que o justo", "igual ao justo", "sempre consonante"], 0, "Reduzido um semitom em relação ao menor/justo."],
      ["A forma «rondó» caracteriza-se por:", ["refrão que alterna com episódios (ABACA)", "apenas uma secção", "duas secções", "improviso livre"], 0, "Alternância do tema principal."],
      ["O contraponto imitativo é típico de:", ["fuga e invenção barrocas", "canção popular", "rock", "rap"], 0, "Vozes imitam o tema."],
    ],
    "Muito Difícil": [
      ["A modulação para a dominante em dó maior vai para:", ["sol maior", "fá maior", "lá menor", "ré menor"], 0, "Dominante de dó é sol."],
      ["Um acorde diminuto é formado por:", ["duas 3ªs menores sobrepostas", "duas 3ªs maiores", "3ª maior e 5ª justa", "apenas 2 notas"], 0, "Tónica, 3ª menor e 5ª diminuta."],
      ["O «baixo Alberti» é um padrão de:", ["acompanhamento arpejado", "melodia", "percussão", "dinâmica"], 0, "Arpejos quebrados no acompanhamento."],
      ["A «enarmonia» ocorre quando:", ["notas de nomes diferentes têm o mesmo som", "há repetição", "muda o andamento", "muda a clave"], 0, "Ex.: dó♯ e ré♭."],
    ],
  };

  BLOCO.dados["9ª Classe"]["Educação Visual e Plástica"] = {
    "Fácil": [
      ["O Renascimento valorizou:", ["o humanismo e a perspectiva", "a arte abstracta", "o cubismo", "o graffiti"], 0, "Retomou a herança clássica e a perspectiva."],
      ["A escultura é uma arte:", ["tridimensional", "bidimensional", "sonora", "digital"], 0, "Tem volume e ocupa espaço."],
      ["Um cartaz publicitário usa sobretudo:", ["imagem e texto", "apenas texto", "apenas som", "apenas números"], 0, "Comunica visualmente."],
      ["O «croqui» é:", ["um esboço rápido", "uma escultura", "uma impressão", "uma moldura"], 0, "Registo rápido de uma ideia."],
    ],
    "Médio": [
      ["O Cubismo caracteriza-se por:", ["decomposição geométrica das formas", "realismo fotográfico", "cores suaves", "perspectiva clássica"], 0, "Picasso e Braque decompõem a forma."],
      ["A serigrafia é uma técnica de:", ["impressão", "escultura", "pintura a óleo", "fotografia"], 0, "Impressão através de tela."],
      ["O «layout» de uma página preocupa-se com:", ["organização dos elementos visuais", "apenas a cor", "o som", "as medidas"], 0, "Distribui texto, imagem e espaço."],
      ["As cores neutras são:", ["preto, branco e cinzentos", "vermelho e azul", "verde e amarelo", "laranja e violeta"], 0, "Não se classificam como quentes ou frias."],
    ],
    "Difícil": [
      ["O «Impressionismo» valorizou:", ["luz e cor captadas no momento", "contornos rigorosos", "temas mitológicos", "perspectiva matemática"], 0, "Pintura ao ar livre com pincelada solta."],
      ["A técnica do «fresco» aplica a pintura sobre:", ["argamassa húmida", "tela seca", "madeira envernizada", "vidro"], 0, "A cor fixa-se ao secar a cal."],
      ["O «ponto de fuga» numa perspectiva cónica situa-se:", ["na linha do horizonte", "no canto inferior", "fora do quadro", "no centro do objecto"], 0, "Convergência das linhas paralelas."],
      ["O «design gráfico» preocupa-se sobretudo com:", ["comunicação visual funcional", "apenas estética", "escultura", "arquitectura"], 0, "Resolve problemas de comunicação."],
    ],
    "Muito Difícil": [
      ["O «ready-made» de Marcel Duchamp questiona:", ["o conceito de obra de arte", "a técnica da pintura", "a cor", "a perspectiva"], 0, "Objectos comuns elevados a arte."],
      ["A «Gestalt» estuda:", ["a percepção das formas", "a química das tintas", "a música", "a arquitectura"], 0, "Leis de proximidade, semelhança, fecho."],
      ["O «Barroco» caracteriza-se por:", ["movimento, contraste e dramaticidade", "simetria rígida", "sobriedade total", "linhas geométricas puras"], 0, "Tensão e claro-escuro marcados."],
      ["A «op art» explora:", ["ilusão de movimento óptico", "pintura a óleo clássica", "escultura em mármore", "fotografia documental"], 0, "Cria efeitos visuais com padrões."],
    ],
  };

  BLOCO.dados["9ª Classe"]["Educação Laboral"] = {
    "Fácil": [
      ["Um projecto de trabalho começa por:", ["planificar as etapas", "comprar material", "pintar", "vender"], 0, "Planificar evita erros e desperdício."],
      ["O multímetro serve para medir:", ["tensão, corrente e resistência", "comprimentos", "peso", "temperatura"], 0, "É um instrumento eléctrico versátil."],
      ["A protecção auditiva é necessária em:", ["ambientes ruidosos", "salas de aula silenciosas", "bibliotecas", "jardins"], 0, "Evita perda auditiva."],
      ["A horta deve ser regada:", ["com regularidade e nas horas frescas", "só uma vez por mês", "ao meio-dia quente", "nunca"], 0, "Reduz evaporação."],
    ],
    "Médio": [
      ["Um orçamento de obra inclui:", ["materiais, mão-de-obra e prazos", "apenas materiais", "apenas lucro", "apenas desenhos"], 0, "Custo total do projecto."],
      ["A ligação em série de lâmpadas faz com que, ao fundir uma:", ["todas se apaguem", "as outras fiquem iguais", "aumente a luz", "haja curto-circuito"], 0, "O circuito fica interrompido."],
      ["A sementeira em viveiro serve para:", ["proteger as plântulas no início", "colher mais rápido", "usar menos água sempre", "evitar o sol"], 0, "Controla condições iniciais."],
      ["A costura de um bainha exige:", ["ponto regular e linha adequada", "ponto largo", "linha grossa sempre", "máquina desregulada"], 0, "Regularidade dá acabamento."],
    ],
    "Difícil": [
      ["O dimensionamento de um cabo eléctrico depende de:", ["corrente e distância", "apenas a cor", "apenas o preço", "o tipo de tomada"], 0, "Evita aquecimento excessivo e quedas de tensão."],
      ["A «ferramenta de corte» deve ser afiada porque:", ["reduz o esforço e o risco de acidente", "aumenta o peso", "aquece mais", "é mais bonita"], 0, "Ferramenta cega desliza e provoca acidentes."],
      ["Na agricultura, a análise de solo serve para:", ["determinar correcções e fertilizantes", "medir a chuva", "escolher a semente", "pintar a estufa"], 0, "Indica pH e nutrientes."],
      ["Um projecto sustentável deve considerar:", ["impacto ambiental, custo e durabilidade", "apenas o lucro", "apenas a estética", "apenas a rapidez"], 0, "Equilíbrio entre economia e ambiente."],
    ],
    "Muito Difícil": [
      ["Numa instalação, o condutor neutro e o de protecção não devem ser ligados juntos porque:", ["anula a função do diferencial", "aumenta a tensão", "reduz a corrente", "aquece menos"], 0, "Compromete a protecção contra fugas."],
      ["A «pegada ecológica» mede:", ["a área necessária para sustentar um estilo de vida", "o peso dos resíduos", "a chuva anual", "o consumo de luz"], 0, "Relaciona consumo e recursos."],
      ["A manutenção preventiva de máquinas serve para:", ["evitar avarias e prolongar a vida útil", "aumentar o consumo", "reparar só quando avariam", "substituir tudo"], 0, "Intervém antes da falha."],
      ["No corte com serra circular, o «coice» (kickback) previne-se com:", ["uso de guias e protecção adequada", "cortar mais depressa", "retirar o resguardo", "mãos perto da lâmina"], 0, "Guias e resguardo reduzem o risco."],
    ],
  };

  BLOCO.dados["9ª Classe"]["Informática"] = {
    "Fácil": [
      ["Uma rede de computadores serve para:", ["partilhar recursos e informação", "aumentar a memória", "imprimir mais", "carregar baterias"], 0, "Liga dispositivos para comunicar."],
      ["Uma folha de cálculo organiza dados em:", ["linhas e colunas", "parágrafos", "diapositivos", "pastas"], 0, "A grelha permite cálculos."],
      ["O «Wi-Fi» é uma tecnologia de:", ["rede sem fios", "impressão", "armazenamento", "vídeo"], 0, "Liga dispositivos sem cabos."],
      ["Um vírus informático é:", ["software malicioso", "um componente físico", "um tipo de rato", "uma impressora"], 0, "Prejudica o sistema."],
    ],
    "Médio": [
      ["A função SOMA no Excel soma:", ["um intervalo de células", "apenas duas células", "texto", "imagens"], 0, "=SOMA(A1:A10)."],
      ["Um endereço IP identifica:", ["um dispositivo numa rede", "uma impressora apenas", "um vírus", "uma pasta"], 0, "É o identificador na rede."],
      ["O «email» é usado para:", ["trocar mensagens electrónicas", "imprimir", "digitalizar", "formatar discos"], 0, "Comunicação assíncrona."],
      ["Uma «pasta partilhada» permite:", ["acesso por vários utilizadores", "apagar tudo", "acelerar a CPU", "aumentar a RAM"], 0, "Colaboração em rede."],
    ],
    "Difícil": [
      ["A «computação em nuvem» permite:", ["aceder a serviços pela Internet", "trabalhar sem energia", "dispensar software", "eliminar redes"], 0, "Recursos remotos sob procura."],
      ["Um «firewall» filtra:", ["tráfego de rede", "a impressão", "os ficheiros de texto", "a bateria"], 0, "Controla ligações permitidas."],
      ["O «backup diferencial» guarda:", ["alterações desde o último backup completo", "todos os dados", "apenas o sistema", "nada"], 0, "Mais rápido que o completo."],
      ["A «assinatura digital» garante:", ["autenticidade e integridade", "velocidade da rede", "mais memória", "cores no ecrã"], 0, "Usa criptografia assimétrica."],
    ],
    "Muito Difícil": [
      ["Um algoritmo com ciclo «para» repete instruções:", ["um número definido de vezes", "sempre", "nunca", "só se houver erro"], 0, "Ciclo determinado."],
      ["A «normalização» de bases de dados reduz:", ["redundância de dados", "a segurança", "a velocidade", "o número de tabelas"], 0, "Evita repetições e anomalias."],
      ["O «phishing» pode ser detectado por:", ["domínios estranhos e erros no texto", "cores do site", "número de imagens", "velocidade da net"], 0, "Sinais de imitação e urgência."],
      ["A «hash» de um ficheiro serve para:", ["verificar a integridade", "comprimir vídeos", "aumentar a RAM", "instalar programas"], 0, "Qualquer alteração muda o hash."],
    ],
  };

  /* ============ ACRESCENTOS — 7ª CLASSE (formação geral) =============== */

  (function () {
    var D = BLOCO.dados["7ª Classe"];
    function mais(disc, niv, arr) {
      D[disc] = D[disc] || {};
      D[disc][niv] = (D[disc][niv] || []).concat(arr);
    }

    mais("Educação Física", "Fácil", [
      ["Quantos tempos tem um jogo oficial de basquetebol?", ["4", "2", "3", "5"], 0, "São quatro períodos de 10 minutos (FIBA)."],
      ["O guarda-redes pode usar as mãos dentro da sua área?", ["Sim, dentro da área", "Nunca", "Só fora da área", "Só nos penáltis"], 0, "Dentro da área o guarda-redes pode agarrar a bola."],
      ["O estilo de natação mais rápido é o:", ["crawl", "bruços", "costas", "mariposa"], 0, "O crawl (livres) é o mais rápido."],
    ]);
    mais("Educação Física", "Médio", [
      ["O fora-de-jogo acontece quando o atacante recebe a bola:", ["adiantado em relação ao último defensor no momento do passe", "atrás do último defensor", "dentro da sua área", "após um canto"], 0, "É avaliado no momento do passe."],
      ["No voleibol, quantos toques a equipa pode dar antes de devolver a bola?", ["3", "2", "4", "1"], 0, "Três toques (o bloco não conta)."],
      ["O teste de sentar e alcançar avalia:", ["flexibilidade", "força", "velocidade", "resistência"], 0, "Mede a flexibilidade da cintura e isquiotibiais."],
    ]);
    mais("Educação Física", "Difícil", [
      ["No andebol, quantos passos pode dar o jogador com a bola sem driblar?", ["3", "2", "4", "5"], 0, "Até três passos; depois tem de driblar, passar ou rematar."],
      ["Um aquecimento completo deve incluir:", ["parte geral, alongamentos e parte específica", "apenas corrida", "apenas alongamentos", "apenas alongamentos estáticos longos"], 0, "Geral → mobilidade → específico."],
      ["A frequência cardíaca máxima estima-se por:", ["220 menos a idade", "200 menos a idade", "180 mais a idade", "a idade vezes 2"], 0, "Fórmula simples: FCmáx ≈ 220 - idade."],
      ["Nas estafetas 4×100 m, o testemunho deve ser passado:", ["dentro da zona de transmissão", "em qualquer ponto", "só no fim da pista", "fora da pista"], 0, "Fora da zona é desclassificação."],
    ]);
    mais("Educação Física", "Muito Difícil", [
      ["O VO₂ máximo exprime-se habitualmente em:", ["ml/kg/min", "km/h", "batimentos por minuto", "kg/m²"], 0, "Mililitros de oxigénio por quilo por minuto."],
      ["A via anaeróbia aláctica usa sobretudo:", ["fosfocreatina", "glicose sanguínea", "ácidos gordos", "lactato"], 0, "ATP-CP em esforços até ~10 s."],
      ["A recuperação cardíaca é melhor quando, após 1 minuto de repouso, a FC desce:", ["20 batimentos ou mais", "menos de 5", "não desce", "aumenta"], 0, "Quanto maior a descida, melhor a condição aeróbia."],
      ["O teste de Wingate avalia:", ["potência anaeróbia", "flexibilidade", "resistência aeróbia", "coordenação"], 0, "30 s de esforço máximo em cicloergómetro."],
      ["A regra dos 24 segundos no basquetebol obriga a equipa a:", ["rematar ao cesto nesse tempo", "passar a bola", "pedir falta", "substituir jogadores"], 0, "Evita posse passiva da bola."],
    ]);

    mais("Educação Moral e Cívica", "Fácil", [
      ["A bandeira nacional de Angola tem as cores:", ["vermelho, preto e amarelo", "verde e branco", "azul e branco", "vermelho e verde"], 0, "Vermelho, preto e amarelo, com o emblema ao centro."],
      ["Ajudar um colega em dificuldade é um acto de:", ["solidariedade", "inveja", "orgulho", "indiferença"], 0, "A solidariedade une a comunidade."],
      ["Chegar a horas à escola demonstra:", ["responsabilidade", "preguiça", "medo", "vaidade"], 0, "A pontualidade é um sinal de respeito."],
    ]);
    mais("Educação Moral e Cívica", "Médio", [
      ["O hino nacional deve ser ouvido:", ["de pé e em silêncio", "sentado a conversar", "a correr", "sem atenção"], 0, "É uma marca de respeito pelos símbolos nacionais."],
      ["A escola é um espaço onde se aprende a:", ["conviver e respeitar regras", "evitar colegas", "não cumprir horários", "destruir materiais"], 0, "A escola forma cidadãos."],
      ["A preservação do ambiente é responsabilidade:", ["de todos", "só do governo", "só das empresas", "só dos professores"], 0, "Cada cidadão contribui para o ambiente."],
    ]);
    mais("Educação Moral e Cívica", "Difícil", [
      ["A liberdade individual termina quando:", ["começa a liberdade dos outros", "o Estado decide", "há eleições", "há escolas"], 0, "Os direitos de cada um limitam-se pelos dos outros."],
      ["O termo «bem comum» refere-se a:", ["condições que beneficiam toda a comunidade", "propriedade privada", "lucro das empresas", "interesses partidários"], 0, "É o que serve ao conjunto da sociedade."],
      ["A participação em associações de estudantes desenvolve:", ["liderança e cidadania activa", "obediência cega", "individualismo", "isolamento"], 0, "Pratica democracia e trabalho em equipa."],
      ["A denúncia de actos de corrupção deve ser feita:", ["pelos canais legais competentes", "em redes sociais apenas", "através de violência", "por boatos"], 0, "Os canais formais protegem o denunciante e o processo."],
    ]);
    mais("Educação Moral e Cívica", "Muito Difícil", [
      ["A «igualdade perante a lei» significa que:", ["todos são tratados do mesmo modo pela lei", "só alguns têm direitos", "a lei depende da riqueza", "os juízes decidem por simpatia"], 0, "Ninguém está acima da lei nem abaixo dela."],
      ["Os deveres do Estado incluem:", ["garantir direitos, segurança e serviços essenciais", "aumentar impostos sem retorno", "limitar a liberdade de imprensa", "escolher empregos"], 0, "O Estado existe para servir os cidadãos."],
      ["A «cidadania digital» implica:", ["usar a Internet com responsabilidade e respeito", "partilhar tudo", "criar perfis falsos", "ignorar a privacidade"], 0, "Direitos e deveres também no espaço digital."],
      ["A discriminação positiva (acções afirmativas) procura:", ["corrigir desigualdades históricas", "beneficiar sempre os mesmos", "eliminar concursos", "reduzir direitos"], 0, "Tenta compensar desvantagens estruturais."],
      ["O «pluralismo» político significa:", ["existência legal de várias opiniões e partidos", "um só partido", "proibição de críticas", "governo militar"], 0, "É base da democracia moderna."],
    ]);

    mais("Educação Musical", "Fácil", [
      ["O compasso 2/4 tem:", ["2 tempos", "4 tempos", "3 tempos", "1 tempo"], 0, "Dois tempos por compasso."],
      ["O silêncio que vale o mesmo que uma semínima é a:", ["pausa", "colcheia", "semibreve", "mínima"], 0, "A pausa de semínima vale um tempo."],
      ["A música tradicional angolana inclui:", ["semba, kuduro e kizomba", "ópera e sinfonia", "fado e samba", "jazz e blues"], 0, "São géneros nacionais."],
    ]);
    mais("Educação Musical", "Médio", [
      ["A mínima vale:", ["2 tempos", "1 tempo", "4 tempos", "meio tempo"], 0, "A mínima vale duas semínimas."],
      ["Um dueto é uma formação de:", ["2 intérpretes", "3 intérpretes", "4 intérpretes", "1 intérprete"], 0, "Dueto = duas vozes ou instrumentos."],
      ["A indicação «crescendo» significa:", ["aumentar gradualmente a intensidade", "diminuir o som", "acelerar", "parar"], 0, "Crescendo = som cada vez mais forte."],
    ]);
    mais("Educação Musical", "Difícil", [
      ["A escala de ré maior tem:", ["dois sustenidos (fá#, dó#)", "um sustenido", "três bemóis", "nenhum acidente"], 0, "Ré maior tem fá# e dó#."],
      ["O intervalo de 5ª justa tem:", ["7 semitons", "5 semitons", "12 semitons", "4 semitons"], 0, "Ex.: dó a sol."],
      ["A forma binária é representada por:", ["A-B", "A-B-A", "A-A-A", "A-B-A-C-A"], 0, "Duas secções contrastantes."],
      ["O «andamento» indica:", ["a velocidade da execução", "a altura das notas", "a intensidade", "o timbre"], 0, "Ex.: adagio, allegro, presto."],
    ]);
    mais("Educação Musical", "Muito Difícil", [
      ["A tonalidade relativa menor de dó maior é:", ["lá menor", "ré menor", "sol menor", "mi menor"], 0, "Partilham a mesma armadura sem acidentes."],
      ["Um acorde de sétima dominante é formado por:", ["tríade maior + 7ª menor", "tríade menor + 7ª maior", "tríade diminuta + 6ª", "duas quintas"], 0, "Ex.: sol-si-ré-fá."],
      ["A «fuga» é uma forma baseada em:", ["imitação contrapontística do tema", "improviso livre", "variação de dinâmica", "ostinato rítmico"], 0, "O sujeito é imitado por várias vozes."],
      ["O «rubato» significa:", ["liberdade expressiva no tempo", "manter o tempo rígido", "tocar mais forte", "mudar de tonalidade"], 0, "Rouba e devolve tempo por expressividade."],
      ["Um compasso composto tem o numerador:", ["6, 9 ou 12", "2, 3 ou 4", "5 ou 7", "sempre 4"], 0, "Os compostos dividem-se em três."],
    ]);

    mais("Educação Visual e Plástica", "Fácil", [
      ["O lápis de grafite serve para:", ["desenhar", "esculpir", "colar", "pintar a óleo"], 0, "É o material básico do desenho."],
      ["A forma geométrica com três lados é o:", ["triângulo", "quadrado", "círculo", "losango"], 0, "Triângulo tem três lados e três ângulos."],
      ["O pincel é uma ferramenta de:", ["pintura", "escultura", "gravura", "fotografia"], 0, "Aplica tinta na superfície."],
    ]);
    mais("Educação Visual e Plástica", "Médio", [
      ["A cor resulta da mistura de pigmentos, enquanto a luz se decompõe em:", ["cores do espectro", "preto e branco", "apenas azul", "tons de cinza"], 0, "O prisma decompõe a luz branca no espectro."],
      ["O espaço negativo numa composição é:", ["o vazio entre as formas", "a cor de fundo apenas", "a moldura", "a assinatura"], 0, "É tão importante como as formas."],
      ["A técnica mista combina:", ["vários materiais na mesma obra", "só tinta", "só papel", "só pedra"], 0, "Ex.: tinta e colagem."],
      ["A linha do horizonte representa:", ["o limite visual entre céu e terra", "a moldura", "o centro da folha", "a assinatura"], 0, "Orienta a perspectiva."],
    ]);
    mais("Educação Visual e Plástica", "Difícil", [
      ["A cor complementar do azul é:", ["laranja", "verde", "violeta", "amarelo"], 0, "Azul e laranja são complementares."],
      ["O «esfumado» serve para:", ["suavizar transições de luz e sombra", "marcar contornos", "criar textura grossa", "pintar fundos lisos"], 0, "Cria volume suave."],
      ["A tridimensionalidade no desenho obtém-se com:", ["perspectiva, luz e sombra", "apenas cor", "apenas linhas rectas", "colagem"], 0, "Três recursos fundamentais."],
      ["A monotipia é uma técnica de:", ["gravura/impressão", "escultura", "mosaico", "cerâmica"], 0, "Imprime-se uma superfície pintada."],
    ]);
    mais("Educação Visual e Plástica", "Muito Difícil", [
      ["As cores complementares justapostas produzem:", ["maior vibração e contraste", "harmonia neutra", "cinzento", "preto"], 0, "Reforçam-se mutuamente."],
      ["A «perspectiva aérea» baseia-se em:", ["cores e contrastes mais suaves ao longe", "linhas de fuga apenas", "sombras duras", "formas geométricas"], 0, "A distância atenua cores e detalhes."],
      ["Na composição, o «peso visual» depende de:", ["tamanho, cor, posição e contraste", "apenas o tamanho", "apenas a cor", "apenas o tema"], 0, "Vários factores equilibram a imagem."],
      ["A «tinta têmpera» usa como aglutinante:", ["gema de ovo", "água apenas", "cola branca", "óleo de linhaça"], 0, "Têmpera de ovo é uma técnica antiga."],
      ["O «ponto áureo» numa composição situa-se:", ["nas intersecções da proporção áurea", "no centro exacto", "no canto superior", "na moldura"], 0, "Marcas da secção áurea do enquadramento."],
    ]);

    mais("Educação Laboral", "Fácil", [
      ["O metro é usado para:", ["medir comprimentos", "cortar", "furar", "soldar"], 0, "A fita ou régua mede comprimentos."],
      ["Antes de pintar uma parede devemos:", ["limpar e preparar a superfície", "pintar sobre pó", "molhar a tinta", "cobrir os móveis e não preparar"], 0, "A preparação garante melhor acabamento."],
      ["O cesto de lixo deve ter resíduos:", ["separados por tipo", "todos misturados", "só plástico", "só vidro"], 0, "A separação facilita a reciclagem."],
    ]);
    mais("Educação Laboral", "Médio", [
      ["A chave inglesa serve para:", ["apertar porcas e parafusos", "serrar madeira", "medir", "furar paredes"], 0, "Ajusta-se a diferentes medidas."],
      ["Ao usar cola de madeira devemos:", ["aplicar e prensar até secar", "espalhar e desligar logo", "usar em excesso", "aquecer até ferver"], 0, "A pressão garante boa ligação."],
      ["A sementeira em linha serve para:", ["facilitar os cuidados e a colheita", "gastar mais sementes", "evitar a rega", "impedir o crescimento"], 0, "Alinha as plantas para tratos culturais."],
      ["A electricidade doméstica em Angola é normalmente de:", ["220 V", "110 V", "380 V", "12 V"], 0, "A rede doméstica é de 220 V."],
    ]);
    mais("Educação Laboral", "Difícil", [
      ["O paquímetro mede também:", ["diâmetros internos e profundidades", "apenas comprimentos", "temperaturas", "pesos"], 0, "Tem bicos e vareta para várias medições."],
      ["A ligação de terra numa tomada serve para:", ["proteger as pessoas de choques eléctricos", "aumentar a tensão", "reduzir a conta", "aquecer o fio"], 0, "Conduz correntes de fuga à terra."],
      ["No corte de metal, o óleo de corte serve para:", ["lubrificar e arrefecer", "limpar a lima", "pintar a peça", "colar"], 0, "Reduz atrito e desgaste da ferramenta."],
      ["A horta em canteiros elevados melhora:", ["drenagem e controlo do solo", "a quantidade de sol", "o vento", "o preço"], 0, "Evita encharcamento das raízes."],
    ]);
    mais("Educação Laboral", "Muito Difícil", [
      ["Um disjuntor de 16 A em 220 V suporta uma carga máxima de cerca de:", ["3 520 W", "160 W", "1 600 W", "22 000 W"], 0, "P = U × I = 220 × 16."],
      ["A soldadura eléctrica exige protecção ocular porque o arco emite:", ["radiação ultravioleta intensa", "apenas calor", "apenas ruído", "gases inertes"], 0, "A UV pode lesionar a retina."],
      ["A rotação de culturas com leguminosas é útil porque:", ["fixam azoto no solo", "consomem mais azoto", "secam o solo", "atraem pragas"], 0, "As leguminosas têm bactérias fixadoras."],
      ["Numa instalação, a secção do condutor deve aumentar quando:", ["aumenta a corrente ou a distância", "aumenta o preço", "diminui a carga", "muda a cor"], 0, "Evita aquecimento e quedas de tensão."],
      ["A manutenção preventiva caracteriza-se por:", ["intervir antes da falha, segundo plano", "reparar só após avaria", "substituir tudo", "desligar a máquina"], 0, "Reduz paragens e custos."],
    ]);

    mais("Informática", "Fácil", [
      ["A impressora é um dispositivo de:", ["saída", "entrada", "armazenamento", "processamento"], 0, "Produz uma saída em papel."],
      ["O «rato» serve para:", ["apontar e clicar", "imprimir", "digitalizar", "ligar à corrente"], 0, "É um dispositivo apontador."],
      ["Guardar um trabalho evita:", ["perder os dados", "melhorar o texto", "aumentar a memória", "imprimir"], 0, "Sem guardar, o trabalho perde-se."],
    ]);
    mais("Informática", "Médio", [
      ["Uma pasta dentro de outra chama-se:", ["subpasta", "ficheiro", "atalho", "extensão"], 0, "Organiza hierarquicamente os ficheiros."],
      ["A tecla «Enter» serve para:", ["confirmar ou mudar de linha", "apagar", "copiar", "imprimir"], 0, "Confirma comandos e cria linhas."],
      ["Um ficheiro .mp3 é:", ["áudio", "imagem", "texto", "folha de cálculo"], 0, "MP3 é um formato de som."],
      ["A «lixeira» guarda:", ["ficheiros apagados temporariamente", "programas instalados", "a memória RAM", "a internet"], 0, "Permite recuperar até esvaziar."],
    ]);
    mais("Informática", "Difícil", [
      ["O «sistema operativo» serve para:", ["gerir hardware e programas", "escrever textos apenas", "navegar na net", "imprimir"], 0, "É a base de todo o funcionamento."],
      ["Uma «rede local» liga computadores:", ["numa área limitada", "em países diferentes", "por satélite sempre", "sem cabos"], 0, "LAN cobre um espaço pequeno."],
      ["O «Ctrl+Z» faz:", ["desfazer a última acção", "repetir", "guardar", "imprimir"], 0, "Anula o último comando."],
      ["Um ficheiro comprimido (.zip):", ["ocupa menos espaço", "é sempre vírus", "não se abre", "perde qualidade sempre"], 0, "Reduz o tamanho para transporte."],
    ]);
    mais("Informática", "Muito Difícil", [
      ["O «BIOS/UEFI» é responsável por:", ["iniciar o computador e testar o hardware", "guardar os documentos", "navegar na internet", "imprimir"], 0, "Faz a inicialização do sistema."],
      ["Uma «VPN» permite:", ["ligação segura e cifrada a outra rede", "aumentar a RAM", "imprimir", "formatar discos"], 0, "Cria um túnel protegido."],
      ["O «cache» do navegador serve para:", ["guardar dados para acelerar visitas", "bloquear vírus sempre", "aumentar o ecrã", "mudar de idioma"], 0, "Evita descarregar tudo outra vez."],
      ["A «resolução» de um ecrã mede-se em:", ["píxeis", "polegadas", "hertz", "bytes"], 0, "Ex.: 1920 × 1080 píxeis."],
      ["Um «servidor» é um computador que:", ["fornece serviços a outros na rede", "só imprime", "não tem sistema", "é sempre portátil"], 0, "Responde a pedidos dos clientes."],
    ]);
  })();

  /* ============ ACRESCENTOS — 7ª CLASSE (disciplinas centrais) ========= */

  (function () {
    var D = BLOCO.dados["7ª Classe"];
    function mais(disc, niv, arr) {
      D[disc][niv] = (D[disc][niv] || []).concat(arr);
    }

    mais("História", "Fácil", [
      ["A Grande Muralha foi construída na:", ["China", "Índia", "Grécia", "Egipto"], 0, "É uma defesa histórica do norte da China."],
    ]);
    mais("História", "Médio", [
      ["As fontes escritas da História incluem:", ["documentos, inscrições e cartas", "apenas objectos", "apenas lendas", "apenas ruínas"], 0, "Registos escritos transmitem informação do passado."],
    ]);
    mais("História", "Difícil", [
      ["A escrita cuneiforme era feita em:", ["tábuas de argila", "papiro", "pergaminho", "papel"], 0, "Gravava-se com estilete em argila húmida."],
    ]);
    mais("História", "Muito Difícil", [
      ["O Código de Hamurabi é:", ["um conjunto de leis da antiga Babilónia", "um tratado de paz", "um mapa", "uma obra literária grega"], 0, "É um dos primeiros códigos legais escritos."],
      ["A cultura Nok, na actual Nigéria, é conhecida por:", ["esculturas em terracota e metalurgia do ferro", "pirâmides", "escrita alfabética", "navegação oceânica"], 0, "Foi pioneira na fundição de ferro na África Ocidental."],
    ]);

    mais("Geografia", "Fácil", [
      ["O instrumento que indica o norte é a:", ["bússola", "régua", "balança", "luneta"], 0, "A agulha imantada aponta o norte magnético."],
    ]);
    mais("Geografia", "Médio", [
      ["Numa escala 1:50 000, 1 cm representa:", ["500 m", "50 m", "5 km", "50 km"], 0, "50 000 cm = 500 m."],
    ]);
    mais("Geografia", "Difícil", [
      ["As projecções cartográficas servem para:", ["representar a superfície curva da Terra num plano", "medir a temperatura", "calcular a população", "desenhar casas"], 0, "Toda a projecção implica alguma distorção."],
    ]);
    mais("Geografia", "Muito Difícil", [
      ["A densidade populacional calcula-se por:", ["número de habitantes por km²", "habitantes por cidade", "nados-vivos por ano", "km por habitante"], 0, "É um indicador de ocupação do território."],
      ["O relevo de Angola organiza-se sobretudo em:", ["planície costeira, meseta central e planaltos", "apenas montanhas", "apenas planícies", "cordilheira central"], 0, "Desce do interior para o litoral."],
    ]);

    mais("Biologia", "Fácil", [
      ["Que parte da planta absorve água e sais minerais?", ["A raiz", "A flor", "A folha", "O fruto"], 0, "As raízes absorvem do solo."],
    ]);
    mais("Biologia", "Médio", [
      ["Os animais com coluna vertebral chamam-se:", ["vertebrados", "invertebrados", "insectos", "protozoários"], 0, "Têm esqueleto interno com coluna vertebral."],
    ]);
    mais("Biologia", "Difícil", [
      ["A célula animal distingue-se da vegetal por não possuir:", ["parede celular de celulose", "membrana", "citoplasma", "núcleo"], 0, "A parede celular é típica das células vegetais."],
    ]);
    mais("Biologia", "Muito Difícil", [
      ["A mitose serve para:", ["crescimento e renovação das células", "formar gâmetas", "reduzir cromossomas", "produzir energia"], 0, "Forma células geneticamente iguais."],
      ["Um exemplo de mutualismo é:", ["líquen (alga e fungo)", "carraça no cão", "lombriga no intestino", "fungo na pele"], 0, "Ambos os organismos beneficiam."],
    ]);

    mais("Química", "Fácil", [
      ["A água a 0 °C encontra-se no estado:", ["sólido", "líquido", "gasoso", "plasma"], 0, "A 0 °C a água solidifica (a 1 atm)."],
      ["Uma substância pura tem:", ["composição constante", "vários componentes", "cor variável", "temperatura de fusão variável"], 0, "As propriedades mantêm-se constantes."],
    ]);
    mais("Química", "Médio", [
      ["A decantação é usada para separar:", ["sólidos em suspensão ou líquidos imiscíveis", "gases", "soluções homogéneas", "metais"], 0, "Deixa-se depositar ou separam-se camadas."],
      ["O sal de cozinha é:", ["cloreto de sódio (NaCl)", "carbonato de cálcio", "sulfato de cobre", "hidróxido de sódio"], 0, "É o NaCl."],
    ]);
    mais("Química", "Difícil", [
      ["A água destilada é considerada:", ["uma substância pura (composto)", "uma mistura homogénea", "uma mistura heterogénea", "uma solução"], 0, "Só tem moléculas de H₂O."],
      ["Um exemplo de mistura homogénea é:", ["água com sal dissolvido", "água com areia", "água com óleo", "granito"], 0, "Não se distinguem componentes."],
      ["A sublimação é a passagem de:", ["sólido a gás directamente", "líquido a gás", "gás a líquido", "sólido a líquido"], 0, "Sem passar pelo estado líquido."],
    ]);
    mais("Química", "Muito Difícil", [
      ["Um átomo com 17 protões e 18 neutrões tem número de massa:", ["35", "17", "18", "34"], 0, "A = 17 + 18 = 35."],
      ["Na destilação, evapora primeiro o componente com:", ["menor ponto de ebulição", "maior massa", "maior densidade", "maior ponto de fusão"], 0, "É o mais volátil."],
      ["Um elemento com 2 electrões de valência pertence ao grupo:", ["2", "1", "13", "17"], 0, "Dois electrões na última camada."],
    ]);

    mais("Física", "Fácil", [
      ["A massa mede-se com uma:", ["balança", "régua", "bússola", "lâmpada"], 0, "A balança determina a massa."],
      ["O tempo mede-se em:", ["segundos", "metros", "newtons", "graus"], 0, "No SI usa-se o segundo."],
    ]);
    mais("Física", "Médio", [
      ["A unidade de volume no SI é o:", ["metro cúbico (m³)", "litro", "quilograma", "newton"], 0, "O litro é aceite, mas não é unidade SI."],
      ["Um corpo em repouso tem velocidade:", ["nula", "constante e positiva", "variável", "máxima"], 0, "Não há deslocamento."],
    ]);
    mais("Física", "Difícil", [
      ["Um carro percorre 90 km em 1,5 h. A velocidade média é:", ["60 km/h", "45 km/h", "135 km/h", "90 km/h"], 0, "v = 90 ÷ 1,5 = 60 km/h."],
      ["Um litro corresponde a:", ["1 dm³", "1 m³", "1 cm³", "10 dm³"], 0, "1 L = 1 dm³ = 1 000 cm³."],
      ["O peso de um corpo varia com:", ["a gravidade do local", "a cor do corpo", "a temperatura apenas", "o volume apenas"], 0, "P = m·g; g varia com o local."],
    ]);
    mais("Física", "Muito Difícil", [
      ["Um atleta percorre 200 m em 25 s. A velocidade média é:", ["8 m/s", "25 m/s", "5 m/s", "200 m/s"], 0, "v = 200 ÷ 25 = 8 m/s."],
      ["A densidade da água é aproximadamente:", ["1 g/cm³", "10 g/cm³", "0,1 g/cm³", "100 g/cm³"], 0, "1 g/cm³ = 1 000 kg/m³."],
      ["A energia mecânica total é a soma da energia:", ["cinética e potencial", "térmica e eléctrica", "química e nuclear", "só cinética"], 0, "Em = Ec + Ep."],
    ]);

    mais("Inglês", "Fácil", [
      ["Complete: «My father ___ a doctor.»", ["is", "are", "am", "be"], 0, "He/my father → is."],
      ["«Good morning» usa-se:", ["de manhã", "à noite", "à tarde", "a qualquer hora"], 0, "É a saudação da manhã."],
    ]);
    mais("Inglês", "Médio", [
      ["Complete: «There ___ a book on the table.»", ["is", "are", "am", "be"], 0, "Um só objecto → there is."],
      ["The opposite of «hot» is:", ["cold", "warm", "cool", "wet"], 0, "Hot (quente) / cold (frio)."],
    ]);
    mais("Inglês", "Difícil", [
      ["Complete: «She doesn't ___ TV.»", ["watch", "watches", "watching", "watched"], 0, "Depois de doesn't usa-se o verbo base."],
      ["Choose the correct question: «___ you like tea?»", ["Do", "Does", "Are", "Is"], 0, "Com «you» usa-se Do."],
      ["The plural of «woman» is:", ["women", "womans", "womens", "woman"], 0, "Plural irregular: women."],
    ]);
    mais("Inglês", "Muito Difícil", [
      ["Complete: «He has been working here ___ 2018.»", ["since", "for", "ago", "during"], 0, "Since + momento inicial."],
      ["Choose the correct: «I look forward ___ you.»", ["to seeing", "to see", "seeing", "for seeing"], 0, "Look forward to + gerúndio."],
      ["Reported speech: She said, «I will come». → She said she ___ come.", ["would", "will", "will have", "would have"], 0, "Will passa a would."],
    ]);
  })();

  /* Completar Informática: 25 perguntas por nível em cada classe. */
  (function () {
    var extras = {
      "7ª Classe": {
        "Fácil": [
          ["Quais destes são dispositivos de saída?", ["Teclado e rato", "Monitor e impressora", "CPU e RAM", "Pen drive e disco"], 1, "Monitor e impressora apresentam informação ao utilizador."],
          ["O que é hardware?", ["Os programas", "Os dados guardados", "A parte física do computador", "A Internet"], 2, "Hardware inclui processador, memória, discos e periféricos."],
          ["O que é software?", ["Os cabos", "O monitor", "Os discos", "Os programas e instruções"], 3, "Software é o conjunto de programas e instruções usados pelo computador."],
          ["Qual é a função do teclado?", ["Introduzir dados e comandos", "Mostrar imagens", "Imprimir documentos", "Armazenar ficheiros"], 0, "O teclado permite introduzir texto, números e comandos."],
          ["Qual é a função do rato?", ["Processar cálculos", "Apontar e selecionar opções", "Guardar dados", "Gerar som"], 1, "O rato permite apontar, clicar e selecionar."],
          ["O que faz o processador (CPU)?", ["Armazena ficheiros para sempre", "Gera energia", "Executa instruções", "Conecta a Internet"], 2, "A CPU executa as instruções dos programas."],
          ["Qual é a função da memória?", ["Imprimir papel", "Mostrar o ecrã", "Ligar cabos", "Guardar dados e instruções para uso do processador"], 3, "A memória guarda a informação que o processador utiliza."],
          ["Qual extensão corresponde a uma imagem?", [".png", ".mp3", ".txt", ".zip"], 0, ".png é um formato de imagem."],
          ["Qual extensão corresponde a um ficheiro de áudio?", [".png", ".wav", ".docx", ".pdf"], 1, ".wav é um formato de áudio."],
          ["Para que serve um processador de texto?", ["Calcular fórmulas", "Editar vídeos", "Escrever e formatar documentos", "Gerir redes"], 2, "Processadores de texto são usados para documentos."],
          ["Para que serve uma folha de cálculo?", ["Desenhar páginas", "Gravar sons", "Gerir utilizadores", "Organizar dados e fazer cálculos"], 3, "Folhas de cálculo organizam dados e executam fórmulas."],
          ["Qual tecla apaga o carácter à esquerda do cursor?", ["Backspace", "Enter", "Esc", "Tab"], 0, "Backspace apaga o carácter anterior ao cursor."],
          ["Qual tecla move o cursor para o início da linha?", ["End", "Home", "Page Down", "Insert"], 1, "Home leva o cursor ao início da linha."],
          ["O que faz o atalho Ctrl+S?", ["Imprimir", "Copiar", "Guardar o documento", "Fechar o programa"], 2, "Ctrl+S guarda o documento atual."],
          ["Qual símbolo representa multiplicação numa fórmula?", ["+", "/", "=", "*"], 3, "O asterisco representa multiplicação em muitas folhas de cálculo."],
          ["O que é um píxel?", ["A menor unidade de uma imagem digital", "Um tipo de memória", "Um caractere de texto", "Um dispositivo de entrada"], 0, "Uma imagem digital é formada por muitos píxeis."],
          ["O que significa guardar um trabalho?", ["Apagar o conteúdo", "Gravar o conteúdo para o recuperar depois", "Imprimir sem guardar", "Desligar o computador"], 1, "Guardar preserva o trabalho no armazenamento."],
        ],
        "Médio": [
          ["Qual é a diferença entre RAM e ROM?", ["RAM é permanente; ROM é volátil", "Ambas guardam ficheiros de texto", "RAM é volátil; ROM guarda dados mesmo sem energia", "ROM é um disco externo"], 2, "RAM perde o conteúdo ao desligar; ROM mantém a informação."],
          ["O que é um sistema de ficheiros?", ["Um tipo de impressora", "Um cabo de rede", "Um jogo", "A forma como o sistema operativo organiza e acede aos dados"], 3, "O sistema de ficheiros define nomes, diretorias e acesso aos dados."],
          ["Qual é a diferença entre um ficheiro e uma pasta?", ["O ficheiro contém dados; a pasta organiza ficheiros", "São sinónimos", "A pasta contém apenas programas", "O ficheiro é sempre maior"], 0, "Ficheiros guardam dados e pastas agrupam ficheiros."],
          ["O que faz Ctrl+X?", ["Copia sem remover", "Corta o conteúdo selecionado", "Cola o conteúdo", "Guarda o documento"], 1, "Ctrl+X remove o conteúdo do local e coloca-o na área de transferência."],
          ["O que faz Ctrl+C?", ["Corta o conteúdo", "Cola o conteúdo", "Copia o conteúdo selecionado", "Apaga o documento"], 2, "Ctrl+C copia para a área de transferência."],
          ["O que faz Ctrl+V?", ["Copia o conteúdo", "Apaga o conteúdo", "Imprime o documento", "Cola o conteúdo copiado ou cortado"], 3, "Ctrl+V insere o conteúdo na área de transferência."],
          ["Qual é a extensão habitual de uma apresentação?", [".pptx", ".xlsx", ".mp3", ".zip"], 0, ".pptx é usado por apresentações do PowerPoint."],
          ["Qual é a extensão habitual de uma folha de cálculo?", [".docx", ".xlsx", ".jpg", ".mp4"], 1, ".xlsx é usado por folhas de cálculo do Excel."],
          ["O que é um endereço de e-mail?", ["Um endereço físico", "Um tipo de impressora", "O identificador de uma conta de correio eletrónico", "Um ficheiro de imagem"], 2, "O endereço identifica a conta de e-mail, como nome@exemplo.com."],
          ["O que é Wi-Fi?", ["Um tipo de memória", "Um programa de texto", "Um cabo de força", "Uma tecnologia de rede sem fios"], 3, "Wi-Fi liga dispositivos sem cabos de rede."],
          ["Qual é uma boa prática para proteger uma conta?", ["Usar uma password longa e diferente em cada conta", "Usar o nome do animal de estimação", "Partilhar a password por mensagem", "Usar sempre 1234"], 0, "Passwords únicas e robustas reduzem o risco de acesso indevido."],
          ["O que é uma cópia de segurança?", ["Um vírus informático", "Uma cópia dos dados para os poder recuperar", "Um cabo de rede", "Uma impressora"], 1, "A cópia de segurança permite recuperar dados perdidos."],
          ["O que é um bit?", ["Um byte de 8 bits", "Um tipo de memória RAM", "A menor unidade de informação, que pode assumir 0 ou 1", "Um endereço de rede"], 2, "Os computadores representam informação usando bits."],
          ["Qual é o equivalente decimal do binário 1010?", ["2", "8", "16", "10"], 3, "1010 binário = 8 + 2 = 10 em decimal."],
          ["Quantos bits tem um byte?", ["8", "4", "16", "32"], 0, "Um byte é composto por oito bits."],
          ["O que é um navegador?", ["Um processador de texto", "Um programa para aceder a páginas Web", "Um disco rígido", "Um antivírus"], 1, "Navegadores como Chrome e Firefox apresentam páginas Web."],
        ],
        "Difícil": [
          ["O que faz a BIOS durante a inicialização?", ["Edita documentos", "Gera vírus", "Testa o hardware e carrega o sistema operativo", "Apaga ficheiros"], 2, "A BIOS executa o teste inicial e inicia o carregamento do sistema."],
          ["O que é UEFI?", ["Um antivírus", "Uma folha de cálculo", "Um cabo de rede", "Um firmware moderno que inicia o computador"], 3, "UEFI substitui o firmware BIOS em muitos computadores."],
          ["Qual é a principal diferença entre SSD e HDD?", ["O SSD não tem partes móveis e normalmente é mais rápido", "O HDD não guarda dados", "O SSD usa apenas RAM", "São exatamente iguais"], 0, "SSD usa memória flash; HDD usa discos magnéticos em rotação."],
          ["O que é fragmentação num disco?", ["O disco fica mais rápido", "Os dados de um ficheiro ficam dispersos pelo armazenamento", "Os ficheiros são comprimidos", "O ecrã fica preto"], 1, "Fragmentação pode tornar o acesso aos dados mais lento."],
          ["Qual é o efeito da compactação de ficheiros?", ["Aumentar a RAM", "Apagar vírus", "Reduzir o tamanho dos dados para ocupar menos espaço", "Melhorar o ecrã"], 2, "Ficheiros comprimidos ocupam menos espaço de armazenamento."],
          ["O que é uma base de dados?", ["Um tipo de cabo", "Um programa de desenho", "Uma memória RAM", "Um conjunto organizado de informação que pode ser consultado"], 3, "Bases de dados organizam informação para consulta e atualização."],
          ["O que é uma tabela numa base de dados?", ["Uma estrutura com linhas e colunas para organizar registos", "Um tipo de documento de texto", "Uma rede sem fios", "Um antivírus"], 0, "As tabelas organizam registos em linhas e campos em colunas."],
          ["O que é uma chave primária?", ["Um campo que pode repetir-se livremente", "Um campo que identifica cada registo de forma única", "Um cabo de alimentação", "Um programa de navegação"], 1, "A chave primária identifica cada registo sem repetições."],
          ["O que é uma variável num programa?", ["Um componente do computador", "Um tipo de rede", "Um nome que guarda um valor que pode mudar", "Uma impressora"], 2, "Variáveis associam nomes a valores durante a execução."],
          ["O que é um ciclo num algoritmo?", ["Uma pausa obrigatória", "Um cabo de dados", "Um tipo de ficheiro", "Uma repetição de instruções enquanto uma condição for verdadeira"], 3, "Ciclos repetem um bloco enquanto a condição se mantém."],
          ["O que é uma condição num algoritmo?", ["Uma verificação que determina qual caminho seguir", "Uma cor do ecrã", "Um tipo de memória", "Um comando de impressão"], 0, "Condições permitem que o algoritmo tome decisões."],
          ["Como se deve agir perante uma mensagem de phishing?", ["Responder com a password", "Não clicar nem partilhar dados e verificar a origem", "Abrir todos os anexos", "Encaminhar para contactos"], 1, "Mensagens suspeitas devem ser verificadas antes de qualquer interação."],
          ["O que caracteriza uma password forte?", ["Ser o nome do utilizador", "Ter sempre o mesmo valor", "Comprimento, variedade de caracteres e exclusividade da conta", "Ser partilhada com colegas"], 2, "Passwords longas e diferentes dificultam o acesso indevido."],
          ["O que é cifragem?", ["Comprimir uma imagem", "Aumentar a memória", "Desligar o computador", "Transformar dados para que apenas quem tem a chave os leia"], 3, "A cifragem protege a confidencialidade dos dados."],
          ["O que é uma URL?", ["O endereço de um recurso na Web", "Um tipo de processador", "Um ficheiro de som", "Uma password"], 0, "URL identifica a localização de um recurso Web."],
          ["O que é uma rede sem fios?", ["Uma rede só com cabos", "Uma rede que liga dispositivos sem cabos de rede", "Um tipo de disco", "Um programa de escritório"], 1, "Redes sem fios usam ondas de rádio para comunicar."],
          ["O que é uma base de dados relacional?", ["Um único ficheiro de texto", "Um tipo de RAM", "Dados organizados em tabelas relacionadas por chaves", "Uma rede local"], 2, "Tabelas relacionadas por chaves formam uma base relacional."],
        ],
        "Muito Difícil": [
          ["O que significa um processador de 64 bits?", ["Que tem 64 núcleos", "Que tem 64 GB de RAM", "Que funciona só a 64 Hz", "Que a arquitetura processa dados em palavras de 64 bits"], 3, "A arquitetura de 64 bits utiliza palavras de 64 bits no processamento."],
          ["O que é memória cache?", ["Memória rápida usada para aceder mais depressa a dados frequentes", "Memória que apaga o disco", "Armazenamento permanente de documentos", "Um tipo de rede"], 0, "A cache reduz o tempo de acesso do processador."],
          ["O que é paginação de memória?", ["Dividir ficheiros por extensões", "Dividir o espaço de memória em blocos de tamanho fixo", "Ordenar imagens por data", "Comprimir vídeos"], 1, "A paginação facilita a gestão da memória virtual."],
          ["O que é RAID?", ["Um tipo de processador", "Um programa de antivírus", "Uma tecnologia que combina discos para redundância ou desempenho", "Uma rede sem fios"], 2, "RAID pode melhorar o desempenho, a segurança ou ambos."],
          ["O que é uma função hash?", ["Uma cópia exata dos dados", "Um tipo de comprimido", "Uma password pública", "Uma transformação que produz um resumo de tamanho fixo dos dados"], 3, "O hash representa os dados por um valor de comprimento fixo."],
          ["Qual é a diferença entre hash e criptografia?", ["Hash resume dados; criptografia permite cifrar e decifrar com uma chave", "São sinónimos", "Hash cifra com chave pública; criptografia não", "Criptografia apaga dados"], 0, "Hash não é reversível; a criptografia usa chaves."],
          ["O que é criptografia assimétrica?", ["Usa sempre a mesma chave", "Usa um par de chaves: pública para cifrar e privada para decifrar", "Não usa chaves", "Só comprime ficheiros"], 1, "A criptografia assimétrica usa chaves pública e privada."],
          ["O que é um certificado digital?", ["Um tipo de disco", "Um antivírus", "Uma identidade eletrónica associada a uma chave pública", "Uma folha de cálculo"], 2, "Certificados ligam identidades a chaves públicas."],
          ["O que é PKI?", ["Um programa de edição", "Um tipo de memória", "Uma rede local", "Infraestrutura que gere certificados e chaves públicas"], 3, "PKI gere a emissão, uso e validade de certificados."],
          ["O que é uma firewall de aplicação?", ["Filtra tráfego com base nas regras da aplicação", "Aumenta a RAM", "Comprime discos", "Gera documentos"], 0, "A firewall de aplicação controla comunicações de aplicações."],
          ["O que é NAT?", ["Um tipo de cabo de rede", "Técnica que traduz endereços IP entre uma rede privada e a Internet", "Uma memória cache", "Um programa antivírus"], 1, "NAT permite partilhar um endereço IP público entre dispositivos de uma rede privada."],
          ["O que é uma sub-rede?", ["Um tipo de cabo de rede", "Uma memória cache", "Uma divisão lógica de uma rede para organizar endereços e tráfego", "Um programa antivírus"], 2, "As sub-redes ajudam a organizar e proteger o tráfego de uma rede."],
          ["O que é computação distribuída?", ["Usar apenas um processador", "Apagar dados remotos", "Desligar a rede", "Dividir um problema entre vários computadores que colaboram"], 3, "A computação distribuída coordena recursos em vários nós."],
          ["O que é big data?", ["Conjuntos de dados grandes e diversos que exigem ferramentas específicas de tratamento", "Apenas texto pequeno", "Um tipo de RAM", "Uma rede de impressoras"], 0, "Big data envolve volume, variedade e velocidade dos dados."],
          ["O que é machine learning?", ["Programas que não aprendem de dados", "Técnicas que permitem aos sistemas identificar padrões a partir de dados", "Hardware que repara discos", "Redes sem configuração"], 1, "Machine learning aprende padrões a partir de exemplos, em vez de seguir regras fixas para cada caso."],
          ["O que é uma pesquisa binária?", ["Um algoritmo de comprimido", "Um tipo de rede", "Método de pesquisa em dados ordenados que divide o intervalo a cada passo", "Um programa antivírus"], 2, "A pesquisa binária reduz progressivamente o intervalo onde pode estar o elemento."],
          ["O que é uma API?", ["Um componente físico", "Um tipo de ficheiro de imagem", "Uma password", "Um conjunto de regras que permite a programas comunicar entre si"], 3, "APIs definem interfaces para partilha de dados e funções."],
        ],
      },
      "8ª Classe": {
        "Fácil": [
          ["Qual destes é um periférico?", ["Teclado", "CPU", "RAM", "placa-mãe"], 0, "O teclado é um periférico de entrada."],
          ["Qual é a função do monitor?", ["Armazenar documentos", "Mostrar informação ao utilizador", "Executar programas", "Proteger a rede"], 1, "O monitor apresenta a saída visual."],
          ["O que é um disco rígido?", ["Dispositivo de entrada", "Tipo de memória volátil", "Dispositivo de armazenamento de dados", "Placa de rede"], 2, "Discos rígidos guardam dados de forma permanente."],
          ["O que é uma pen drive?", ["Tipo de processador", "Programa de texto", "Rede sem fios", "Dispositivo portátil de armazenamento"], 3, "Pen drives guardam dados e podem ser transportados."],
          ["O que é um SSD?", ["Dispositivo de armazenamento sem partes móveis", "Memória que perde dados ao desligar", "Tipo de teclado", "Programa antivírus"], 0, "SSD usa memória flash para guardar dados."],
          ["O que é RAM?", ["Armazenamento permanente", "Memória volátil usada pelo computador em execução", "Tipo de rede", "Dispositivo de saída"], 1, "A RAM guarda dados temporários dos programas em execução."],
          ["O que é um sistema operativo?", ["Tipo de impressora", "Ficheiro de imagem", "Software que gere hardware, programas e recursos", "Cabo de rede"], 2, "O sistema operativo coordena os recursos do computador."],
          ["Qual destes é uma aplicação de escritório?", ["Linux", "Windows", "Android", "Word"], 3, "Word é um processador de texto; Linux, Windows e Android são sistemas operativos."],
          ["O que é um atalho?", ["Uma referência rápida a um ficheiro ou programa", "Uma cópia de segurança", "Um tipo de vírus", "Um cabo"], 0, "Atalhos facilitam o acesso a itens frequentes."],
          ["O que faz Ctrl+P?", ["Guarda o documento", "Abre a opção de impressão", "Copia texto", "Desliga o computador"], 1, "Ctrl+P abre normalmente o diálogo de impressão."],
          ["O que é uma apresentação?", ["Folha de cálculo", "Base de dados", "Conjunto de diapositivos para comunicar uma ideia", "Rede local"], 2, "Apresentações organizam conteúdo em diapositivos."],
          ["Qual extensão é habitual de vídeo?", [".txt", ".png", ".pdf", ".mp4"], 3, ".mp4 é um formato de vídeo."],
          ["Qual extensão é habitual de apresentação?", [".pptx", ".mp3", ".jpg", ".zip"], 0, ".pptx é um formato de apresentação."],
          ["O que é a Internet?", ["Um programa de escritório", "Uma rede global de redes", "Um tipo de disco", "Uma impressora"], 1, "A Internet interliga redes de todo o mundo."],
          ["O que é correio eletrónico?", ["Serviço de impressão", "Tipo de armazenamento", "Serviço de envio e receção de mensagens", "Programa de antivírus"], 2, "O correio eletrónico permite trocar mensagens."],
          ["O que é uma rede local?", ["Rede global de satélites", "Tipo de memória", "Programa de edição", "Rede que liga dispositivos numa área limitada"], 3, "LAN cobre uma área como um edifício ou campus."],
          ["Qual programa permite aceder e visualizar páginas Web?", ["Um navegador", "Um processador de texto", "Um disco rígido", "Um antivírus"], 0, "Navegadores como Chrome e Firefox acedem às páginas da Web."],
          ["O que é um motor de busca?", ["Programa de cálculo", "Sistema que encontra páginas a partir de palavras-chave", "Dispositivo de armazenamento", "Cabo de rede"], 1, "Motores de busca indexam e recuperam páginas Web."],
          ["O que é um site?", ["Um programa de cálculo", "Um tipo de disco", "Um conjunto de páginas Web ligadas entre si", "Uma rede sem fios"], 2, "Um site pode reunir várias páginas sobre um tema ou organização."],
          ["O que é um vírus informático?", ["Peça física do computador", "Tipo de monitor", "Programa de backup", "Programa malicioso que pode prejudicar dados ou sistemas"], 3, "Vírus são programas maliciosos."],
          ["O que é uma password?", ["Credencial secreta usada para autenticar um utilizador", "Nome de um ficheiro", "Tipo de rede", "Peça de hardware"], 0, "A password comprova a identidade do utilizador."],
        ],
        "Médio": [
          ["Qual é a diferença entre RAM e armazenamento permanente?", ["Ambos perdem dados ao desligar", "RAM guarda dados temporários; o armazenamento mantém dados sem energia", "RAM é sempre mais lenta", "Armazenamento é volátil"], 1, "RAM é volátil; discos e SSD mantêm os dados."],
          ["O que é cache do processador?", ["Disco externo", "Tipo de rede", "Memória rápida que guarda dados frequentemente usados", "Programa de antivírus"], 2, "A cache aproxima dados do processador."],
          ["O que é fragmentação?", ["Aumento da RAM", "Compactação de vídeos", "Ligação Wi-Fi", "Dispersão de partes de ficheiros no armazenamento"], 3, "Fragmentação dispersa os blocos de um ficheiro."],
          ["O que é desfragmentação?", ["Reorganização dos dados para melhorar o acesso ao disco", "Apagar ficheiros", "Aumentar a resolução", "Instalar antivírus"], 0, "Desfragmentar organiza blocos para melhorar o acesso."],
          ["O que é compactação?", ["Aumento da memória", "Redução do tamanho de dados para ocupar menos espaço", "Cifragem de passwords", "Ligação à Internet"], 1, "Compactação reduz o tamanho dos dados."],
          ["O que permite uma base de dados?", ["Tipo de cabo", "Programa de desenho", "Armazenar e organizar informação para consulta e atualização", "Memória RAM"], 2, "Bases de dados organizam informação para consulta e atualização."],
          ["O que é uma tabela de base de dados?", ["Diapositivo de apresentação", "Tipo de rede", "Ficheiro executável", "Estrutura de linhas e colunas que organiza registos"], 3, "Tabelas organizam registos em linhas e campos."],
          ["Qual campo identifica um registo?", ["A chave primária", "A chave estrangeira", "Uma célula de apresentação", "Um endereço IP"], 0, "A chave primária identifica cada registo de forma única."],
          ["O que é SQL?", ["Linguagem de programação de jogos", "Linguagem usada para consultar e gerir bases de dados", "Tipo de rede", "Formato de imagem"], 1, "SQL permite consultar, inserir, atualizar e apagar dados."],
          ["O que é uma consulta numa base de dados?", ["Cópia de segurança", "Tipo de impressora", "Pedido de informação a partir dos dados guardados", "Compressão de ficheiros"], 2, "Consultas recuperam dados segundo critérios."],
          ["O que é uma função numa folha de cálculo?", ["Diapositivo", "Tipo de rede", "Ficheiro de som", "Fórmula predefinida que executa um cálculo"], 3, "Funções como SOMA e MÉDIA executam cálculos."],
          ["Qual fórmula soma o intervalo A1:A5?", ["=SOMA(A1:A5)", "=MÉDIA(A1:A5)", "=MAX(A1:A5)", "=SOMA(A1,A5)"], 0, "O intervalo A1:A5 inclui as cinco células."],
          ["Qual fórmula calcula a média de A1:A5?", ["=SOMA(A1:A5)", "=MÉDIA(A1:A5)", "=MAX(A1:A5)", "=CONT.NÚM(A1:A5)"], 1, "MÉDIA calcula a média dos valores do intervalo."],
          ["Qual fórmula devolve o maior valor de A1:A5?", ["=MÍN(A1:A5)", "=SOMA(A1:A5)", "=MAX(A1:A5)", "=MÉDIA(A1:A5)"], 2, "MAX devolve o maior valor do intervalo."],
          ["O que é um diapositivo?", ["Linha de uma base de dados", "Tipo de rede", "Ficheiro executável", "Uma página individual de uma apresentação"], 3, "Cada diapositivo é uma página da apresentação."],
          ["O que é um hyperlink?", ["Elemento que leva a outro recurso ou página", "Tipo de memória", "Cabo de rede", "Ficheiro comprimido"], 0, "Hyperlinks ligam páginas ou recursos."],
          ["Qual elemento indica o endereço de um recurso Web?", ["Um tipo de processador", "Uma URL", "Um ficheiro de vídeo", "Uma password"], 1, "A URL apresenta o endereço completo do recurso na Web."],
          ["O que é DNS?", ["Tipo de memória", "Programa de antivírus", "Sistema que traduz nomes de domínio em endereços IP", "Dispositivo de impressão"], 2, "DNS traduz nomes como exemplo.com em IP."],
          ["O que é uma WLAN?", ["Rede global com cabos", "Tipo de armazenamento", "Programa de texto", "Rede local sem fios"], 3, "WLAN é a rede local sem fios."],
          ["O que é uma boa prática de password?", ["Usar passwords diferentes e ativar autenticação em dois passos quando disponível", "Reutilizar a mesma password em todas as contas", "Partilhar passwords por e-mail", "Usar apenas o nome"], 0, "Passwords únicas e 2FA protegem melhor as contas."],
          ["Para que serve uma cópia de segurança dos dados?", ["Prejudicar o sistema", "Recuperar dados depois de perda, avaria ou ataque", "Aumentar a RAM", "Ligar a rede"], 1, "Cópias de segurança permitem restaurar os dados."],
        ],
        "Difícil": [
          ["O que é virtualização?", ["Aumentar a RAM", "Comprimir discos", "Criar versões digitais de recursos como servidores ou sistemas", "Ligar impressoras"], 2, "Virtualização executa ambientes isolados por software."],
          ["O que é uma máquina virtual?", ["Peça física de hardware", "Tipo de rede", "Ficheiro de imagem", "Computador simulado por software dentro de outro sistema"], 3, "Máquinas virtuais funcionam como computadores independentes."],
          ["Qual é a função de um sistema de ficheiros?", ["Organizar, nomear e aceder a dados", "Executar programas", "Ligar redes", "Imprimir documentos"], 0, "O sistema de ficheiros define como os dados são organizados e recuperados."],
          ["O que é jurnalização num sistema de ficheiros?", ["Compressão de imagens", "Registo de alterações para recuperar a consistência após falhas", "Aumento da RAM", "Cópia de e-mails"], 1, "O journal ajuda a recuperar o sistema após uma falha."],
          ["O que é RAID 1?", ["Combinação de três discos para desempenho", "Tipo de memória cache", "Espelhamento de discos para manter cópias dos dados", "Rede privada"], 2, "RAID 1 mantém uma cópia idêntica em outro disco."],
          ["O que é RAID 5?", ["Espelhamento de dois discos", "Tipo de processador", "Rede sem fios", "Conjunto de discos com distribuição de dados e informação de paridade"], 3, "RAID 5 distribui dados e paridade entre os discos."],
          ["Como se organizam os dados num modelo relacional?", ["Em tabelas relacionadas por chaves", "Ficheiro de texto único", "Tipo de RAM", "Rede local"], 0, "Tabelas relacionadas por chaves formam o modelo relacional."],
          ["O que é uma chave estrangeira?", ["Identificador único da própria tabela", "Campo que referencia a chave de outro registo ou tabela", "Tipo de cabo", "Programa de antivírus"], 1, "Chaves estrangeiras ligam registos entre tabelas."],
          ["O que é normalização de bases de dados?", ["Aumento da velocidade da rede", "Compressão de vídeos", "Organização de dados para reduzir redundância e anomalias", "Cifragem de passwords"], 2, "Normalização organiza os dados e reduz repetições."],
          ["O que é uma transação?", ["Tipo de impressora", "Ficheiro de som", "Rede sem fios", "Conjunto de operações que devem ser concluídas como uma unidade"], 3, "Transações garantem que todas as operações são concluídas."],
          ["O que é um índice numa base de dados?", ["Estrutura que acelera a procura de registos", "Cópia de segurança", "Tipo de memória", "Programa de apresentação"], 0, "Índices melhoram a velocidade das consultas."],
          ["O que é uma referência absoluta numa folha de cálculo?", ["Referência que muda automaticamente", "Referência que não muda ao copiar a fórmula, como $A$1", "Tipo de gráfico", "Função de soma"], 1, "O símbolo $ fixa a referência ao copiar."],
          ["O que é uma referência relativa?", ["Referência fixa em $A$1", "Tipo de rede", "Referência que se ajusta ao copiar a fórmula", "Ficheiro executável"], 2, "Referências relativas mudam conforme a fórmula é copiada."],
          ["O que é um macro?", ["Tipo de cabo", "Programa antivírus", "Dispositivo de armazenamento", "Sequência de ações gravada para automatizar tarefas"], 3, "Macros automatizam sequências de ações."],
          ["O que significa HTTPS?", ["HTTP com ligação cifrada por TLS", "HTTP sem segurança", "Tipo de rede local", "Formato de imagem"], 0, "HTTPS protege a comunicação com o site."],
          ["O que é TLS?", ["Tipo de disco", "Protocolo que proporciona segurança e confidencialidade na comunicação", "Linguagem SQL", "Programa de texto"], 1, "TLS cifra e autentica a comunicação."],
          ["O que é uma rede privada virtual?", ["Rede sem qualquer cifragem", "Tipo de armazenamento", "Ligação segura e cifrada através de uma rede pública", "Programa de antivírus"], 2, "VPN cria um túnel seguro sobre a rede."],
          ["Para que serve a criptografia assimétrica?", ["Cifrar dados sempre com uma única chave", "Comprimir ficheiros sem perda", "Gerar resumos de ficheiros", "Cifrar e decifrar dados com um par de chaves"], 3, "A criptografia assimétrica utiliza chaves pública e privada."],
          ["Que informação associa um certificado digital?", ["Uma identidade a uma chave pública", "Tipo de disco", "Programa de edição", "Rede local"], 0, "Certificados validam identidades digitais."],
          ["O que é um gateway de rede?", ["Um tipo de cabo de rede", "Dispositivo ou nó que liga redes diferentes e encaminha tráfego entre elas", "Uma memória cache", "Um programa de edição"], 1, "O gateway encaminha pacotes entre redes com endereços diferentes."],
          ["Para que serve uma assinatura digital?", ["Imprimir documentos", "Fazer cópias de segurança", "Verificar autoria e integridade de um documento", "Aumentar a velocidade da rede"], 2, "Assinaturas digitais permitem verificar autoria e alterações."],
        ],
        "Muito Difícil": [
          ["O que é um processador multinúcleo?", ["Processador com uma só função", "Memória externa", "Tipo de rede", "Processador com vários núcleos capazes de executar tarefas em paralelo"], 3, "Núcleos distintos permitem execução paralela."],
          ["O que é um thread?", ["Unidade de execução dentro de um processo", "Tipo de disco", "Programa antivírus", "Rede local"], 0, "Threads partilham recursos do processo."],
          ["O que é um processo?", ["Ficheiro de texto", "Programa em execução com recursos atribuídos pelo sistema operativo", "Tipo de rede", "Peça de hardware"], 1, "Processos são programas em execução."],
          ["O que é escalonamento de processos?", ["Ordenação de ficheiros", "Compressão de dados", "Decisão do sistema sobre qual processo executa e quando", "Cifragem de passwords"], 2, "O escalonador distribui o tempo do processador."],
          ["O que é paginação?", ["Divisão de ficheiros por nome", "Ordenação de imagens", "Compactação de discos", "Divisão da memória virtual em páginas de tamanho fixo"], 3, "Páginas facilitam a gestão da memória virtual."],
          ["O que é swap?", ["Área de armazenamento usada para trocar dados entre memória e disco", "Tipo de processador", "Rede privada", "Programa de antivírus"], 0, "Swap usa disco quando a RAM é insuficiente."],
          ["O que é um sistema de ficheiros distribuído?", ["Disco local sem rede", "Sistema que permite aceder a ficheiros através de vários servidores", "Tipo de memória", "Programa de edição"], 1, "Sistemas distribuídos partilham ficheiros entre servidores."],
          ["O que é uma base de dados NoSQL?", ["Base de dados apenas em texto", "Tipo de rede", "Base de dados com modelos flexíveis além das tabelas relacionais", "Memória RAM"], 2, "NoSQL inclui documentos, chaves-valor e grafos."],
          ["O que é uma transação ACID?", ["Tipos de redes", "Formatos de imagem", "Programas antivírus", "Propriedades de atomicidade, consistência, isolamento e durabilidade"], 3, "ACID garante fiabilidade das transações."],
          ["O que é um índice composto?", ["Índice criado sobre vários campos de uma tabela", "Índice de um livro apenas", "Tipo de rede", "Ficheiro comprimido"], 0, "Índices compostos aceleram consultas por vários campos."],
          ["O que é uma stored procedure (procedimento guardado)?", ["Ficheiro de imagem", "Bloco de SQL guardado e executado no servidor da base de dados", "Tipo de cabo", "Programa de apresentação"], 1, "Procedimentos guardados executam lógica no servidor da base de dados."],
          ["O que é uma view?", ["Tipo de memória", "Rede sem fios", "Consulta guardada que apresenta dados como se fossem uma tabela", "Dispositivo de saída"], 2, "Views simplificam consultas e apresentam dados."],
          ["O que é uma trigger?", ["Tipo de rede", "Ficheiro de som", "Peça de hardware", "Código executado automaticamente em resposta a uma alteração na base de dados"], 3, "Disparadores (triggers) reagem a inserções, atualizações ou apagamentos."],
          ["O que é uma função hash criptográfica?", ["Função que produz um resumo a partir do qual não é possível recuperar os dados originais", "Função reversível sem chave", "Tipo de comprimido", "Programa de edição"], 0, "Hash criptográfico é usado para verificar integridade e proteger passwords."],
          ["O que é um nonce?", ["Nome de um ficheiro", "Valor usado uma vez num protocolo criptográfico", "Tipo de rede", "Memória cache"], 1, "Nonce evita reutilização em protocolos de segurança."],
          ["Para que serve uma infraestrutura de chaves públicas (PKI)?", ["Proteger discos rígidos", "Aumentar a RAM", "Gerir certificados digitais e chaves públicas", "Criar redes locais"], 2, "PKI suporta identidades e certificados digitais."],
          ["Como funciona uma VPN entre duas filiais?", ["Liga apenas duas impressoras", "Substitui os discos", "Aumenta a resolução", "Cria uma ligação cifrada entre as redes das filiais"], 3, "VPN site-to-site liga redes de forma segura."],
          ["O que é uma rede overlay?", ["Rede lógica construída sobre outra rede física", "Rede sem cabos", "Tipo de processador", "Dispositivo de impressão"], 0, "Overlay cria uma topologia lógica sobre a infraestrutura."],
          ["O que é containerização?", ["Aumento da RAM", "Empacotar uma aplicação e as suas dependências para execução isolada", "Compressão de discos", "Cifragem de redes"], 1, "Contentores isolam aplicações e dependências."],
          ["O que é Docker?", ["Tipo de processador", "Programa antivírus", "Plataforma para criar, distribuir e executar contentores", "Dispositivo de armazenamento"], 2, "Docker facilita a execução em contentores."],
          ["Para que serve o machine learning?", ["Reparar discos", "Aumentar a memória", "Gerir cabos", "Identificar padrões em dados para fazer previsões ou decisões"], 3, "Machine learning aprende a partir de exemplos."],
        ],
      },
      "9ª Classe": {
        "Fácil": [
          ["O que é CPU?", ["Unidade central de processamento", "Memória de armazenamento", "Dispositivo de saída", "Tipo de rede"], 0, "CPU executa instruções dos programas."],
          ["O que é GPU?", ["Disco rígido", "Processador especializado em cálculos paralelos, especialmente gráficos", "Fonte de alimentação", "Teclado"], 1, "GPU é especialmente útil em gráficos e paralelismo."],
          ["O que é a placa-mãe?", ["Tipo de memória", "Programa de antivírus", "Placa principal que liga os componentes do computador", "Rede sem fios"], 2, "A placa-mãe interliga os componentes."],
          ["O que é fonte de alimentação?", ["Dispositivo de entrada", "Tipo de armazenamento", "Placa de rede", "Componente que fornece energia aos componentes"], 3, "A fonte converte e fornece energia elétrica."],
          ["Para que serve a memória cache do processador?", ["Acelerar o acesso a dados frequentemente usados", "Armazenar documentos permanentemente", "Ligar a Internet", "Imprimir documentos"], 0, "Cache aproxima dados do processador."],
          ["Qual é a função de um SSD?", ["Perder dados ao desligar", "Armazenar dados sem partes móveis", "Mostrar imagens", "Gerir redes"], 1, "SSD usa memória flash."],
          ["O que é kernel?", ["Aplicação de escritório", "Tipo de impressora", "Parte central do sistema operativo que gere recursos", "Ficheiro de imagem"], 2, "Kernel gere memória, processos e dispositivos."],
          ["O que é driver?", ["Tipo de cabo", "Ficheiro comprimido", "Rede local", "Programa que permite ao sistema comunicar com um dispositivo"], 3, "Drivers permitem o funcionamento de hardware."],
          ["O que é uma aplicação?", ["Programa destinado a realizar tarefas para o utilizador", "Componente físico", "Tipo de rede", "Memória cache"], 0, "Aplicações executam tarefas concretas."],
          ["Que tipo de ficheiro contém um programa pronto para executar?", ["Um ficheiro de texto", "Um ficheiro executável", "Uma imagem", "Uma pasta vazia"], 1, "Ficheiros executáveis contêm instruções que o sistema pode executar."],
          ["Para que serve a compactação de ficheiros?", ["Aumentar a RAM", "Cifrar passwords", "Reduzir o tamanho dos dados para ocupar menos espaço", "Ligar Wi-Fi"], 2, "Compactação facilita armazenamento e transporte."],
          ["Para que serve uma base de dados?", ["Ligar impressoras", "Gerar energia", "Criar vírus", "Organizar informação para consulta e atualização"], 3, "Bases de dados guardam informação de forma estruturada."],
          ["O que representa uma tabela numa base de dados?", ["Linhas e colunas que organizam registos", "Diapositivo", "Tipo de rede", "Ficheiro executável"], 0, "Tabelas organizam dados em registos e campos."],
          ["O que é Intranet?", ["Rede global pública", "Rede privada de uma organização", "Tipo de disco", "Programa antivírus"], 1, "Intranet é acedida por membros da organização."],
          ["Para que serve Wi-Fi?", ["Armazenar dados", "Imprimir documentos", "Ligar dispositivos a uma rede sem fios", "Gerar energia"], 2, "Wi-Fi usa ligações sem fios."],
          ["O que é um domínio?", ["Um tipo de memória", "Um cabo de rede", "Uma password", "Nome que identifica um site ou serviço na Internet"], 3, "O domínio é usado, por exemplo, em endereços como exemplo.com."],
          ["O que é um servidor?", ["Computador ou programa que fornece serviços a outros dispositivos", "Um tipo de monitor", "Uma memória RAM", "Um cabo de rede"], 0, "Um servidor responde a pedidos de outros dispositivos na rede."],
          ["O que é antivírus?", ["Tipo de hardware", "Programa usado para detetar e remover software malicioso", "Rede sem fios", "Dispositivo de saída"], 1, "Antivírus protege contra software malicioso."],
          ["O que é uma rede LAN?", ["Rede global de satélites", "Tipo de armazenamento", "Rede que liga dispositivos numa área limitada", "Programa de edição"], 2, "LAN cobre uma área limitada."],
          ["O que é um download?", ["Carregar um ficheiro para a Internet", "Apagar um ficheiro do disco", "Imprimir um documento", "Transferir um ficheiro da Internet para o computador"], 3, "No download, os dados são copiados da Internet para o dispositivo local."],
          ["Para que serve a autenticação em dois passos?", ["Pedir uma segunda verificação além da password", "Aumentar a memória do computador", "Criar cópias de ficheiros", "Ligar a impressora"], 0, "A autenticação em dois passos junta uma camada de segurança à conta."],
        ],
        "Médio": [
          ["O que é sistema binário?", ["Sistema com dez algarismos", "Representação de dados usando apenas 0 e 1", "Tipo de rede", "Formato de imagem"], 1, "Computadores representam dados em binário."],
          ["Qual é o equivalente decimal do binário 1011?", ["9", "13", "11", "15"], 2, "1011 binário = 8 + 2 + 1 = 11."],
          ["O que é hexadecimal?", ["Sistema de base 2", "Tipo de rede", "Formato de áudio", "Sistema de numeração de base 16"], 3, "Hexadecimal usa os símbolos 0–9 e A–F."],
          ["Qual é o equivalente hexadecimal do número decimal 255?", ["FF", "100", "FE", "AA"], 0, "255 = 15 × 16 + 15 = FF hexadecimal."],
          ["O que é ASCII?", ["Tipo de rede", "Conjunto de códigos para representar caracteres em computadores", "Formato de vídeo", "Memória RAM"], 1, "ASCII representa caracteres com códigos."],
          ["O que é Unicode?", ["Tipo de processador", "Rede local", "Padrão que atribui códigos a uma grande variedade de caracteres", "Programa antivírus"], 2, "Unicode suporta muitos alfabetos e símbolos."],
          ["O que é uma variável?", ["Peça de hardware", "Tipo de rede", "Ficheiro de imagem", "Nome associado a um valor que pode mudar durante a execução"], 3, "Variáveis guardam valores durante a execução."],
          ["O que é uma constante?", ["Valor que não muda durante a execução do programa", "Valor que muda sempre", "Tipo de cabo", "Programa antivírus"], 0, "Constantes mantêm o mesmo valor."],
          ["O que é uma condição?", ["Tipo de memória", "Verificação que determina o caminho de execução", "Ficheiro comprimido", "Dispositivo de saída"], 1, "Condições permitem tomadas de decisão."],
          ["O que é um ciclo?", ["Pausa do computador", "Tipo de rede", "Estrutura que repete instruções", "Ficheiro de texto"], 2, "Ciclos repetem blocos de instruções."],
          ["O que é uma função?", ["Tipo de impressora", "Ficheiro de áudio", "Rede local", "Bloco de instruções com um nome que pode ser chamado"], 3, "Funções reutilizam blocos de código."],
          ["Que sequência permite resolver um problema?", ["Um algoritmo", "Um componente físico", "Um tipo de ecrã", "Um vírus"], 0, "Um algoritmo descreve os passos necessários para chegar a uma solução."],
          ["Para que serve uma base de dados relacional?", ["Criar vírus", "Organizar e relacionar dados em tabelas", "Gerar energia", "Ligar cabos"], 1, "Bases relacionais ligam tabelas por chaves."],
          ["Para que serve uma chave primária?", ["Repetir dados", "Ligar redes", "Identificar cada registo de forma única", "Comprimir imagens"], 2, "Chaves primárias evitam registos duplicados."],
          ["Para que serve uma chave estrangeira?", ["Identificar tabelas isoladas", "Criar redes", "Apagar dados", "Relacionar registos entre tabelas"], 3, "Chaves estrangeiras mantêm relações entre tabelas."],
          ["O que faz o comando SQL SELECT?", ["Seleciona dados de uma ou mais tabelas", "Apaga todos os dados", "Cria hardware", "Instala antivírus"], 0, "SELECT recupera dados segundo os campos indicados."],
          ["O que é uma consulta SQL?", ["Cópia de segurança", "Pedido de dados que satisfaz as condições indicadas", "Tipo de impressora", "Compressão de ficheiros"], 1, "Consultas SQL recuperam informação."],
          ["O que é uma rede WAN?", ["Rede apenas dentro de um edifício", "Tipo de memória", "Rede que cobre uma área geográfica ampla", "Programa de texto"], 2, "WAN liga redes e locais distantes."],
          ["Para que serve o DNS?", ["Armazenar ficheiros", "Gerar vírus", "Imprimir documentos", "Traduzir nomes de domínio em endereços IP"], 3, "DNS facilita o acesso a sites pelo nome."],
          ["O que é HTTPS?", ["HTTP protegido por cifragem TLS", "HTTP sem cifragem", "Tipo de rede local", "Formato de vídeo"], 0, "HTTPS protege a transmissão de dados."],
          ["O que é uma password forte?", ["Password curta e previsível", "Password longa, variada e diferente para cada conta", "Password partilhada publicamente", "Password igual ao nome"], 1, "Passwords robustas e únicas protegem contas."],
        ],
        "Difícil": [
          ["O que é arquitetura von Neumann?", ["Modelo sem memória", "Tipo de rede", "Modelo que separa memória e processador e usa o mesmo barramento para instruções e dados", "Programa antivírus"], 2, "Von Neumann usa memória e processador ligados por barramento."],
          ["O que é pipeline de instruções?", ["Tipo de disco", "Compressão de ficheiros", "Rede sem fios", "Técnica de sobrepor etapas de execução de várias instruções"], 3, "Pipeline permite executar várias etapas ao mesmo tempo."],
          ["O que são caches L1, L2 e L3?", ["Níveis de memória cache com tempos e capacidades diferentes", "Tipos de discos rígidos", "Programas antivírus", "Redes locais"], 0, "Caches têm diferentes distâncias do processador."],
          ["O que é memória virtual?", ["Memória que não usa disco", "Técnica que combina RAM e armazenamento para ampliar o espaço de endereçamento", "Tipo de rede", "Programa de edição"], 1, "Memória virtual usa disco como extensão da RAM."],
          ["Para que serve a paginação da memória virtual?", ["Ordenar documentos", "Comprimir vídeos", "Dividir a memória virtual em blocos de tamanho fixo", "Criar redes"], 2, "Páginas facilitam a gestão da memória virtual."],
          ["Para que serve swap?", ["Aumentar a CPU", "Criar redes", "Compactar ficheiros", "Trocar dados entre RAM e armazenamento quando a memória é insuficiente"], 3, "Swap usa armazenamento como extensão temporária."],
          ["O que é escalonamento de CPU?", ["Decisão sobre qual processo usa o processador e por quanto tempo", "Ordenação de ficheiros", "Compressão de dados", "Cifragem de redes"], 0, "Escalonamento distribui o tempo de CPU."],
          ["O que é deadlock?", ["Velocidade da CPU", "Situação em que processos ficam bloqueados à espera de recursos retidos uns pelos outros", "Tipo de rede", "Ficheiro comprimido"], 1, "Deadlock ocorre quando há espera circular de recursos."],
          ["Para que serve uma transação ACID?", ["Aumentar a rede", "Comprimir imagens", "Garantir operações fiáveis na base de dados", "Criar antivírus"], 2, "ACID garante atomicidade, consistência, isolamento e durabilidade."],
          ["O que é primeira forma normal?", ["Regra de cifragem", "Tipo de rede", "Formato de ficheiro", "Regra que exige valores atómicos e ausência de grupos repetidos"], 3, "Primeira forma normal elimina grupos repetidos."],
          ["Para que serve uma stored procedure?", ["Executar lógica SQL no servidor da base de dados", "Armazenar imagens", "Criar cabos", "Editar apresentações"], 0, "Procedimentos guardados executam instruções no servidor."],
          ["Para que serve uma trigger?", ["Ligar redes", "Executar código automaticamente após alterações na base de dados", "Gerar som", "Imprimir documentos"], 1, "Disparadores (triggers) reagem a eventos de dados."],
          ["Para que serve uma view?", ["Armazenar memória", "Criar redes", "Apresentar dados de uma consulta guardada como uma tabela", "Imprimir"], 2, "Views simplificam o acesso a dados."],
          ["Para que serve um índice composto?", ["Ler livros", "Criar cabos", "Comprimir ficheiros", "Acelerar consultas que usam vários campos"], 3, "Índices compostos melhoram consultas multi-campo."],
          ["Para que serve uma função hash?", ["Produzir um resumo de tamanho fixo dos dados", "Criar cópias exatas", "Comprimir vídeos", "Criar passwords"], 0, "Hash é usado para integridade e senhas."],
          ["O que é uma cifra de bloco?", ["Função que nunca usa chave", "Cifra que transforma dados em blocos de tamanho fixo com uma chave", "Tipo de comprimido", "Rede local"], 1, "Cifras de bloco processam dados em blocos."],
          ["O que é uma chave pública?", ["Chave secreta que nunca se partilha", "Tipo de disco", "Chave que pode ser partilhada para cifrar ou verificar assinaturas", "Programa antivírus"], 2, "Chave pública faz parte do par assimétrico."],
          ["Para que serve um certificado digital?", ["Armazenar discos", "Editar textos", "Criar redes", "Associar uma identidade a uma chave pública"], 3, "Certificados validam identidades digitais."],
          ["O que é uma VPN?", ["Ligação segura e cifrada através de uma rede pública", "Rede sem cifragem", "Tipo de armazenamento", "Programa antivírus"], 0, "VPN cria um canal seguro."],
          ["Para que serve uma firewall de aplicação?", ["Aumentar RAM", "Filtrar comunicações com base nas regras da aplicação", "Comprimir discos", "Gerar documentos"], 1, "Firewalls de aplicação filtram comunicações segundo regras definidas."],
          ["O que é IDS/IPS?", ["Tipos de discos", "Programas de edição", "Sistemas que detetam ou previnem intrusões na rede", "Formatos de imagem"], 2, "IDS deteta intrusões; IPS pode bloqueá-las."],
        ],
        "Muito Difícil": [
          ["Para que serve o algoritmo quicksort?", ["Comprimir dados", "Criar redes", "Proteger passwords", "Ordenar elementos dividindo-os em partições em torno de pivôs"], 3, "Quicksort escolhe pivôs e organiza as partições."],
          ["Qual é a complexidade média do quicksort?", ["O(n log n)", "O(n²) sempre", "O(1)", "O(2ⁿ)"], 0, "A ordenação média do quicksort é O(n log n)."],
          ["O que é uma pilha?", ["Estrutura com acesso pelo fundo apenas", "Estrutura de dados com acesso no topo, segundo o princípio LIFO", "Tipo de rede", "Ficheiro comprimido"], 1, "Pilha: o último a entrar é o primeiro a sair."],
          ["O que é uma fila?", ["Estrutura sem ordem", "Tipo de memória", "Estrutura de dados com remoção pelo início, segundo o princípio FIFO", "Programa antivírus"], 2, "Fila: o primeiro a entrar é o primeiro a sair."],
          ["O que é uma árvore binária?", ["Tabela de duas colunas", "Tipo de rede", "Ficheiro executável", "Estrutura em que cada nó tem no máximo dois filhos"], 3, "Árvores binárias têm até dois filhos por nó."],
          ["O que é uma tabela hash?", ["Estrutura que usa uma função hash para aceder rapidamente a registos", "Tabela sem índices", "Tipo de cabo", "Programa de edição"], 0, "Tabelas hash permitem acesso rápido por chave."],
          ["O que é um grafo?", ["Tabela relacional", "Estrutura formada por vértices conectados por arestas", "Tipo de memória", "Ficheiro de som"], 1, "Grafos representam relações entre entidades."],
          ["O que é um caminho mínimo?", ["Caminho mais longo", "Tipo de rede", "Caminho entre nós com o menor custo num grafo", "Ficheiro comprimido"], 2, "Caminhos mínimos têm o menor custo total."],
          ["O que é uma rede neural?", ["Tipo de hardware", "Rede de cabos", "Base de dados", "Modelo de IA inspirado em neurónios artificiais conectados"], 3, "Redes neurais aprendem padrões a partir de dados."],
          ["O que é machine learning supervisionado?", ["Aprendizagem a partir de exemplos com respostas conhecidas", "Aprendizagem sem dados", "Tipo de rede", "Programa antivírus"], 0, "Aprendizagem supervisionada usa exemplos rotulados."],
          ["O que é machine learning não supervisionado?", ["Aprendizagem apenas com respostas corretas", "Identificação de padrões em dados sem rótulos previamente definidos", "Tipo de disco", "Rede local"], 1, "Aprendizagem não supervisionada encontra estruturas nos dados."],
          ["O que é deep learning?", ["Tipo de processador", "Compressão de dados", "Aprendizagem profunda com redes neurais de muitas camadas", "Rede sem fios"], 2, "Deep learning usa muitas camadas de redes neurais."],
          ["O que é um contentor?", ["Tipo de disco", "Rede local", "Ficheiro comprimido", "Ambiente izolado que inclui aplicação e dependências"], 3, "Contentores isolam aplicações e dependências."],
          ["O que é Kubernetes?", ["Plataforma para gerir contentores em vários servidores", "Tipo de processador", "Programa antivírus", "Dispositivo de impressão"], 0, "Kubernetes orquestra contentores."],
          ["O que é uma API REST?", ["Tipo de rede", "API que usa métodos HTTP e recursos identificados por URLs", "Ficheiro JSON", "Programa antivírus"], 1, "API REST usa HTTP para comunicar recursos."],
          ["O que é JSON?", ["Tipo de processador", "Rede local", "Formato textual para representar dados estruturados", "Memória RAM"], 2, "JSON representa objetos, listas e valores."],
          ["Para que serve uma base de dados NoSQL?", ["Armazenar apenas texto", "Criar redes", "Gerar energia", "Armazenar dados com modelos flexíveis além das tabelas relacionais"], 3, "NoSQL oferece modelos documentais, chave-valor e grafo."],
          ["O que é uma transação distribuída?", ["Transação que envolve vários sistemas ou bases de dados", "Tipo de impressora", "Ficheiro de texto", "Rede sem fios"], 0, "Transações distribuídas coordenam vários recursos."],
          ["O que é blockchain?", ["Tipo de disco", "Registo distribuído de blocos ligados criptograficamente", "Programa de edição", "Rede local"], 1, "Blockchain mantém registos ligados e verificáveis."],
          ["O que é criptografia homomórfica?", ["Compressão sem perda", "Hash reversível", "Cifragem que permite cálculos sobre dados cifrados sem os decifrar", "Rede sem configuração"], 2, "Criptografia homomórfica permite processamento sobre dados cifrados."],
          ["Para que serve uma rede SDN?", ["Criar cabos", "Aumentar RAM", "Imprimir documentos", "Centralizar o controlo da rede por software"], 3, "SDN separa o controlo do encaminhamento."],
        ],
      },
    };
    BLOCO.classes.forEach(function (cla) {
      BLOCO.dados[cla] = BLOCO.dados[cla] || {};
      var info = BLOCO.dados[cla]["Informática"] = BLOCO.dados[cla]["Informática"] || {};
      BLOCO.niveis.forEach(function (niv) {
        info[niv] = (info[niv] || []).concat((extras[cla] && extras[cla][niv]) || []);
      });
    });
  })();

  /* ======================= API de leitura ============================= */

  /* Devolve a lista de perguntas (formato Firestore) que correspondem ao filtro.
     filtro = {classe:"7ª Classe"|"*", disciplina:"Matemática", nivel:"Fácil"|"*"} */
  function perguntasDoBloco(filtro) {
    filtro = filtro || {};
    var classes =
      !filtro.classe || filtro.classe === "*" ? BLOCO.classes : [filtro.classe];
    var niveis =
      !filtro.nivel || filtro.nivel === "*" ? BLOCO.niveis : [filtro.nivel];
    var saida = [];
    classes.forEach(function (cla) {
      var disc = BLOCO.dados[cla];
      if (!disc) return;
      var lista = disc[filtro.disciplina];
      if (!lista) return;
      niveis.forEach(function (niv) {
        (lista[niv] || []).forEach(function (q) {
          saida.push({
            ministerio: BLOCO.ministerio,
            nivel: BLOCO.nivel,
            curso: BLOCO.curso,
            classe: cla,
            disciplina: filtro.disciplina,
            pergunta: q[0],
            opcoes: q[1].slice(),
            correta: q[2],
            dificuldade: niv,
            explicacao: q[3] || "",
            bloco: "iciclo",
          });
        });
      });
    });
    return saida;
  }

  /* Lista TODAS as perguntas do bloco (para cache offline / importação) */
  function todasPerguntasDoBloco() {
    var acc = [];
    Object.keys(BLOCO.dados).forEach(function (cla) {
      Object.keys(BLOCO.dados[cla]).forEach(function (d) {
        acc = acc.concat(perguntasDoBloco({ classe: cla, disciplina: d }));
      });
    });
    return acc;
  }

  /* Contagens: por disciplina, por nível e total */
  function estatisticasDoBloco() {
    var porDisc = {}, porNivel = {}, porClasse = {}, total = 0;
    BLOCO.classes.forEach(function (cla) {
      porClasse[cla] = 0;
      var d = BLOCO.dados[cla] || {};
      Object.keys(d).forEach(function (disc) {
        Object.keys(d[disc]).forEach(function (niv) {
          var n = (d[disc][niv] || []).length;
          total += n;
          porClasse[cla] += n;
          porDisc[disc] = (porDisc[disc] || 0) + n;
          porNivel[niv] = (porNivel[niv] || 0) + n;
        });
      });
    });
    return { total: total, porDisc: porDisc, porNivel: porNivel, porClasse: porClasse };
  }

  /* Quantas perguntas existem numa célula (classe+disciplina+nível) */
  function contarCelula(classe, disciplina, nivel) {
    var d = BLOCO.dados[classe];
    if (!d || !d[disciplina]) return 0;
    return (d[disciplina][nivel] || []).length;
  }

  /* ======================= Jogo do bloco ============================== */

  function baralhar(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  /* Baralha as opções mantendo a resposta correcta apontada */
  function baralharOpcoes(p) {
    var pares = p.opcoes.map(function (o, i) {
      return { o: o, certa: i === p.correta };
    });
    baralhar(pares);
    var novas = pares.map(function (x) {
      return x.o;
    });
    var idx = 0;
    pares.forEach(function (x, i) {
      if (x.certa) idx = i;
    });
    p.opcoes = novas;
    p.correta = idx;
    return p;
  }

  /* ================== IMAGENS NAS PERGUNTAS ==========================
     O ecrã do quiz só mostrava texto; as perguntas do Pré-Escolar (e as
     que têm desenhos) precisam de mostrar a imagem. Aqui passa a ser
     suportado, sem mexer no resto do app:
       - campo da pergunta: imagem / imagemUrl / img / foto / image
       - opção que é um link de imagem (ex.: https://.../bola.png)
       - campo opcional opcoesImagens: [urlA, urlB, urlC, urlD]            */

  function urlDeImagem(p) {
    if (!p) return "";
    var campos = ["imagem", "imagemUrl", "imagem_url", "img", "foto", "image"];
    for (var i = 0; i < campos.length; i++) {
      var v = p[campos[i]];
      if (typeof v === "string" && v.trim()) return v.trim();
    }
    return "";
  }

  function ehUrlImagem(txt) {
    return (
      typeof txt === "string" &&
      /^(https?:)?\/\/\S+\.(png|jpe?g|gif|webp|svg|bmp)(\?\S*)?$/i.test(txt.trim())
    );
  }

  function textoDe(el) {
    return (el && (el.textContent || el.innerText) || "").trim();
  }

  function escaparAttr(t) {
    return String(t == null ? "" : t)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /* Limpa o valor recebido e apresenta as várias formas de o abrir:
     - link normal, link dentro de <img src="...">, markdown ![](url)
     - Google Drive (file/d/ID/view)  -> thumbnail directo
     - Dropbox (?dl=0)                -> ?raw=1
     - http://                       -> tenta primeiro https://
     - caminho relativo (imagens/x.png) -> resolvido contra a página     */
  function candidatosDeImagem(valor) {
    var u = String(valor == null ? "" : valor)
      .trim()
      .replace(/^["']|["']$/g, "");
    if (!u) return [];

    var mHtml = u.match(/<img[^>]+src=["']([^"']+)["']/i);
    if (mHtml) u = mHtml[1].trim();
    var mMd = u.match(/!\[[^\]]*\]\(([^)\s]+)[^)]*\)/);
    if (mMd) u = mMd[1].trim();

    if (/^data:image\//i.test(u)) return [u];

    var lista = [];

    /* Google Drive (link de partilha -> imagem directa) */
    var drive = u.match(
      /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&(?:amp;)?)?id=)([\w-]{10,})/
    );
    if (drive) {
      lista.push("https://drive.google.com/thumbnail?id=" + drive[1] + "&sz=w1200");
      lista.push("https://drive.google.com/uc?export=view&id=" + drive[1]);
    }

    /* Dropbox */
    if (/dropbox\.com/i.test(u)) {
      if (/[?&]dl=/i.test(u)) lista.push(u.replace(/([?&])dl=\d/i, "$1raw=1"));
      if (/[?&]raw=/i.test(u)) lista.push(u);
      if (!/\?/i.test(u)) lista.push(u + "?raw=1");
    }

    /* protocolo relativo e http -> https */
    if (/^\/\//.test(u)) u = (location.protocol || "https:") + u;
    if (/^http:\/\//i.test(u)) lista.push(u.replace(/^http:/i, "https:"));
    if (/^https?:\/\//i.test(u)) lista.push(u);
    else {
      /* caminho relativo (ex.: imagens/pre-escolar/1.png) */
      lista.push(u);
      try {
        lista.push(new URL(u, (location.href || "")).href);
      } catch (e) {}
      /* tentativas úteis para imagens guardadas no próprio site */
      var rel = u.replace(/^\.?\//, "");
      var bases = [rel, rel.toLowerCase()];
      ["imagens/", "fotos/", "img/", "imgs/", "assets/"].forEach(function (pre) {
        bases.push(pre + rel, pre + rel.toLowerCase());
      });
      bases.forEach(function (cada) {
        try {
          lista.push(new URL(cada, (location.href || "")).href);
        } catch (e) {}
        /* o mesmo ficheiro com outra extensão (PNG/JPG/etc.) */
        var m = cada.match(/^(.*)\.(png|jpe?g|webp|gif|svg|bmp)$/i);
        if (m) {
          ["png", "jpg", "jpeg", "webp", "gif"].forEach(function (ext) {
            if (ext !== m[2].toLowerCase()) {
              try {
                lista.push(new URL(m[1] + "." + ext, (location.href || "")).href);
              } catch (e) {}
            }
          });
        }
      });
    }
    lista.push(u.replace(/ /g, "%20"));

    return lista.filter(function (x, i, a) {
      return x && a.indexOf(x) === i;
    });
  }

  /* No Pré-Escolar o campo "imagem" guarda EMOJIS (🍎, 🐶, 🍎🍎🍎) e não links.
     Aqui decide-se o que desenhar: imagem (link/caminho) ou emoji grande.   */
  function pareceUrlOuCaminho(v) {
    var t = String(v == null ? "" : v).trim();
    if (!t) return false;
    if (/^(https?:|data:)/i.test(t)) return true;
    if (/\.(png|jpe?g|gif|webp|svg|bmp)(\?\S*)?$/i.test(t)) return true;
    if (/^[\w.\/\\-]+$/.test(t) && /[\/]/.test(t)) return true;
    return false;
  }

  function temEmoji(t) {
    return /[\u2600-\u27BF\u2190-\u21FF\u2B00-\u2BFF\uD83C-\uDBFF\uDC00-\uDFFF]/.test(
      String(t || "")
    );
  }

  /* conta símbolos (emoji ocupa 2 unidades UTF-16; conta-se como 1) */
  function contarSimbolos(t) {
    var s = String(t || "").replace(/\s/g, "");
    var n = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) i++;
      n++;
    }
    return n;
  }

  function mostrarEmoji(el, valor, ehOpcao) {
    var t = String(valor || "").trim();
    var n = contarSimbolos(t);
    var tamanho = ehOpcao ? 28 : n > 12 ? 30 : n > 6 ? 36 : n > 3 ? 46 : 64;
    var div = document.createElement("div");
    div.textContent = t;
    div.setAttribute("data-emoji", "1");
    div.style.cssText =
      "font-size:" +
      tamanho +
      "px;line-height:1.3;text-align:center;letter-spacing:4px;" +
      "margin:6px 0;word-break:break-word;font-family:'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif";
    el.appendChild(div);
  }

  /* Decide sozinho: emoji -> desenha grande; link/caminho -> tenta carregar */
  function mostrarMidia(el, valor, ehOpcao, descricao) {
    var v = String(valor == null ? "" : valor).trim();
    if (!v) return false;
    if (pareceUrlOuCaminho(v)) return carregarImagem(el, v, ehOpcao, descricao);
    mostrarEmoji(el, v, ehOpcao);
    return true;
  }

  /* Mostra a imagem com todas as alternativas; só no fim dá erro.
     (não usa onerror inline: não há CSP, mas mantém-se isolado do app)   */
  function carregarImagem(el, valor, ehOpcao, descricao) {
    var urls = candidatosDeImagem(valor);
    if (!urls.length) return false;
    var i = 0;
    var img = document.createElement("img");
    img.alt = descricao || (ehOpcao ? "Imagem de uma opção de resposta" : "Imagem ilustrativa da pergunta");
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    img.style.cssText = ehOpcao
      ? "height:64px;display:block;margin:0 auto;border-radius:8px"
      : "width:100%;max-width:420px;display:block;margin:0 auto;border-radius:12px;background:#f1f5f9";

    img.onload = function () {
      el.innerHTML = "";
      el.appendChild(img);
    };
    img.onerror = function () {
      i++;
      if (i < urls.length) {
        img.src = urls[i];
        return;
      }
      el.innerHTML = "";
      var ehLocal = !/^https?:|^data:/i.test(String(valor).trim());
      var aviso = document.createElement("div");
      aviso.style.cssText =
        "font-size:12px;color:#b45309;background:#fffbeb;border:1px solid #fde68a;" +
        "border-radius:10px;padding:8px;text-align:center";
      var msg;
      if (navigator.onLine === false) {
        msg = "📴 Sem internet — a imagem aparece quando voltares a ter rede.";
      } else if (ehLocal) {
        msg =
          "⚠️ A imagem <b>não está no site</b> (ficheiro em falta).<br>" +
          '<span style="font-size:10px;color:#94a3b8;word-break:break-all">' +
          escaparAttr(String(valor)) +
          "</span>";
      } else {
        msg =
          "⚠️ A imagem desta pergunta não carregou." +
          '<br><a href="' +
          escaparAttr(valor) +
          '" target="_blank" rel="noopener noreferrer" style="color:#2563eb">Abrir o link da imagem</a>' +
          '<br><span style="font-size:10px;color:#94a3b8;word-break:break-all">' +
          escaparAttr(String(valor).slice(0, 120)) +
          "</span>";
      }
      aviso.innerHTML = msg;
      el.appendChild(aviso);
    };

    img.src = urls[0];
    el.appendChild(img);

    /* se ficou sem net, tenta outra vez quando voltar */
    if (!window.__imgRetryLigado) {
      window.__imgRetryLigado = true;
      window.addEventListener("online", function () {
        var imagens = document.querySelectorAll("#imgPergunta img, #opcoes .opt img");
        Array.prototype.forEach.call(imagens, function (im) {
          if (!im.complete || im.naturalWidth === 0) {
            var s2 = im.src;
            im.src = "";
            im.src = s2;
          }
        });
      });
    }
    return true;
  }

  function desenharMidiaDaPergunta(pForcado) {
    var p =
      pForcado ||
      (typeof perguntas !== "undefined" && perguntas ? perguntas[indice] : null);
    if (!p) return;
    var txt = document.getElementById("txtPergunta");
    var opcoes = document.getElementById("opcoes");
    var caixa = document.getElementById("imgPergunta");
    if (!caixa) {
      caixa = document.createElement("div");
      caixa.id = "imgPergunta";
      caixa.style.cssText = "margin:10px 0";
      if (txt && txt.parentNode) txt.parentNode.insertBefore(caixa, txt);
      else if (opcoes && opcoes.parentNode)
        opcoes.parentNode.insertBefore(caixa, opcoes);
    }
    caixa.innerHTML = "";

    var url = urlDeImagem(p);

    /* também aceita o link dentro do texto ou markdown */
    if (!url && txt) {
      var t = textoDe(txt);
      var mHtml = t.match(/<img[^>]+src=["']([^"']+)["']/i);
      var mMd = t.match(/!\[[^\]]*\]\(([^)\s]+)/);
      if (mHtml) {
        url = mHtml[1];
        txt.textContent = t.replace(mHtml[0], "").trim();
      } else if (mMd) {
        url = mMd[1];
        txt.textContent = t.replace(mMd[0], "").trim();
      } else if (ehUrlImagem(t) || /^https?:\/\/\S+$/i.test(t)) {
        url = t;
        txt.textContent = "";
      }
    }
    if (url) {
      var descricaoPergunta = p.pergunta ? "Imagem associada à pergunta: " + p.pergunta : "";
      mostrarMidia(caixa, url, false, descricaoPergunta);
    }

    /* opções que são desenhos (pré-escolar) */
    if (opcoes) {
      Array.prototype.forEach.call(
        opcoes.querySelectorAll(".opt"),
        function (el, i) {
          var fonte = "";
          if (Array.isArray(p.opcoesImagens) && p.opcoesImagens[i])
            fonte = String(p.opcoesImagens[i]).trim();
          else if (ehUrlImagem(textoDe(el))) fonte = textoDe(el);
          if (fonte) {
            var descricaoOpcao = textoDe(el);
            el.innerHTML = "";
            mostrarMidia(el, fonte, true, "Imagem da opção: " + descricaoOpcao);
          } else if (temEmoji(textoDe(el)) && contarSimbolos(textoDe(el)) <= 4) {
            var so = textoDe(el);
            el.innerHTML = "";
            mostrarEmoji(el, so, true);
          }
        }
      );
    }
  }

  /* ============ Diagnóstico dos links de imagem (ADM) =================
     Lista as imagens das perguntas guardadas no telemóvel e diz quais
     abrem e quais estão quebradas, para se corrigir o link certo.       */

  window.diagnosticarImagens = function () {
    var antigo = document.getElementById("modalDiagnostico");
    if (antigo) antigo.remove();
    var lista = [];
    try {
      var cache =
        typeof getCachePerguntas === "function" ? getCachePerguntas() : [];
      cache.forEach(function (q) {
        var u = urlDeImagem(q);
        if (u) lista.push({ url: u, de: (q.classe || "") + " " + (q.disciplina || "") });
        if (Array.isArray(q.opcoesImagens))
          q.opcoesImagens.forEach(function (x) {
            if (x) lista.push({ url: String(x), de: "opção · " + (q.disciplina || "") });
          });
      });
    } catch (e) {}

    var modal = document.createElement("div");
    modal.id = "modalDiagnostico";
    modal.className = "modal";
    modal.innerHTML =
      '<div class="modalBox"><h3>🔍 Diagnóstico de imagens</h3>' +
      '<p id="diagResumo" style="font-size:13px">A testar…</p><div id="diagLista"></div>' +
      '<button class="blue" id="diagCopiar">📋 Copiar links que não abrem</button>' +
      '<button class="sec" onclick="document.getElementById(\'modalDiagnostico\').remove()">Fechar</button></div>';
    document.body.appendChild(modal);

    var div = document.getElementById("diagLista");
    var resumo = document.getElementById("diagResumo");

    if (!lista.length) {
      resumo.textContent =
        "Não encontrei perguntas com imagem guardadas neste telemóvel. Abre a disciplina uma vez com internet e volta a tentar.";
      return;
    }

    var ok = 0,
      mau = 0,
      feitos = 0,
      falhados = [];
    lista.slice(0, 40).forEach(function (item) {
      var linha = document.createElement("div");
      linha.className = "itemPerg";
      linha.innerHTML =
        '<span class="diagEstado">⏳ a testar…</span><br><small style="word-break:break-all">' +
        escaparAttr(item.url) +
        "</small><br><small style='color:#64748b'>" +
        escaparAttr(item.de) +
        "</small>";
      div.appendChild(linha);
      var estado = linha.querySelector(".diagEstado");
      if (!pareceUrlOuCaminho(item.url)) {
        estado.textContent = "🙂 desenhada com emoji";
        estado.style.color = "#15803d";
        ok++;
        feitos++;
        resumo.textContent = feitos + " testadas · ✅ " + ok + " · ❌ " + mau;
        return;
      }
      var marcado = false;
      var marcar = function (txt, cor) {
        if (marcado) return;
        marcado = true;
        estado.textContent = txt;
        estado.style.color = cor;
        fim();
      };
      var limite = setTimeout(function () {
        mau++;
        falhados.push(item.url);
        marcar("⏱ sem resposta", "#b45309");
      }, 8000);

      var im = new Image();
      im.referrerPolicy = "no-referrer";
      im.onload = function () {
        clearTimeout(limite);
        ok++;
        marcar("✅ abre", "#15803d");
      };
      im.onerror = function () {
        clearTimeout(limite);
        mau++;
        falhados.push(item.url);
        marcar(
          /^https?:|^data:/i.test(item.url)
            ? "❌ link não abre"
            : "❌ ficheiro não está no site",
          "#b91c1c"
        );
      };
      im.src = candidatosDeImagem(item.url)[0] || item.url;
    });

    function fim() {
      feitos++;
      resumo.textContent =
        feitos + " de " + Math.min(lista.length, 40) + " testadas · ✅ " + ok + " · ❌ " + mau;
      if (feitos === Math.min(lista.length, 40))
        resumo.textContent += " — usa o botão abaixo para copiar os que falham.";
    }

    var bc = document.getElementById("diagCopiar");
    if (bc)
      bc.onclick = function () {
        var texto = falhados.join("\n") || "Todos os links abriram.";
        try {
          navigator.clipboard.writeText(texto);
          bc.textContent = "✅ Copiado (" + falhados.length + ")";
        } catch (e) {
          prompt("Copia esta lista:", texto);
        }
      };
  };

  /* ================== VERSÃO / ACTUALIZAÇÃO ==========================
     GitHub Pages guarda o index.html em cache. Além das meta tags
     anti-cache, a app verifica versao.txt: se o ficheiro publicado for
     mais recente, aparece um aviso para actualizar com um toque.        */

  var APP_VERSAO = "2026-12-27.23";

  function mostrarVersao() {
    var el = document.getElementById("versaoApp");
    if (el) el.textContent = "Bloco I Ciclo · versão " + APP_VERSAO;
  }

  function avisoNovaVersao() {
    if (document.getElementById("avisoNovaVersao")) return;
    var b = document.createElement("div");
    b.id = "avisoNovaVersao";
    b.style.cssText =
      "position:fixed;left:10px;right:10px;top:10px;z-index:200;background:#2563eb;color:#fff;" +
      "border-radius:12px;padding:10px 14px;font-size:14px;font-weight:bold;text-align:center;" +
      "box-shadow:0 6px 20px rgba(0,0,0,.25);cursor:pointer";
    b.textContent = "🔄 Versão nova disponível — toca para actualizar";
    b.onclick = function () {
      location.href = location.pathname + "?v=" + Date.now();
    };
    document.body.appendChild(b);
  }

  function verificarVersao() {
    if (typeof fetch !== "function") return;
    try {
      fetch("versao.txt?_=" + Date.now(), { cache: "no-store" })
        .then(function (r) {
          return r && r.ok ? r.text() : "";
        })
        .then(function (t) {
          var v = (t || "").trim();
          if (v && v !== APP_VERSAO) avisoNovaVersao();
        })
        .catch(function () {});
    } catch (e) {}
  }

  /* ======== Cronómetro POR PERGUNTA (contagem decrescente) ==========
     - Cada pergunta tem um tempo limite (20/30/45/60 s ou sem limite).
     - Se o tempo acabar, a resposta conta como ERRADA e a correcta é
       destacada (para se aprender na hora).
     - Depois de responder, a explicação fica no ecrã até se tocar em
       "Continuar →": ninguém é atropelado pela passagem automática.      */

  var _relogioTimer = null,
    _relogioInicio = 0,
    _relogioTotal = 0;

  var modoBloco = {
    ativo: false,
    segundos: 30, /* 0 = sem limite */
    timer: null,
    restante: 0,
    respondida: false,
  };

  function fmtTempo(ms) {
    var s = Math.floor(ms / 1000),
      m = Math.floor(s / 60);
    s = s % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function elementoRelogio() {
    var el = document.getElementById("relogioBloco");
    if (el) return el;
    el = document.createElement("div");
    el.id = "relogioBloco";
    el.style.cssText =
      "position:fixed;right:10px;bottom:78px;z-index:70;background:#0f172a;color:#fff;" +
      "padding:8px 14px;border-radius:999px;font-weight:bold;text-align:center;line-height:1.2;" +
      "box-shadow:0 4px 14px rgba(0,0,0,.28);display:none;flex-direction:column;min-width:96px";
    document.body.appendChild(el);
    return el;
  }

  function pintarRelogio() {
    var el = elementoRelogio();
    var idx = (typeof indice === "number" ? indice : 0) + 1;
    var total =
      _relogioTotal ||
      (typeof perguntas !== "undefined" && perguntas.length) ||
      0;
    var totalTempo = _relogioInicio ? fmtTempo(Date.now() - _relogioInicio) : "00:00";
    if (modoBloco.ativo && modoBloco.segundos > 0) {
      var seg = Math.max(0, modoBloco.restante);
      el.innerHTML =
        '<span style="font-size:17px">⏳ ' +
        fmtTempo(seg * 1000) +
        "</span>" +
        '<span style="opacity:.7;font-size:11px">pergunta ' +
        Math.min(idx, total) +
        "/" +
        total +
        " · total " +
        totalTempo +
        "</span>";
      el.style.background = seg <= 5 ? "#b91c1c" : seg <= 10 ? "#b45309" : "#0f172a";
    } else {
      el.innerHTML =
        '<span style="font-size:15px">⏱ ' +
        totalTempo +
        "</span>" +
        '<span style="opacity:.7;font-size:11px">pergunta ' +
        Math.min(idx, total) +
        "/" +
        total +
        "</span>";
      el.style.background = "#0f172a";
    }
  }

  function pararTudo() {
    if (_relogioTimer) {
      clearInterval(_relogioTimer);
      _relogioTimer = null;
    }
    if (modoBloco.timer) {
      clearInterval(modoBloco.timer);
      modoBloco.timer = null;
    }
    var el = document.getElementById("relogioBloco");
    if (el) el.style.display = "none";
    var b = document.getElementById("btnContinuarBloco");
    if (b) b.style.display = "none";
    var ex = document.getElementById("explicacao");
    if (ex) ex.classList.add("hide");
  }

  function iniciarRelogio(total) {
    if (_relogioTimer) clearInterval(_relogioTimer);
    _relogioInicio = Date.now();
    _relogioTotal = total || 0;
    var el = elementoRelogio();
    el.style.display = "flex";
    pintarRelogio();
    _relogioTimer = setInterval(pintarRelogio, 500);
  }

  function iniciarPerguntaCronometro() {
    if (modoBloco.timer) {
      clearInterval(modoBloco.timer);
      modoBloco.timer = null;
    }
    modoBloco.respondida = false;
    modoBloco.restante = modoBloco.segundos;
    pintarRelogio();
    if (!modoBloco.segundos) return; /* sem limite */
    modoBloco.timer = setInterval(function () {
      modoBloco.restante--;
      pintarRelogio();
      if (modoBloco.restante <= 0) {
        clearInterval(modoBloco.timer);
        modoBloco.timer = null;
        responderBloco(null, null); /* tempo esgotado -> errada */
      }
    }, 1000);
  }

  function botaoContinuar() {
    var b = document.getElementById("btnContinuarBloco");
    if (b) return b;
    var op = document.getElementById("opcoes");
    if (!op || !op.parentNode) return null;
    b = document.createElement("button");
    b.id = "btnContinuarBloco";
    b.className = "blue";
    b.style.display = "none";
    b.onclick = continuarBloco;
    op.parentNode.insertBefore(b, op.nextSibling);
    return b;
  }

  function responderBloco(escolha, el) {
    if (modoBloco.respondida) return;
    modoBloco.respondida = true;
    if (modoBloco.timer) {
      clearInterval(modoBloco.timer);
      modoBloco.timer = null;
    }
    var p = perguntas[indice];
    if (!p) return;
    var acertou = escolha !== null && escolha === p.correta;
    var opts = document.querySelectorAll("#opcoes .opt");
    Array.prototype.forEach.call(opts, function (o) {
      o.style.pointerEvents = "none";
    });
    if (acertou) {
      if (el) el.classList.add("certo");
      acertos = acertos + 1;
      XP = XP + 10;
      estrelas = estrelas + 1;
      totalAcertos = totalAcertos + 1;
      if (typeof atualizarHeader === "function") atualizarHeader();
      if (typeof guardarProgresso === "function") guardarProgresso();
    } else {
      if (el) el.classList.add("errado");
      if (opts[p.correta]) opts[p.correta].classList.add("certo");
    }
    /* explicação: aparece sempre (certa ou errada) e fica até ao Continuar */
    var ex = document.getElementById("explicacao");
    if (ex) {
      var partes = [];
      if (escolha === null) partes.push("⏳ Tempo esgotado — contou como errada.");
      if (p.explicacao) partes.push("💡 " + p.explicacao);
      if (partes.length) {
        ex.innerText = partes.join(" ");
        ex.classList.remove("hide");
      }
    }
    var b = botaoContinuar();
    if (b) {
      b.style.display = "block";
      b.textContent =
        indice + 1 < perguntas.length ? "Continuar →" : "Ver resultado →";
    }
    var ct = document.getElementById("contTitulo");
    if (ct) ct.innerText = disciplinaAtual || "";
    var cs = document.getElementById("contSub");
    if (cs) cs.innerText = p.pergunta || "";
    pintarRelogio();
  }

  function continuarBloco() {
    var b = document.getElementById("btnContinuarBloco");
    if (b) b.style.display = "none";
    var ex = document.getElementById("explicacao");
    if (ex) ex.classList.add("hide");
    indice = indice + 1;
    if (indice < perguntas.length) mostrarPergunta();
    else terminar();
  }

  /* Liga o cronómetro ao quiz, sem mexer no resto do app */
  function ligarAoApp() {
    if (window.__relogioBlocoLigado) return;
    if (typeof terminar !== "function" || typeof responder !== "function") return;
    window.__relogioBlocoLigado = true;

    var _terminar = terminar;
    terminar = function () {
      var ms = _relogioInicio ? Date.now() - _relogioInicio : 0;
      var teveTempo = modoBloco.ativo;
      modoBloco.ativo = false;
      _relogioInicio = 0;
      pararTudo();
      var r = _terminar.apply(this, arguments);
      if (teveTempo && ms > 1500) {
        var msg = document.getElementById("mensagem");
        if (msg) msg.innerText += " · ⏱ Tempo: " + fmtTempo(ms);
      }
      return r;
    };

    if (typeof voltarHome === "function") {
      var _voltar = voltarHome;
      voltarHome = function () {
        modoBloco.ativo = false;
        _relogioInicio = 0;
        pararTudo();
        return _voltar.apply(this, arguments);
      };
    }

    var _responder = responder;
    responder = function (escolha, el) {
      if (modoBloco.ativo) return responderBloco(escolha, el);
      return _responder.apply(this, arguments);
    };

    /* sair do quiz pelo menu de baixo também pára o cronómetro */
    if (typeof irPara === "function") {
      var _ir = irPara;
      irPara = function () {
        if (modoBloco.ativo) {
          modoBloco.ativo = false;
          _relogioInicio = 0;
          pararTudo();
        }
        return _ir.apply(this, arguments);
      };
    }

    var _mostrar = mostrarPergunta;
    mostrarPergunta = function () {
      var r = _mostrar.apply(this, arguments);
      try {
        desenharMidiaDaPergunta();
      } catch (e) {}
      /* Vale para TODOS os quizzes (bloco, disciplina normal, preparatório) */
      modoBloco.ativo = true;
      modoBloco.segundos = lerSegundosDoCartao();
      if (!_relogioInicio)
        iniciarRelogio(
          typeof perguntas !== "undefined" && perguntas ? perguntas.length : 0
        );
      botaoContinuar();
      var ex = document.getElementById("explicacao");
      if (ex) ex.classList.add("hide");
      /* mostra a disciplina de origem quando a pergunta vem do banco do curso */
      try {
        var cont = document.getElementById("contador");
        var atual =
          typeof perguntas !== "undefined" && perguntas ? perguntas[indice] : null;
        if (cont && atual && atual.revisao)
          cont.textContent =
            "Pergunta " +
            (indice + 1) +
            " de " +
            perguntas.length +
            " · revisão de " +
            atual.revisao;
        else if (cont && atual && atual.gerada)
          cont.textContent =
            "Pergunta " + (indice + 1) + " de " + perguntas.length + " · gerada agora";
      } catch (e) {}
      iniciarPerguntaCronometro();
      return r;
    };
  }

  /* Tempo por pergunta escolhido no cartão (guardado no telemóvel) */
  function lerSegundosDoCartao() {
    var sel = document.getElementById("blocoTempo");
    var v = sel ? parseInt(sel.value, 10) : NaN;
    if (isNaN(v)) {
      try {
        v = parseInt(localStorage.getItem("brain_bloco_segundos"), 10);
      } catch (e) {}
    }
    if (isNaN(v)) v = 30;
    try {
      localStorage.setItem("brain_bloco_segundos", String(v));
    } catch (e) {}
    return v;
  }

  function iniciarQuizBloco(lista, titulo) {
    /* Reutiliza o ecrã de quiz do app (variáveis globais do index.html) */
    if (typeof mostrarPergunta !== "function") {
      alert("O app principal não carregou (index.html). Recarrega a página.");
      return;
    }
    perguntas = lista;          /* eslint-disable-line no-global-assign */
    indice = 0;                 /* eslint-disable-line no-global-assign */
    acertos = 0;                /* eslint-disable-line no-global-assign */
    try {
      disciplinaAtual = titulo; /* eslint-disable-line no-global-assign */
    } catch (e) {}
    ["telaHome", "telaPraticar", "telaDesafios", "telaRanking", "telaPerfil", "telaFim", "telaADM"].forEach(
      function (id) {
        var e = document.getElementById(id);
        if (e) e.classList.add("hide");
      }
    );
    var q = document.getElementById("telaQuiz");
    if (q) q.classList.remove("hide");
    var st = document.getElementById("status");
    if (st) st.innerText = "";
    var ct = document.getElementById("contTitulo");
    if (ct) ct.innerText = titulo;
    ligarAoApp();
    modoBloco.ativo = true;
    modoBloco.segundos = lerSegundosDoCartao();
    modoBloco.respondida = false;
    iniciarRelogio(lista.length);
    mostrarPergunta();
  }

  /* Botão principal do cartão */
  window.comecarBlocoICiclo = function () {
    var cla = (document.getElementById("blocoClasse") || {}).value || "*";
    var disc = (document.getElementById("blocoDisc") || {}).value;
    var niv = (document.getElementById("blocoNivel") || {}).value || "*";
    var info = document.getElementById("blocoInfo");
    if (!disc) {
      if (info) info.innerText = "Escolhe uma disciplina.";
      return;
    }
    var lista = perguntasDoBloco({ classe: cla, disciplina: disc, nivel: niv });
    if (!lista.length) {
      if (info)
        info.innerText =
          "Ainda não há perguntas nesta combinação. Abre “📊 Ver progresso do bloco” para veres as que já existem.";
      return;
    }
    lista = baralhar(lista.slice()).slice(0, 25).map(baralharOpcoes);
    var titulo =
      "I Ciclo • " +
      (cla === "*" ? "todas as classes" : cla) +
      " • " +
      disc +
      " • " +
      (niv === "*" ? "todos os níveis" : niv);
    iniciarQuizBloco(lista, titulo);
  };

  /* ======================= Interface (cartão) ========================= */

  function preencherSelect(sel, valores, etiquetas) {
    if (!sel) return;
    sel.innerHTML = "";
    valores.forEach(function (v, i) {
      var o = document.createElement("option");
      o.value = v;
      o.textContent = etiquetas ? etiquetas[i] : v;
      sel.appendChild(o);
    });
  }

  function disciplinasDisponiveis() {
    var set = {};
    Object.keys(BLOCO.dados).forEach(function (cla) {
      Object.keys(BLOCO.dados[cla]).forEach(function (d) {
        set[d] = true;
      });
    });
    var lista = Object.keys(set);
    BLOCO.disciplinas.forEach(function (d) {
      if (lista.indexOf(d) < 0) lista.push(d);
    });
    return lista.sort();
  }

  function actualizarInfoBloco() {
    var cla = (document.getElementById("blocoClasse") || {}).value || "*";
    var disc = (document.getElementById("blocoDisc") || {}).value || "";
    var niv = (document.getElementById("blocoNivel") || {}).value || "*";
    var info = document.getElementById("blocoInfo");
    if (!info) return;
    var n = perguntasDoBloco({ classe: cla, disciplina: disc, nivel: niv }).length;
    var alvo = BLOCO.alvoPorNivel;
    var partes;
    if (cla === "*") {
      partes = BLOCO.classes
        .map(function (c) {
          var t = BLOCO.niveis.reduce(function (a, nv) {
            return a + contarCelula(c, disc, nv);
          }, 0);
          return c.replace(" Classe", "") + ": " + t;
        })
        .join(" · ");
    } else {
      partes = BLOCO.niveis
        .map(function (nv) {
          return nv + " " + contarCelula(cla, disc, nv) + "/" + alvo;
        })
        .join(" · ");
    }
    info.innerHTML =
      "<b>⏱ " +
      n +
      "</b> pergunta(s) prontas · " +
      (cla === "*" ? "todas as classes" : cla) +
      " › " +
      disc +
      " › " +
      (niv === "*" ? "todos os níveis" : niv) +
      '<br><span style="font-size:12px;color:#475569">' +
      partes +
      "</span>";
  }

  window.mostrarEstadoBloco = function () {
    var div = document.getElementById("blocoEstado");
    if (!div) return;
    if (div.getAttribute("data-aberto") === "1") {
      div.innerHTML = "";
      div.setAttribute("data-aberto", "0");
      return;
    }
    div.setAttribute("data-aberto", "1");
    var st = estatisticasDoBloco();
    var alvoCelula = BLOCO.alvoPorNivel;
    var alvoTotal =
      BLOCO.classes.length *
      BLOCO.disciplinas.length *
      BLOCO.niveis.length *
      alvoCelula;
    var h = "";
    h +=
      '<p style="font-size:13px"><b>' +
      st.total +
      "</b> perguntas no bloco • alvo: <b>" +
      alvoTotal +
      "</b> (25 por nível, por disciplina e por classe)</p>";
    BLOCO.classes.forEach(function (cla) {
      h +=
        '<p style="font-size:13px;margin:10px 0 4px"><b>' +
        cla +
        " — " +
        (st.porClasse[cla] || 0) +
        " perguntas</b></p>";
      h += '<div style="font-size:11px;color:#475569">';
      BLOCO.disciplinas.forEach(function (disc) {
        var partes = BLOCO.niveis.map(function (niv) {
          var n = contarCelula(cla, disc, niv);
          var cor = n >= alvoCelula ? "#15803d" : n > 0 ? "#b45309" : "#94a3b8";
          return (
            '<span style="color:' +
            cor +
            '">' +
            niv.slice(0, 1) +
            ":" +
            n +
            "</span>"
          );
        });
        var soma = BLOCO.niveis.reduce(function (a, niv) {
          return a + contarCelula(cla, disc, niv);
        }, 0);
        h +=
          '<div style="border-bottom:1px solid #e2e8f0;padding:3px 0">' +
          '<b style="color:' +
          (soma >= alvoCelula * BLOCO.niveis.length ? "#15803d" : soma ? "#b45309" : "#94a3b8") +
          '">' +
          disc +
          "</b> (" +
          soma +
          ") · " +
          partes.join(" · ") +
          "</div>";
      });
      h += "</div>";
    });
    h +=
      '<p style="font-size:11px;color:#64748b">Legenda: F/M/D/★ = Fácil, Médio, Difícil, Muito Difícil. ' +
      "Verde = nível completo (25), laranja = a crescer, cinzento = ainda vazio.</p>";
    div.innerHTML = h;
  };

  function montarCartao() {
    var ecra = document.getElementById("telaPraticar");
    if (!ecra) return;
    if (document.getElementById("cartaoBlocoICiclo")) return;
    var card = document.createElement("div");
    card.className = "card";
    card.id = "cartaoBlocoICiclo";
    card.innerHTML =
      "<h3>🎯 Bloco I Ciclo do Ensino Secundário</h3>" +
      '<p style="font-size:13px;margin:0 0 8px">7ª, 8ª e 9ª classes · todas as disciplinas · 4 níveis (Fácil → Muito Difícil). Joga mesmo sem internet.</p>' +
      "<label>Classe</label><select id=\"blocoClasse\"></select>" +
      "<label>Disciplina</label><select id=\"blocoDisc\"></select>" +
      "<label>Nível</label><select id=\"blocoNivel\"></select>" +
      "<label>Tempo por pergunta (contagem decrescente)</label>" +
      '<select id="blocoTempo">' +
      '<option value="20">⏳ 20 segundos</option>' +
      '<option value="30">⏳ 30 segundos</option>' +
      '<option value="45">⏳ 45 segundos</option>' +
      '<option value="60">⏳ 60 segundos</option>' +
      '<option value="0">∞ Sem limite</option>' +
      "</select>" +
      '<p style="font-size:12px;color:#64748b;margin:0 0 6px">Se o tempo acabar, a pergunta conta como errada. Depois de responder, a explicação fica no ecrã até tocares em <b>Continuar →</b> — lê com calma.</p>' +
      '<div class="caminho" id="blocoInfo">Escolhe acima</div>' +
      '<button class="purple" onclick="comecarBlocoICiclo()">▶ COMEÇAR BLOCO - 25 PERGUNTAS</button>' +
      '<button class="sec" onclick="mostrarEstadoBloco()">📊 Ver progresso do bloco</button>' +
      '<div id="blocoEstado" data-aberto="0"></div>';
    ecra.appendChild(card);

    preencherSelect(
      document.getElementById("blocoClasse"),
      ["*"].concat(BLOCO.classes),
      ["Todas as classes do I Ciclo"].concat(BLOCO.classes)
    );
    preencherSelect(document.getElementById("blocoDisc"), disciplinasDisponiveis());
    preencherSelect(
      document.getElementById("blocoNivel"),
      ["*"].concat(BLOCO.niveis),
      ["Todos os níveis"].concat(BLOCO.niveis)
    );
    ["blocoClasse", "blocoDisc", "blocoNivel"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.onchange = actualizarInfoBloco;
    });
    var selTempo = document.getElementById("blocoTempo");
    if (selTempo) {
      var guardado = 30;
      try {
        var g = localStorage.getItem("brain_bloco_segundos");
        if (g !== null) guardado = parseInt(g, 10);
      } catch (e) {}
      selTempo.value = String(isNaN(guardado) ? 30 : guardado);
      selTempo.onchange = lerSegundosDoCartao;
    }
    actualizarInfoBloco();
  }

  /* ======================= Importar para o Firestore ================== */

  function hashDeterministico(txt) {
    var h = 2166136261;
    for (var i = 0; i < txt.length; i++) {
      h ^= txt.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  }

  window.importarBlocoICicloFirebase = async function () {
    if (typeof exigirAdmin === "function" && !exigirAdmin()) return;
    var out = document.getElementById("importMsg");
    var todas = todasPerguntasDoBloco();
    if (!todas.length) {
      if (out) out.innerText = "O bloco está vazio.";
      return;
    }
    if (!navigator.onLine) {
      if (typeof setCachePerguntas === "function") setCachePerguntas(todas);
      if (out)
        out.innerText =
          "📴 Sem net. " + todas.length + " perguntas guardadas só neste telemóvel.";
      return;
    }
    if (
      !confirm(
        "Enviar " +
          todas.length +
          " perguntas do I Ciclo para o Firestore?\n\nOs IDs são fixos: reenviar actualiza em vez de duplicar."
      )
    )
      return;
    if (out) out.innerText = "A enviar… 0/" + todas.length;
    var enviadas = 0;
    try {
      for (var i = 0; i < todas.length; i += 400) {
        var lote = todas.slice(i, i + 400);
        var b = db.batch();
        lote.forEach(function (p) {
          var id =
            "iciclo_" +
            hashDeterministico(p.classe + "|" + p.disciplina + "|" + p.pergunta);
          b.set(db.collection("perguntas").doc(id), p, { merge: true });
        });
        await b.commit();
        enviadas += lote.length;
        if (out) out.innerText = "A enviar… " + enviadas + "/" + todas.length;
      }
      if (typeof setCachePerguntas === "function") setCachePerguntas(todas);
      if (out)
        out.innerText =
          "✅ " + enviadas + " perguntas do I Ciclo no Firestore (e guardadas neste aparelho).";
      if (typeof carregarDashboard === "function") carregarDashboard();
    } catch (e) {
      if (out)
        out.innerText =
          "Erro ao enviar (" +
          enviadas +
          "/" +
          todas.length +
          "): " +
          (e && e.message ? e.message : e);
    }
  };

  /* ======================= Arranque ================================== */

  /* Pré-visualização do link de imagem no formulário do ADM */
  function ligarPrevisualizacaoImagem() {
    var campo = document.getElementById("admImagem");
    var alvo = document.getElementById("admImgPreview");
    if (!campo || !alvo || campo.getAttribute("data-ligado") === "1") return;
    campo.setAttribute("data-ligado", "1");
    var temporizador = null;
    var mostrar = function () {
      alvo.innerHTML = "";
      var v = (campo.value || "").trim();
      if (!v) return;
      alvo.textContent = pareceUrlOuCaminho(v) ? "A testar o link…" : "";
      mostrarMidia(alvo, v, false);
    };
    campo.addEventListener("input", function () {
      clearTimeout(temporizador);
      temporizador = setTimeout(mostrar, 600);
    });
    campo.addEventListener("change", mostrar);
  }

  function arrancar() {
    if (window.__blocoICicloOk) return;
    window.__blocoICicloOk = true;
    try {
      montarCartao();
      ligarAoApp();
    } catch (e) {
      console && console.warn && console.warn("[I Ciclo] cartão:", e);
    }
    mostrarVersao();
    verificarVersao();
    try {
      ligarPrevisualizacaoImagem();
    } catch (e) {}
    window.BLOCO_ICICLO = BLOCO;
    window.__versaoApp = APP_VERSAO;
    window.__desenharMidiaPergunta = desenharMidiaDaPergunta; /* usado nos testes */
    window.perguntasDoBlocoICiclo = perguntasDoBloco;
    window.todasPerguntasDoBlocoICiclo = todasPerguntasDoBloco;
    window.estatisticasBlocoICiclo = estatisticasDoBloco;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", arrancar);
  } else {
    arrancar();
  }
})();
