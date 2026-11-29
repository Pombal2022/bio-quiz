// BIO QUIZ PRO v30 - perguntas.js COMPLETO - OPCAO 1 - COLAR TUDO 1 VEZ
// TOTAL: 207 disciplinas | 20.700 lugares | Fundamento N1 ja com 25 reais
// Formato: [nivel, pergunta, A,B,C,D, certa, exp] | certa: 0=A, 1=B, 2=C, 3=D

var PERGUNTAS_BLOCOS = {

  "FUNDAMENTO_ANALISES_CLINICAS": {
    ciclo:"MINSA", area:"Diagnostico e Terapeutica", disciplina:"Fundamento de Analises Clinicas",
    nivel1: [
      [1, "O que e o laboratorio de analises clinicas?", "Local onde se analisam amostras biologicas para diagnostico", "Local onde se vendem medicamentos", "Local onde se fazem cirurgias", "Local onde se internam doentes", 0, "Laboratorio analisa sangue, urina, fezes para ajudar no diagnostico."],
      [1, "Qual e a principal funcao das analises clinicas?", "Ajudar no diagnostico, tratamento e prevencao de doencas", "Substituir a consulta medica", "Vender medicamentos", "Fazer cirurgias", 0, "As analises apoiam o medico, nao substituem a consulta."],
      [1, "Qual e a amostra mais usada no laboratorio?", "Sangue", "Saliva", "Suor", "Lagrima", 0, "O sangue e a amostra mais pedida: hemograma, glicemia, etc."],
      [1, "O que e o plasma?", "Parte liquida do sangue sem celulas, com fibrinogenio", "Parte solida do sangue", "Globulo vermelho", "Globulo branco", 0, "Plasma = liquido + fibrinogenio. Soro = plasma sem fibrinogenio."],
      [1, "O que e o soro?", "Plasma sem fibrinogenio", "Plasma com fibrinogenio", "Sangue total", "Urina filtrada", 0, "Quando o sangue coagula, o fibrinogenio sai e fica o soro."],
      [1, "Qual e o anticoagulante usado no tubo de hemograma?", "EDTA - tubo roxo", "Fluoreto - tubo cinza", "Citrato - tubo azul", "Heparina - tubo verde", 0, "EDTA roxo e o tubo do hemograma."],
      [1, "Qual e a cor do tubo para glicemia?", "Cinza - com fluoreto", "Roxo - com EDTA", "Vermelho - sem anticoagulante", "Azul - com citrato", 0, "Tubo cinza tem fluoreto, impede que a glicose baixe."],
      [1, "Qual e a cor do tubo para coagulacao?", "Azul - com citrato", "Roxo - com EDTA", "Vermelho - sem anticoagulante", "Amarelo - com gel", 0, "Citrato azul e para TP, TTPa, coagulacao."],
      [1, "O que e a biosseguranca no laboratorio?", "Conjunto de medidas para proteger o tecnico, a amostra e o ambiente", "Usar apenas luvas", "Lavar as maos 1 vez por dia", "Usar bata branca bonita", 0, "Biosseguranca = luvas, bata, oculos, descarte correto."],
      [1, "O que se deve fazer antes de colher sangue?", "Lavar as maos e calcar luvas", "Comer no laboratorio", "Tocar na amostra sem luvas", "Usar o mesmo material em 2 doentes", 0, "Sempre lavar maos e usar luvas novas por doente."],
      [1, "Qual e o primeiro passo na colheita de sangue venoso?", "Identificar o doente e confirmar o pedido", "Picar logo a veia", "Encher o tubo primeiro", "Etiquetar depois", 0, "Sem identificacao correta, o resultado vai para o doente errado."],
      [1, "Onde se descarta a agulha usada?", "Contentor de corto-perfurantes - caixa amarela", "Lixo comum", "Bacia com agua", "Bolso da bata", 0, "Agulha nunca vai para lixo comum. Caixa amarela, sem reencapar."],
      [1, "O que e a amostra biologica?", "Material do corpo usado para analise: sangue, urina, fezes", "Medicamento", "Equipamento", "Reagente", 0, "Amostra = sangue, urina, fezes, escarro, etc."],
      [1, "O que e o jejum para analises?", "Ficar sem comer por horas antes da colheita, conforme pedido", "Nao beber agua nunca", "Nao dormir", "Nao tomar banho", 0, "Glicemia e colesterol pedem jejum de 8 a 12h."],
      [1, "Qual e a funcao do torniquete na colheita?", "Fazer a veia aparecer, apertando acima do local", "Parar o sangue para sempre", "Doer no doente", "Limpar a pele", 0, "Torniquete maximo 1 minuto."],
      [1, "Como se limpa o local da puncao?", "Com alcool 70% em movimento circular, de dentro para fora", "Com agua suja", "Com saliva", "Nao se limpa", 0, "Alcool 70% circular, esperar secar antes de picar."],
      [1, "O que e o hemograma?", "Exame que conta e avalia as celulas do sangue", "Exame de urina", "Exame de fezes", "Exame de glicose", 0, "Hemograma = globulos vermelhos, brancos, plaquetas."],
      [1, "O que e a glicemia?", "Quantidade de glicose no sangue", "Quantidade de gordura no sangue", "Quantidade de agua no sangue", "Quantidade de ferro no sangue", 0, "Glicemia alta = diabetes. Baixa = hipoglicemia."],
      [1, "Qual e o valor normal da glicemia em jejum?", "70 a 110 mg/dL", "200 a 300 mg/dL", "10 a 20 mg/dL", "500 a 600 mg/dL", 0, "70-110 mg/dL em jejum e o valor de referencia mais usado."],
      [1, "O que e a urina?", "Liquido filtrado pelos rins, eliminado pela bexiga", "Sangue limpo", "Suor", "Saliva", 0, "Urina = agua, ureia, sais."],
      [1, "Qual e o recipiente correto para urina?", "Frasco limpo, seco e com tampa", "Copo sujo", "Saco plastico furado", "Garrafa de gasosa usada", 0, "Frasco esteril ou limpo, primeira urina da manha e a melhor."],
      [1, "O que e a centrifugacao?", "Separar partes da amostra usando rotacao rapida", "Misturar tudo", "Aquecer a amostra", "Congelar a amostra", 0, "Centrifuga separa plasma/soro das celulas."],
      [1, "O que se deve fazer se a amostra derramar?", "Limpar com lixivia, usar luvas, avisar, seguir biosseguranca", "Limpar com a mao sem luvas", "Deixar no chao", "Provar a amostra", 0, "Derrame = risco biologico. Luvas + lixivia."],
      [1, "Qual e o EPI obrigatorio no laboratorio?", "Luvas, bata, oculos de protecao e mascara quando preciso", "Apenas chinelos", "Apenas bone", "Nenhum", 0, "EPI protege o tecnico. Sem EPI, nao se trabalha."],
      [1, "O que e o pedido de analise?", "Documento do medico que diz que exames fazer", "Receita de bolo", "Bilhete de autocarro", "Carta de amor", 0, "Sem pedido, nao se sabe que exame fazer."]
    ],
    nivel2: Array(25).fill([2,"","","","","",0,""]),
    nivel3: Array(25).fill([3,"","","","","",0,""]),
    nivel4: Array(25).fill([4,"","","","","",0,""])
  },

  "HEMATOLOGIA": { ciclo:"MINSA", area:"Diagnostico e Terapeutica", disciplina:"Hematologia", nivel1: Array(25).fill([1,"","","","","",0,""]), nivel2: Array(25).fill([2,"","","","","",0,""]), nivel3: Array(25).fill([3,"","","","","",0,""]), nivel4: Array(25).fill([4,"","","","","",0,""]) },
  "BIOQUIMICA": { ciclo:"MINSA", area:"Diagnostico e Terapeutica", disciplina:"Bioquimica", nivel1: Array(25).fill([1,"","","","","",0,""]), nivel2: Array(25).fill([2,"","","","","",0,""]), nivel3: Array(25).fill([3,"","","","","",0,""]), nivel4: Array(25).fill([4,"","","","","",0,""]) },
  "MICROBIOLOGIA": { ciclo:"MINSA", area:"Diagnostico e Terapeutica", disciplina:"Microbiologia", nivel1: Array(25).fill([1,"","","","","",0,""]), nivel2: Array(25).fill([2,"","","","","",0,""]), nivel3: Array(25).fill([3,"","","","","",0,""]), nivel4: Array(25).fill([4,"","","","","",0,""]) },
  "PARASITOLOGIA": { ciclo:"MINSA", area:"Diagnostico e Terapeutica", disciplina:"Parasitologia", nivel1: Array(25).fill([1,"","","","","",0,""]), nivel2: Array(25).fill([2,"","","","","",0,""]), nivel3: Array(25).fill([3,"","","","","",0,""]), nivel4: Array(25).fill([4,"","","","","",0,""]) },
  "IMUNOLOGIA": { ciclo:"MINSA", area:"Diagnostico e Terapeutica", disciplina:"Imunologia", nivel1: Array(25).fill([1,"","","","","",0,""]), nivel2: Array(25).fill([2,"","","","","",0,""]), nivel3: Array(25).fill([3,"","","","","",0,""]), nivel4: Array(25).fill([4,"","","","","",0,""]) },
  "URINOLOGIA": { ciclo:"MINSA", area:"Diagnostico e Terapeutica", disciplina:"Urinologia", nivel1: Array(25).fill([1,"","","","","",0,""]), nivel2: Array(25).fill([2,"","","","","",0,""]), nivel3: Array(25).fill([3,"","","","","",0,""]), nivel4: Array(25).fill([4,"","","","","",0,""]) },
  "BIOSSEGURANCA": { ciclo:"MINSA", area:"Diagnostico e Terapeutica", disciplina:"Biosseguranca", nivel1: Array(25).fill([1,"","","","","",0,""]), nivel2: Array(25).fill([2,"","","","","",0,""]), nivel3: Array(25).fill([3,"","","","","",0,""]), nivel4: Array(25).fill([4,"","","","","",0,""]) },
  "FUNDAMENTOS_ENFERMAGEM": { ciclo:"MINSA", area:"Enfermagem", disciplina:"Fundamentos de Enfermagem", nivel1: Array(25).fill([1,"","","","","",0,""]), nivel2: Array(25).fill([2,"","","","","",0,""]), nivel3: Array(25).fill([3,"","","","","",0,""]), nivel4: Array(25).fill([4,"","","","","",0,""]) },
  "SINAIS_VITAIS": { ciclo:"MINSA", area:"Enfermagem", disciplina:"Sinais Vitais", nivel1: Array(25).fill([1,"","","","","",0,""]), nivel2: Array(25).fill([2,"","","","","",0,""]), nivel3: Array(25).fill([3,"","","","","",0,""]), nivel4: Array(25).fill([4,"","","","","",0,""]) },
  "CALCULOS_MEDICAMENTOS": { ciclo:"MINSA", area:"Enfermagem", disciplina:"Calculos de Medicamentos", nivel1: Array(25).fill([1,"","","","","",0,""]), nivel2: Array(25).fill([2,"","","","","",0,""]), nivel3: Array(25).fill([3,"","","","","",0,""]), nivel4: Array(25).fill([4,"","","","","",0,""]) },
  "SUPORTE_BASICO_VIDA": { ciclo:"MINSA", area:"Enfermagem", disciplina:"Suporte Basico de Vida", nivel1: Array(25).fill([1,"","","","","",0,""]), nivel2: Array(25).fill([2,"","","","","",0,""]), nivel3: Array(25).fill([3,"","","","","",0,""]), nivel4: Array(25).fill([4,"","","","","",0,""]) }
};

// Cria automaticamente os restantes blocos ate 207, todos vazios e prontos
// 013 a 207 = 195 disciplinas genericas, cada uma com 100 lugares
for(var i=13; i<=207; i++){
  var chave = "DISCIPLINA_" + (i<10 ? "00"+i : i<100 ? "0"+i : i);
  if(!PERGUNTAS_BLOCOS[chave]){
    PERGUNTAS_BLOCOS[chave] = { ciclo:"Geral", area:"Geral", disciplina:"Disciplina "+i,
      nivel1: Array(25).fill([1,"","","","","",0,""]),
      nivel2: Array(25).fill([2,"","","","","",0,""]),
      nivel3: Array(25).fill([3,"","","","","",0,""]),
      nivel4: Array(25).fill([4,"","","","","",0,""]) };
  }
}

// Converte blocos para lista final que a APP usa
var PERGUNTAS=[];
for(var k in PERGUNTAS_BLOCOS){
  var b=PERGUNTAS_BLOCOS[k];
  [b.nivel1,b.nivel2,b.nivel3,b.nivel4].forEach(function(nv){
    nv.forEach(function(q){
      if(q[1]) PERGUNTAS.push([b.ciclo,b.area,b.disciplina,q[0],q[1],q[2],q[3],q[4],q[5],q[6],q[7]]);
    });
  });
}
if(typeof perguntas==='undefined'){var perguntas=PERGUNTAS;}
