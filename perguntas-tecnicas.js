/* Lote técnico revisto: 125 perguntas para o Técnico de Agropecuária (10.ª e 11.ª classes).
   Conteúdo educacional original; fontes e ressalvas em BIBLIOGRAFIA-PLURAL-INIDE.md.
   Carregar depois de perguntas-app.js. Não altera Firebase nem as regras de fallback. */
(function () {
  "use strict";
  if (window.BANCO_TECNICAS_CARREGADO) return;
  if (!window.BANCO_APP) throw new Error("Carregar perguntas-app.js antes de perguntas-tecnicas.js");
  var LOTES = [
    { ministry: "MED", nivel: "Ensino Técnico Médio Profissional", curso: "Técnico de Agropecuária", classe: "10ª Classe", disciplina: "Agricultura Geral", perguntas: [
      ["Qual é a definição mais completa de agricultura?", ["Produzir apenas cereais", "Cultivar plantas e manear recursos para produzir alimentos, fibras e outros bens", "Trabalhar somente com máquinas", "Vender produtos no mercado"], 1, "Fácil", "A agricultura integra a produção vegetal e o manejo de recursos; em muitos sistemas inclui também a produção animal."],
      ["Na fotossíntese, a planta utiliza luz, água e dióxido de carbono para produzir…", ["apenas sais minerais", "glicose e oxigénio", "apenas gás nitrogénio", "apenas água"], 1, "Fácil", "A clorofila capta a energia luminosa; a fotossíntese produz glicose e liberta oxigénio."],
      ["Para que serve a rotação de culturas?", ["Aumentar sempre a densidade de pragas", "Alternar espécies e conservar os nutrientes do solo", "Eliminar todas as ervas daninhas", "Substituir a análise do solo"], 1, "Médio", "A rotação alterna culturas e ajuda a conservar os nutrientes e a interromper ciclos de algumas pragas."],
      ["Qual é o objectivo principal da rega?", ["Fornecer água às plantas", "Aumentar a salinidade do solo", "Reduzir a fotossíntese", "Eliminar a matéria orgânica"], 0, "Fácil", "A rega supre a falta de água, mas deve ser feita sem encharcar o solo."],
      ["As ervas daninhas são um problema porque competem com as culturas por…", ["somente calor", "luz, água e nutrientes", "apenas vento", "apenas cor"], 1, "Fácil", "A competição reduz os recursos disponíveis para a planta cultivada."],
      ["Para germinar, uma semente normalmente precisa de…", ["apenas luz solar", "água, oxigénio e temperatura adequada", "apenas adubo químico", "terra completamente seca"], 1, "Fácil", "A semente absorve água e activa os processos do embrião; a temperatura influencia a germinação."],
      ["A época de colheita depende principalmente…", ["da cor da flor", "do grau de maturação da cultura", "do nome do agricultor", "da cor do saco"], 1, "Médio", "Cada cultura atinge o ponto de colheita quando os frutos ou os órgãos de reserva atingem o estado adequado."],
      ["Como deve ser armazenado um produto agrícola para conservar a qualidade?", ["Húmido e fechado", "Limpo, seco e em embalagem adequada", "Misturado com resíduos", "Exposto sempre à chuva"], 1, "Fácil", "A limpeza, a secura e a protecção evitam deterioração e contaminação microbiana."],
      ["O que é uma monocultura?", ["Cultivo de uma única espécie na mesma área", "Alternância de várias culturas", "Criação de aves apenas", "Produção de compostagem"], 0, "Médio", "A monocultura pode simplificar o manejo, mas aumenta a dependência de uma só espécie e o risco de pragas."],
      ["O que é o consórcio de culturas?", ["Cultivar duas ou mais espécies na mesma área", "Vender culturas em conjunto", "Regar apenas à noite", "Armazenar sementes no solo"], 0, "Médio", "O consórcio pode melhorar a utilização do espaço e diversificar a produção."],
      ["O que é compostagem?", ["Transformação de resíduos orgânicos em composto", "Queima de todos os resíduos", "Lavagem de sementes", "Armazenamento de água"], 0, "Fácil", "A decomposição controlada aproveita resíduos e produz um condicionador orgânico."],
      ["A erosão do solo é…", ["a perda ou deslocação do solo por água, vento ou outro agente", "o aumento da fertilidade", "a germinação das sementes", "a formação de compostagem"], 0, "Fácil", "A cobertura do solo e as práticas de conservação ajudam a reduzi-la."],
      ["Qual é a função de uma cultura de cobertura?", ["Proteger o solo e reduzir a erosão", "Aumentar a salinidade", "Impedir a fotossíntese", "Substituir a rega"], 0, "Médio", "A vegetação viva ou os restos de culturas formam uma cobertura protectora."],
      ["Quais factores climáticos influenciam directamente o crescimento das culturas?", ["Apenas o nome da variedade", "Temperatura, precipitação e radiação solar", "Apenas a cor do solo", "Apenas o preço do adubo"], 1, "Fácil", "O clima influencia a disponibilidade de água, a temperatura e a energia disponível para o desenvolvimento das plantas."],
      ["Para que serve uma enxada na preparação do solo?", ["Preparar o solo e controlar ervas", "Medir o pH", "Colher frutas", "Armazenar sementes"], 0, "Fácil", "A enxada mobiliza a camada superficial e elimina ervas que competem com a cultura."],
      ["O que é um calendário agrícola?", ["Um plano das actividades conforme o ciclo e as épocas", "Uma lista de preços de animais", "Um registro de vendas apenas", "Um manual de mecanização"], 0, "Médio", "O calendário organiza as tarefas de preparar o solo, semear, tratar e colher."],
      ["O que mede o rendimento de uma cultura?", ["A quantidade produzida por área ou por período", "O número de ferramentas", "A cor das folhas", "A distância até ao mercado"], 0, "Médio", "O rendimento permite comparar sistemas de produção e eficiência."],
      ["A agricultura sustentável procura…", ["atender às necessidades actuais sem comprometer os recursos futuros", "produzir apenas para exportar", "usar sempre mais adubo", "ignorar o impacto ambiental"], 0, "Médio", "A sustentabilidade combina produtividade, protecção do ambiente e viabilidade económica."],
      ["Que papel desempenham muitos polinizadores na produção agrícola?", ["Transportam pólen entre flores", "Produzem adubo líquido", "Regam as plantas", "Colhem as culturas"], 0, "Fácil", "A polinização contribui para a formação de frutos e sementes em muitas culturas."],
      ["Qual é um objectivo da preparação do solo?", ["Melhorar a estrutura e a aeração", "Aumentar a compactação", "Reduzir a luz solar", "Eliminar todos os nutrientes"], 0, "Fácil", "Um solo bem preparado permite melhor enraizamento e infiltração de água."],
      ["Em que consiste a rega por gotejamento?", ["Aplicar água gota a gota junto às raízes", "Inundar toda a área de uma vez", "Pulverizar adubo sobre as folhas", "Retirar a água do solo"], 0, "Médio", "A rega por gotejamento fornece água lentamente e directamente à zona das raízes, reduzindo desperdícios."],
      ["Como podem ser aproveitados os restos das culturas na propriedade agrícola?", ["Como compostagem, cobertura ou outros produtos", "Como combustível para todas as máquinas", "Como substituto da água", "Como veneno para pragas"], 0, "Médio", "A reutilização dos resíduos reduz desperdícios e pode devolver matéria orgânica ao solo."],
      ["Para que serve o registo das actividades da exploração agrícola?", ["Acompanhar insumos, produção e decisões", "Substituir a análise do solo", "Eliminar a necessidade de planeamento", "Medir apenas a cor das plantas"], 0, "Médio", "Os registos apoiam o planeamento, o controlo de custos e a avaliação dos resultados."],
      ["O que caracteriza a gestão integrada de pragas?", ["Usar sempre o mesmo insecticida", "Combinar prevenção, monitorização e controlo selectivo", "Ignorar as pragas", "Aplicar insecticida sem observar"], 1, "Difícil", "A gestão integrada procura controlar as pragas com o menor impacto desnecessário no ambiente e na saúde."],
      ["Qual é o objectivo da adubação?", ["Substituir toda a rega", "Repor nutrientes de que as plantas precisam", "Aumentar a salinidade", "Eliminar a matéria orgânica"], 1, "Fácil", "A adubação completa o fornecimento de nutrientes quando o solo não oferece quantidades suficientes."],
    ]},
    { ministry: "MED", nivel: "Ensino Técnico Médio Profissional", curso: "Técnico de Agropecuária", classe: "10ª Classe", disciplina: "Zootecnia Geral", perguntas: [
      ["A zootecnia estuda principalmente…", ["a criação e produção de animais", "apenas o cultivo de cereais", "a geologia dos solos", "a história da escrita"], 0, "Fácil", "A zootecnia inclui alimentação, manejo, reprodução, sanidade e produção animal."],
      ["Os bovinos são animais…", ["ruminantes", "monogástricos estritos", "aquáticos", "insetos"], 0, "Fácil", "Os bovinos têm um estômago com compartimentos e uma microbiota que facilita a digestão da fibra."],
      ["Os caprinos aproveitam especialmente…", ["folhas, brotos e outros alimentos lenhosos", "apenas carne de peixe", "apenas areia", "apenas água destilada"], 0, "Fácil", "As cabras são ruminantes e podem pastorear ou aproveitar vegetais lenhosos."],
      ["Qual grupo é considerado avicultura?", ["Criação de aves domésticas", "Cultivo de algas", "Produção de frutas", "Extracção de minérios"], 0, "Fácil", "A avicultura inclui espécies como galinhas, patos e perus, conforme o sistema de produção."],
      ["Os suínos são exemplos de animais…", ["monogástricos", "ruminantes", "aquáticos", "invertebrados"], 0, "Médio", "Os porcos têm um estômago simples e uma digestão diferente da dos ruminantes."],
      ["Qual é a função de uma ração equilibrada?", ["Substituir toda a água", "Fornecer os nutrientes necessários aos animais", "Aumentar a salinidade", "Eliminar a necessidade de manejo"], 1, "Fácil", "A ração deve ser formulada conforme a espécie, a idade e o objectivo de produção."],
      ["Porque é essencial fornecer água aos animais de criação?", ["Participa na termorregulação e nos processos metabólicos", "Substitui a ração", "Aumenta apenas o peso da carcaça", "Impede qualquer doença"], 0, "Fácil", "A água participa na digestão, transporte de nutrientes e controlo da temperatura corporal."],
      ["Qual é uma função das instalações de criação?", ["Proteger os animais do clima e facilitar o manejo", "Substituir a alimentação", "Aumentar o stress", "Eliminar a necessidade de registos"], 0, "Fácil", "Boas instalações proporcionam abrigo, ventilação e espaço adequado."],
      ["O que é selecção genética na criação animal?", ["Escolher apenas animais mais pesados", "Escolher reprodutores segundo características desejadas", "Cruzar todas as espécies", "Eliminar os registos de nascimento"], 1, "Médio", "A selecção e o cruzamento orientado podem melhorar características como produção e adaptação."],
      ["Para que serve o registo de reprodução nos rebanhos?", ["Acompanhar acasalamentos, partos e produção", "Substituir a alimentação", "Aumentar o stress", "Medir apenas a cor da pelagem"], 0, "Médio", "Os registos permitem avaliar a eficiência reprodutiva e planificar a gestão do rebanho."],
      ["A vacinação tem como objectivo principal…", ["curar todas as doenças", "prevenir doenças infecciosas", "aumentar a salinidade", "substituir a higiene"], 1, "Fácil", "A vacinação estimula a resposta imune e deve integrar um plano de saúde animal."],
      ["O que é quarentena na criação animal?", ["Isolar animais novos ou doentes para evitar transmissão", "Alimentar animais em grupo", "Vender animais jovens", "Limpar apenas o curral"], 0, "Médio", "A quarentena reduz o risco de introdução e propagação de agentes patogénicos."],
      ["A biossegurança na exploração agrícola procura…", ["prevenir a entrada e propagação de doenças", "aumentar o uso de venenos", "eliminar os registos", "substituir a higiene"], 0, "Difícil", "Controlo de acessos, higiene e manejo sanitário são medidas de biossegurança."],
      ["Qual prática faz parte da higiene das instalações de criação?", ["Limpar comedouros e bebedouros", "Acumular esterco húmido", "Misturar água suja com ração", "Ignorar resíduos"], 0, "Fácil", "A limpeza reduz a contaminação microbiológica e melhora as condições sanitárias."],
      ["Quando bem manejado, o esterco pode ser utilizado como…", ["adubo orgânico", "combustível para aviões", "substituto da água potável", "material de construção"], 0, "Médio", "O esterco pode fornecer matéria orgânica e nutrientes, desde que tratado e aplicado corretamente."],
      ["A produção de leite está associada principalmente…", ["às vacas e outros animais leiteiros", "apenas às galinhas", "aos peixes", "ao cultivo de batata"], 0, "Fácil", "A produção de leite é uma das principais finalidades de alguns sistemas bovinos."],
      ["Que produto é habitualmente obtido da avicultura de postura?", ["Ovos", "Lã", "Mel de abelhas apenas", "Leite de cabra"], 0, "Fácil", "As aves de postura são criadas principalmente para produção de ovos."],
      ["Qual é uma utilização dos animais de tracção?", ["Puxar ou arrastar cargas", "Produzir electricidade", "Filtrar água", "Cultivar cogumelos"], 0, "Fácil", "Em muitos sistemas rurais, os animais de tracção apoiam o transporte e os trabalhos agrícolas."],
      ["Como se avaliam as reservas de um animal?", ["Contando os chifres", "Avaliando a condição corporal", "Medindo apenas o comprimento do pelo", "Consultando a raça dos pais"], 1, "Difícil", "A avaliação da condição corporal ajuda a identificar animais com excesso ou falta de reservas."],
      ["O que representa o índice de conversão alimentar?", ["A cor da ração", "A quantidade de alimento necessária para produzir uma unidade de produto", "O número de animais", "O preço da água"], 1, "Difícil", "O índice compara o alimento consumido com o produto obtido; valores menores indicam maior eficiência quando as condições são comparáveis."],
      ["O que é ganho de peso?", ["O aumento do peso corporal ao longo do tempo", "A perda de água apenas", "A mudança de cor", "O número de partos"], 0, "Fácil", "O ganho de peso é monitorizado para avaliar o crescimento e a alimentação."],
      ["O que é bem-estar animal?", ["Condições físicas e mentais que permitem boa saúde e bem-estar", "Apenas uma ração cara", "A ausência de registos", "O isolamento permanente"], 0, "Médio", "O bem-estar inclui abrigo, alimentação, água, saúde e manejo adequado."],
      ["Qual sinal pode indicar problema de saúde num animal?", ["Alteração do apetite ou comportamento", "Aumento do brilho da pelagem sem outras alterações", "Consumo normal de água", "Movimento normal"], 0, "Fácil", "Mudanças de apetite, comportamento ou actividade merecem observação e avaliação."],
      ["Para que servem os registos de produção?", ["Avaliar resultados e tomar decisões de manejo", "Substituir a vacinação", "Aumentar o stress", "Eliminar a necessidade de planeamento"], 0, "Médio", "Registos fiáveis permitem comparar produção, custos e eficiência."],
      ["O que caracteriza um sistema extensivo de criação?", ["Utiliza uma área maior e, geralmente, menor densidade de animais", "Usa apenas estábulos fechados", "Produz exclusivamente leite", "Elimina toda a alimentação complementar"], 0, "Difícil", "Os sistemas extensivos dependem mais da pastagem e da área disponível."],
    ]},
    { ministry: "MED", nivel: "Ensino Técnico Médio Profissional", curso: "Técnico de Agropecuária", classe: "10ª Classe", disciplina: "Botânica Agrícola", perguntas: [
      ["Qual é a função principal das raízes?", ["Fixar a planta e absorver água e sais", "Produzir pólen", "Armazenar luz", "Fabricar sementes"], 0, "Fácil", "As raízes ancoram a planta e absorvem recursos do solo."],
      ["Qual é uma função do caule?", ["Sustentar a planta e transportar substâncias", "Produzir clorofila em todas as células", "Absorver nutrientes pelo solo", "Fabricar pólen"], 0, "Fácil", "O caule sustenta as folhas e as flores e conduz substâncias entre as diferentes partes."],
      ["Qual é o destino dos açúcares produzidos pela fotossíntese?", ["Nutrir e fornecer energia às células da planta", "Transformar-se em areia", "Substituir a água do solo", "Formar os minerais do solo"], 0, "Médio", "Os açúcares produzidos na fotossíntese são utilizados no metabolismo e no crescimento da planta."],
      ["O xilema conduz principalmente…", ["água e sais minerais", "apenas açúcares produzidos nas folhas", "apenas pólen", "apenas óleos essenciais"], 0, "Médio", "O xilema transporta água e minerais das raízes para as demais partes da planta."],
      ["O floema transporta principalmente…", ["substâncias orgânicas, como açúcares", "apenas água do solo", "apenas gases atmosféricos", "apenas areia"], 0, "Médio", "O floema distribui os produtos da fotossíntese pelas partes da planta."],
      ["Qual é a função principal da flor?", ["Reprodução da planta", "Absorção de água", "Armazenamento de ar", "Produção de solo"], 0, "Fácil", "As estruturas reprodutoras da flor permitem a formação de sementes e frutos."],
      ["O que é um fruto?", ["Estrutura que se desenvolve a partir do ovário e protege as sementes", "Qualquer raiz do solo", "Uma folha seca", "Um tipo de solo"], 0, "Médio", "O fruto ajuda a proteger e dispersar as sementes."],
      ["Que estruturas formam uma semente?", ["Somente folhas", "Apenas pólen", "Embrião, reservas e cobertura protectora", "Somente raízes"], 2, "Fácil", "A semente contém o embrião, reservas de nutrientes e uma cobertura que a protege."],
      ["As plantas monocotiledóneas apresentam, em geral,…", ["duas cotiledões", "uma cotiledão no embrião", "quatro cotiledões", "nenhuma semente"], 1, "Médio", "Uma cotiledão é uma característica típica das plantas monocotiledóneas."],
      ["Qual é o papel das cotiledões em muitas sementes?", ["Nutrir o embrião durante a germinação", "Produzir clorofila no solo", "Absorver a água do ar", "Formar os frutos"], 0, "Médio", "As cotiledões podem funcionar como órgãos de reserva que fornecem nutrientes ao embrião em desenvolvimento."],
      ["Qual pigmento absorve luz na fotossíntese?", ["Hemoglobina", "Melanina", "Clorofila", "Queratina"], 2, "Fácil", "A clorofila absorve principalmente luz azul e vermelha, fornecendo energia para a fotossíntese."],
      ["Qual é a função dos estômatos?", ["Troca de gases e controlo da transpiração", "Produzir pólen", "Absorver areia", "Produzir sementes"], 0, "Médio", "A abertura e o fecho dos estômatos regulam a entrada de CO₂ e a perda de água."],
      ["O que é germinação?", ["Retoma do desenvolvimento do embrião da semente", "Morte da planta", "Formação de pólen", "Secagem das folhas"], 0, "Fácil", "A germinação começa com a absorção de água e termina com o crescimento das primeiras estruturas."],
      ["O que é dormência de sementes?", ["Período temporário em que a semente não germina apesar das condições aparentes", "Morte definitiva da planta", "Produção de frutos", "Absorção de salinidade"], 0, "Difícil", "A dormência ajuda a regular o momento da germinação."],
      ["Qual família inclui as leguminosas, como feijoeiro e soja?", ["Fabaceae", "Poaceae", "Solanaceae", "Asteraceae"], 0, "Difícil", "As leguminosas pertencem à família Fabaceae e podem estabelecer associação com bactérias fixadoras de azoto."],
      ["Qual é um exemplo de cereal?", ["Milho", "Batata-doce", "Cenoura", "Feijoeiro"], 0, "Fácil", "O milho é uma gramínea cultivada para produzir grãos."],
      ["O que é um tubérculo?", ["Caule modificado, como o da batata", "Raiz que sempre produz flores", "Fruto seco", "Semente de cereal"], 0, "Médio", "O tubérculo é um caule modificado que funciona como órgão de reserva."],
      ["Qual é um exemplo de cultura radicular?", ["Cenoura", "Milho", "Soja", "Trigo"], 0, "Fácil", "Na cenoura, a raiz modificada é a estrutura comestível principal."],
      ["O que é polinização?", ["Transferência de pólen para o estigma", "Fusão dos gâmetas", "Germinação da semente", "Formação do caule"], 0, "Médio", "A polinização precede a fertilização nas plantas com flor."],
      ["O que é fertilização nas plantas?", ["Fusão dos gâmetas masculino e feminino", "Transferência de pólen", "Absorção de água", "Formação de caule"], 0, "Difícil", "A fertilização resulta na formação do zigoto após a fusão dos gâmetas."],
      ["O que estuda a taxonomia vegetal?", ["A classificação e nomeação das plantas", "A produção de adubo", "A mecanização agrícola", "O armazenamento de frutas"], 0, "Médio", "A taxonomia organiza as plantas em grupos segundo características e relações."],
      ["O que é uma cultivar?", ["Uma variedade vegetal seleccionada e cultivada", "Qualquer solo arenoso", "Um tipo de adubo", "Uma praga"], 0, "Médio", "As cultivares são seleccionadas para características de interesse agrícola."],
      ["O que é uma planta anual?", ["Vive sempre muitos anos", "Completa o ciclo de vida num único ciclo de cultivo", "Não produz sementes", "Só existe no inverno"], 1, "Fácil", "As plantas anuais completam o crescimento, a reprodução e a morte num único ciclo de cultivo."],
      ["O que é uma planta perene?", ["Vive e produz durante vários anos", "Morre depois de uma flor", "Não tem raízes", "Produz apenas uma semente"], 0, "Fácil", "As perenes mantêm partes vivas e podem produzir várias vezes ao longo dos anos."],
      ["O que é fototropismo?", ["Crescimento orientado pela luz", "Crescimento orientado pela salinidade", "Perda de sementes", "Formação de tubérculos"], 0, "Médio", "O fototropismo é uma resposta de crescimento a um estímulo luminoso."],
    ]},
    { ministry: "MED", nivel: "Ensino Técnico Médio Profissional", curso: "Técnico de Agropecuária", classe: "10ª Classe", disciplina: "Solos e Fertilidade", perguntas: [
      ["De que é composto, de modo simplificado, um solo mineral?", ["Matéria mineral, matéria orgânica, água e ar", "Somente rocha", "Somente água", "Somente plástico"], 0, "Fácil", "Os solos são sistemas complexos com fases sólida, líquida e gasosa."],
      ["Qual partícula tem maior diâmetro e tende a drenar mais rapidamente?", ["Areia", "Argila", "Silte", "Matéria orgânica"], 0, "Fácil", "As partículas de areia são maiores e os poros entre elas favorecem uma drenagem mais rápida."],
      ["Qual partícula tem maior capacidade de reter água e nutrientes?", ["Argila", "Areia grosseira", "Cascalho", "Pedra"], 0, "Médio", "A argila tem grande superfície específica e maior capacidade de retenção de água e nutrientes."],
      ["O que é um solo franco?", ["Solo com textura equilibrada entre areia, silte e argila", "Solo formado somente de areia", "Solo sem água", "Solo com excesso de sal"], 0, "Médio", "A textura franco combina propriedades físicas favoráveis ao crescimento das plantas."],
      ["O que representa o pH do solo?", ["O grau de acidez ou alcalinidade", "A quantidade de areia", "A cor do solo", "A profundidade das raízes"], 0, "Fácil", "O pH influencia a disponibilidade de nutrientes e a actividade biológica."],
      ["Qual é um efeito de um solo com pH muito ácido?", ["Reduz a disponibilidade de alguns nutrientes", "Aumenta automaticamente todos os nutrientes", "Elimina a necessidade de adubação", "Transforma o solo em areia"], 0, "Médio", "Em solos muito ácidos, a disponibilidade de alguns nutrientes pode diminuir, mesmo quando estão presentes no solo."],
      ["Como a matéria orgânica afecta o solo?", ["Reduz sempre a fertilidade", "Melhora a estrutura, a retenção de água e a disponibilidade de nutrientes", "Elimina todos os microorganismos", "Aumenta a compactação"], 1, "Médio", "A matéria orgânica contribui para a fertilidade física, química e biológica do solo."],
      ["O que é húmus?", ["Fração orgânica estável, resultante da degradação da matéria orgânica", "Qualquer pedra do solo", "Água salgada", "Areia grossa"], 0, "Médio", "O húmus é resultado da degradação avançada da matéria orgânica."],
      ["Qual nutriente está associado ao crescimento vegetativo e à formação de proteínas?", ["Azoto (N)", "Oxigénio gasoso apenas", "Silício", "Alumínio"], 0, "Fácil", "O azoto é um componente de proteínas e ácidos nucleicos."],
      ["Qual nutriente participa na formação de flores, frutos e sementes?", ["Cloro", "Sódio", "Fósforo (P)", "Hexano"], 2, "Médio", "O fósforo participa na formação de flores, frutos e sementes e na transferência de energia."],
      ["Qual nutriente participa na regulação da abertura dos estômatos e no funcionamento de enzimas?", ["Potássio (K)", "Nitrogénio apenas", "Fósforo apenas", "Carbono"], 0, "Médio", "O potássio participa na abertura e no fecho dos estômatos e em diversos processos metabólicos."],
      ["Qual nutriente é o elemento central da molécula de clorofila?", ["Magnésio (Mg)", "Ferro (Fe)", "Cálcio (Ca)", "Sódio (Na)"], 0, "Médio", "O magnésio ocupa a posição central da molécula de clorofila e participa na captura de energia luminosa."],
      ["Qual destes elementos é um micronutriente?", ["Ferro (Fe)", "Azoto (N)", "Fósforo (P)", "Potássio (K)"], 0, "Médio", "O ferro é um micronutriente; o azoto, o fósforo e o potássio são macronutrientes."],
      ["O que é capacidade de troca catiónica (CTC)?", ["Capacidade de produzir apenas açúcar", "Medida de salinidade", "Capacidade do solo de reter e trocar catiões", "Quantidade de areia"], 2, "Difícil", "A CTC influencia a retenção de nutrientes como K⁺, Ca²⁺ e Mg²⁺."],
      ["Para que serve a análise de solo?", ["Substituir toda a observação", "Orientar a adubação e a correção da acidez", "Medir apenas o preço da terra", "Determinar a raça dos animais"], 1, "Médio", "A análise permite interpretar pH, nutrientes e outras características antes da adubação."],
      ["O que é composto produzido na compostagem?", ["Material orgânico decomposto e estabilizado", "Qualquer fertilizante líquido", "Rocha meteorizada", "Água salina"], 0, "Fácil", "O composto pode melhorar a estrutura e fornecer nutrientes ao solo."],
      ["O que é esterco?", ["Material orgânico de origem animal utilizado como adubo", "Rocha ígnea", "Semente tratada", "Ferramenta agrícola"], 0, "Fácil", "O esterco fornece nutrientes e matéria orgânica quando manejado corretamente."],
      ["Qual é a função do calcário agrícola?", ["Corrigir a acidez do solo", "Aumentar a salinidade", "Substituir a água", "Produzir sementes"], 0, "Médio", "Materiais calcários fornecem cálcio e podem elevar o pH de solos ácidos."],
      ["Qual afirmação sobre adubos orgânicos e minerais é correcta?", ["São exatamente a mesma coisa", "O esterco nunca contém nutrientes", "Ambos podem fornecer nutrientes, mas têm origem e formas de manejo diferentes", "Todo o fertilizante é orgânico"], 2, "Difícil", "O esterco é um adubo orgânico; os fertilizantes minerais concentram nutrientes, mas ambos devem ser manejados conforme a análise do solo."],
      ["Como a cobertura vegetal ajuda a conter a erosão?", ["Protege a superfície contra o impacto da água e do vento", "Aumenta a velocidade da água", "Elimina os poros do solo", "Reduz a infiltração"], 0, "Fácil", "A cobertura reduz a energia das gotas e estabiliza o solo."],
      ["Para que serve a drenagem do solo?", ["Aumentar a salinidade", "Remover o excesso de água", "Reduzir a aeração", "Produzir húmus"], 1, "Fácil", "A drenagem melhora as condições de ar e de raízes no perfil do solo."],
      ["O que permite a aeração do solo?", ["Os poros ocupados por ar", "A ausência total de água", "A compactação extrema", "A ausência de matéria orgânica"], 0, "Médio", "O ar nos poros fornece oxigénio às raízes e aos organismos do solo."],
      ["O que é salinidade do solo?", ["Acumulação de sais solúveis em concentração prejudicial", "Presença normal de todos os nutrientes", "A cor branca da areia", "A quantidade de húmus"], 0, "Difícil", "A salinidade pode dificultar a absorção de água pelas plantas."],
      ["Como deve ser feita uma amostra de solo para análise?", ["Recolher pontos representativos e seguir um protocolo de profundidade", "Recolher apenas uma pedra", "Usar solo de uma pilha de esterco", "Tomar amostra apenas na superfície"], 0, "Médio", "Uma amostra representativa permite interpretar corretamente os resultados."],
      ["Qual prática contribui para a gestão sustentável dos solos?", ["Explorar sempre a mesma área sem cobertura", "Conservar a cobertura vegetal e repor matéria orgânica", "Usar adubos sem análise", "Eliminar todos os resíduos"], 1, "Difícil", "A gestão sustentável procura manter a produtividade sem degradar o solo."],
    ]},    {
      "ministry": "MED",
      "nivel": "Ensino Técnico Médio Profissional",
      "curso": "Técnico de Agropecuária",
      "classe": "11ª Classe",
      "disciplina": "Produção Vegetal",
      "perguntas": [
        [
          "Qual é uma vantagem de usar sementes certificadas?",
          [
            "Têm procedência e qualidade controladas",
            "Eliminam todas as pragas",
            "Dispensa a rega",
            "Aumentam o pH"
          ],
          0,
          "Fácil",
          "A certificação reduz o risco de usar sementes de má qualidade."
        ],
        [
          "A profundidade da semeadura depende principalmente…",
          [
            "da cor do saco",
            "do tamanho e da espécie da semente",
            "da cor da ferramenta",
            "do preço da semente"
          ],
          1,
          "Fácil",
          "A profundidade e o contacto com o solo devem ser adequados à semente."
        ],
        [
          "Como deve ser, em geral, o leito de semeadura?",
          [
            "Completamente seco",
            "Coberto por pedras grandes",
            "Fino, úmido e sem compactação excessiva",
            "Muito compactado"
          ],
          2,
          "Médio",
          "O leito preparado facilita o contacto da semente com o solo."
        ],
        [
          "Para que serve o espaçamento entre plantas?",
          [
            "Aumentar as pragas",
            "Eliminar a fotossíntese",
            "Substituir a análise do solo",
            "Reduzir a competição por luz, água e nutrientes"
          ],
          3,
          "Médio",
          "O espaçamento permite que cada planta tenha recursos suficientes."
        ],
        [
          "O que é transplantio?",
          [
            "Transferir uma plântula para o local definitivo",
            "Colher todos os frutos",
            "Secar as sementes",
            "Compactar o solo"
          ],
          0,
          "Médio",
          "No transplantio, a plântula passa para a área de cultivo definitiva."
        ],
        [
          "Qual é um cuidado após o transplantio?",
          [
            "Compactar o solo",
            "Manter humidade adequada e proteger a plântula",
            "Retirar toda a água",
            "Expor ao sol forte sem protecção"
          ],
          1,
          "Fácil",
          "A plântula recém-transplantada precisa de água e de menos stress."
        ],
        [
          "Qual é uma função da palha no solo?",
          [
            "Impedir a germinação",
            "Substituir os nutrientes",
            "Conservar humidade e reduzir a erosão",
            "Aumentar a salinidade"
          ],
          2,
          "Médio",
          "A palha protege a superfície e reduz a evaporação."
        ],
        [
          "O que é adubação verde?",
          [
            "Pintar as plantas de verde",
            "Regar apenas à noite",
            "Colher flores verdes",
            "Incorporar vegetação fresca no solo"
          ],
          3,
          "Médio",
          "A vegetação incorporada fornece matéria orgânica ao solo."
        ],
        [
          "O que é semeadura directa?",
          [
            "Colocar a semente directamente no local definitivo",
            "Transferir plântulas para vasos",
            "Colher as plantas verdes",
            "Secar o solo antes da rega"
          ],
          0,
          "Médio",
          "Na semeadura directa não é necessário formar plântulas previamente."
        ],
        [
          "Qual é o objectivo da poda de formação?",
          [
            "Produzir sementes sem flor",
            "Orientar a estrutura da planta",
            "Eliminar todas as folhas",
            "Aumentar a compactação"
          ],
          1,
          "Médio",
          "A poda de formação ajuda a construir uma estrutura equilibrada."
        ],
        [
          "O que é enxertia?",
          [
            "Misturar sementes",
            "Armazenar frutas no solo",
            "Unir partes de plantas para elas cresçam juntas",
            "Cortar todas as raízes"
          ],
          2,
          "Difícil",
          "A enxertia une um porta-enxerto a um garfo ou variedade seleccionada."
        ],
        [
          "Qual é uma vantagem da propagação por estaca?",
          [
            "Eliminar a necessidade de solo",
            "Produzir frutos sem polinização",
            "Substituir a rega",
            "Obter plantas a partir de um trecho da planta mãe"
          ],
          3,
          "Médio",
          "Uma estaca pode formar raízes e originar uma nova planta."
        ],
        [
          "Para que serve uma estufa de cultivo?",
          [
            "Controlar melhor temperatura, humidade e protecção",
            "Substituir sempre o solo",
            "Eliminar pragas por si só",
            "Aumentar a salinidade"
          ],
          0,
          "Médio",
          "A estufa modifica o ambiente e protege as culturas."
        ],
        [
          "O que é aclimatação de plântulas?",
          [
            "Compactar as raízes",
            "Adaptá-las gradualmente às condições exteriores",
            "Colhê-las antes da floração",
            "Secá-las completamente"
          ],
          1,
          "Difícil",
          "A aclimatação reduz o choque da passagem para o campo."
        ],
        [
          "Qual é o objectivo de uma colheita selectiva?",
          [
            "Deixar todos os frutos no campo",
            "Misturar produtos de má qualidade",
            "Recolher apenas os produtos no ponto adequado",
            "Recolher todas as plantas"
          ],
          2,
          "Médio",
          "A colheita selectiva preserva a qualidade do que é comercializado."
        ],
        [
          "Qual prática reduz contaminações após a colheita?",
          [
            "Usar materiais contaminados",
            "Acumular resíduos húmidos",
            "Misturar produtos com químicos",
            "Lavar as mãos e usar recipientes limpos"
          ],
          3,
          "Fácil",
          "A higiene e os recipientes limpos preservam a qualidade."
        ],
        [
          "Como devem ser guardadas muitas sementes?",
          [
            "Em local seco, fresco e protegido",
            "Em local quente e húmido",
            "Aberto à chuva",
            "Misturadas com esterco fresco"
          ],
          0,
          "Fácil",
          "A secura e a temperatura adequada conservam a viabilidade."
        ],
        [
          "Para que serve um teste de germinação?",
          [
            "Calcular o preço da terra",
            "Avaliar a capacidade de as sementes germinarem",
            "Medir o pH do solo",
            "Identificar animais"
          ],
          1,
          "Médio",
          "O teste estima a qualidade das sementes antes da semeadura."
        ],
        [
          "Como a compactação excessiva afecta as raízes?",
          [
            "Elimina pragas",
            "Acelera a germinação",
            "Dificulta a penetração, a aeração e a infiltração",
            "Aumenta a fotossíntese"
          ],
          2,
          "Médio",
          "O solo compactado oferece menos espaço para ar, água e raízes."
        ],
        [
          "Qual é um cuidado na selecção de mudas?",
          [
            "Escolher plantas amarelas",
            "Escolher raízes danificadas",
            "Escolher apenas pelo vaso",
            "Escolher plantas saudáveis, sem pragas e com boa estrutura"
          ],
          3,
          "Fácil",
          "Mudas saudáveis têm maior capacidade de se estabelecer."
        ],
        [
          "Qual é uma medida de segurança ao preparar o terreno?",
          [
            "Usar equipamentos adequados e seguir instruções",
            "Trabalhar sem calçado de protecção",
            "Manusear máquinas sem verificar",
            "Deixar crianças perto das máquinas"
          ],
          0,
          "Fácil",
          "A protecção individual e o manejo seguro reduzem acidentes."
        ],
        [
          "Para que serve uma estaca de suporte?",
          [
            "Eliminar pragas",
            "Sustentar plantas que crescem na vertical",
            "Medir o pH",
            "Armazenar sementes"
          ],
          1,
          "Fácil",
          "A estaca ajuda plantas altas ou frágeis a manter a verticalidade."
        ],
        [
          "O que é uma plântula?",
          [
            "Raiz seca",
            "Tipo de adubo",
            "Planta jovem recentemente formada a partir de uma semente",
            "Fruto maduro"
          ],
          2,
          "Fácil",
          "A plântula é a fase jovem da planta antes do desenvolvimento completo."
        ],
        [
          "Para que serve uma rede de protecção no campo?",
          [
            "Aumentar a salinidade",
            "Substituir a rega",
            "Produzir sementes",
            "Reduzir o acesso de alguns animais ou insectos"
          ],
          3,
          "Médio",
          "A rede pode funcionar como barreira física conforme o objectivo."
        ],
        [
          "O que é desbaste de plântulas?",
          [
            "Retirar plântulas em excesso para manter boa distribuição",
            "Regar todas as plântulas",
            "Colher todas as folhas",
            "Compactar o solo"
          ],
          0,
          "Médio",
          "O desbaste evita competição excessiva entre plântulas próximas."
        ]
      ]
    },
  ];

  var NOVAS = [];
  var vistos = {};
  function chave(texto) { return String(texto).toLowerCase().replace(/\s+/g, " ").trim(); }
  window.BANCO_APP.forEach(function (p) { if (p && p.pergunta) vistos[chave(p.pergunta)] = true; });
  LOTES.forEach(function (lote) {
    lote.perguntas.forEach(function (item) {
      var chavePergunta = chave(item[0]);
      if (vistos[chavePergunta]) throw new Error("Pergunta duplicada: " + item[0]);
      if (!item[1] || item[1].length !== 4 || new Set(item[1]).size !== 4) throw new Error("Quatro opções distintas são obrigatórias: " + item[0]);
      if (item[2] < 0 || item[2] > 3) throw new Error("Índice de resposta inválido: " + item[0]);
      if (!item[4]) throw new Error("Explicação obrigatória: " + item[0]);
      vistos[chavePergunta] = true;
      NOVAS.push({ ministerio: lote.ministry, nivel: lote.nivel, curso: lote.curso, classe: lote.classe, disciplina: lote.disciplina, pergunta: item[0], opcoes: item[1].slice(), correta: item[2], dificuldade: item[3], explicacao: item[4], imagem: null });
    });
  });
  NOVAS.forEach(function (p) { window.BANCO_APP.push(p); });
  window.BANCO_APP_TOTAL = window.BANCO_APP.length;
  window.BANCO_TECNICAS_CARREGADO = true;
  window.BANCO_TECNICAS_TOTAL = NOVAS.length;
})();
