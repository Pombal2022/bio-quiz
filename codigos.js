// perguntas.js - v23 - AGRUPAMENTO OFICIAL ANGOLA
let banco=[], minhasPerguntas=JSON.parse(localStorage.getItem('minhasPerguntas')||'[]');
let ranking=JSON.parse(localStorage.getItem('rankingBio')||'[]');
const MAPA={
 "Ensino Primário - MED":{
  "Ensino Primário - 1ª a 6ª":["Língua Portuguesa","Matemática","Estudo do Meio","Ciências da Natureza","História","Geografia","Educação Manual e Plástica","Educação Musical","Educação Física","Educação Moral e Cívica","Língua Inglesa","Língua Nacional"]
 },
 "I Ciclo - MED":{
  "Ensino Geral - I Ciclo":["Língua Portuguesa","Língua Estrangeira - Inglês","Língua Estrangeira - Francês","Matemática","Biologia","Física","Química","Geografia","História","Educação Física","Educação Moral e Cívica","Educação Visual e Plástica","Educação Laboral","Empreendedorismo"]
 },
 "II Ciclo - Ensino Geral":{
  "Ciências Físicas e Biológicas":["Biologia","Física","Química","Matemática","Língua Portuguesa","Inglês","Filosofia","História","Geografia","Geometria Descritiva","Educação Física","Informática"],
  "Ciências Económicas e Jurídicas":["Introdução à Economia","Introdução ao Direito","História","Geografia","Língua Portuguesa","Matemática","Filosofia","Inglês","Sociologia","Psicologia"],
  "Ciências Humanas":["História","Geografia","Língua Portuguesa","Filosofia","Sociologia","Psicologia","Antropologia","Desenvolvimento Económico e Social","Literatura Angolana","Literatura Universal","Inglês"],
  "Artes Visuais":["História das Artes","Teoria e Prática do Design","Técnicas de Expressão Artística","Educação Visual e Plástica","Desenho","Língua Portuguesa","História","Filosofia"]
 },
 "II Ciclo - Técnico Profissional":{
  "IMAG - Administração e Gestão":["Contabilidade","Gestão","Finanças","Comércio","Administração Pública","Gestão de Recursos Humanos","Estatística e Planeamento","Informática de Gestão","Economia"],
  "Informática":["Informática","Programação","Redes","Gestão de Sistemas Informáticos","Multimédia","Matemática","Língua Portuguesa"],
  "Industrial - Electricidade / Mecânica":["Electricidade","Electrónica","Mecatrónica","Mecânica","Frio e Climatização","Manutenção Industrial","Física","Matemática"],
  "Construção Civil":["Construção Civil","Topografia","Desenho Técnico","Matemática","Física"],
  "Agricultura / Pescas / Alimentar":["Agricultura","Produção Vegetal","Produção Animal","Gestão Agrícola","Recursos Florestais","Agro-Alimentar"],
  "Saúde - ITS":["Anatomia e Fisiologia Humana","Enfermagem","Análises Clínicas","Farmácia"],
  "Magistério - Formação de Professores":["Pedagogia","Didáctica","Psicologia","Língua Portuguesa","Matemática","Prática Pedagógica","Ensino Primário"],
  "Comunicação e Informação":["Comunicação Social","Jornalismo","Marketing","Informática"]
 },
 "Ensino Superior - MESCTI":{
  "Ciências da Saúde":["Medicina","Enfermagem","Análises Clínicas e Saúde Pública","Ciências Farmacêuticas","Fisioterapia","Nutrição","Medicina Dentária","Saúde Pública"],
  "Ciências Sociais e Humanas":["Direito","Psicologia","Sociologia","Comunicação Social","Ciências Políticas e Administrativas","Antropologia","Serviço Social","Relações Internacionais"],
  "Engenharias":["Engenharia Informática","Engenharia Civil","Engenharia de Petróleos","Engenharia Electrotécnica e Telecomunicações","Engenharia Mecânica","Engenharia do Ambiente","Arquitectura e Urbanismo"],
  "Ciências Económicas e Empresariais":["Economia","Gestão de Empresas","Contabilidade","Gestão de Recursos Humanos","Finanças","Auditoria","Marketing"],
  "Ciências da Educação":["Pedagogia","Ensino Primário","Educação de Infância","Ensino de Língua Portuguesa","Ciências da Educação Física e Desporto","Educação Especial"],
  "Ciências Agrárias e Naturais":["Agronomia","Medicina Veterinária","Biologia","Geologia","Química","Física","Matemática"]
 },
 "Preparatório MINSA":{
  "Carreira Médica":["Medicina - Clínica Geral","Anatomia","Fisiologia","Farmacologia","Patologia","Semiologia","Ética Médica","Cultura Geral / Saúde Angola"],
  "Carreira Enfermagem":["Sinais Vitais","Cálculos de Medicamentos","Suporte Básico de Vida","Banho no Leito","Administração de Medicação","Enfermagem Médico-Cirúrgica","Enfermagem Pediátrica","Enfermagem Obstétrica","Ética e Deontologia"],
  "Diagnóstico e Terapêutica - Análises Clínicas":["Hematologia","Bioquímica Clínica","Microbiologia Clínica","Parasitologia","Imunologia","Urinologia","Coproparasitologia","Imunohematologia","Biossegurança"],
  "Diagnóstico e Terapêutica - Farmácia":["Farmacologia","Farmácia Galénica","Química Farmacêutica","Gestão Farmacêutica"],
  "Diagnóstico e Terapêutica - Fisioterapia / Radiologia / Outros":["Fisioterapia","Radiologia","Cardiopneumologia","Electromedicina","Estomatologia","Nutrição","Psicologia Clínica","Saúde Ambiental"],
  "Apoio Hospitalar":["Secretariado Clínico","Vigilância","Condução de Ambulância","Primeiros Socorros","Ética e Atendimento","Maqueiro - Transporte de Doentes"],
  "Regime Geral / Trabalhador Social":["Administração Pública","Contabilidade","Direito","Gestão de Recursos Humanos","Estatística","Informática","Assistência Social"]
 }
};
function norm(p){
 let o=p.o||p.opcoes||[];
 if(typeof o==='object'&&!Array.isArray(o)) o=[o.A||'',o.B||'',o.C||'',o.D||''];
 let c=p.c??p.certa??0;
 if(typeof c==='string'){let l=c.trim().toUpperCase(); if(['A','B','C','D'].includes(l)) c='ABCD'.indexOf(l); else c=parseInt(c)||0;}
 return {id:p.id||Date.now()+Math.random(), nivel:Number(p.nivel||1), ciclo:p.ciclo||'', area:p.area||'', disc:p.disc||p.disciplina||'', q:p.q||p.pergunta||'', o:o, c:Number(c)||0, e:p.e||p.explicacao||''};
}
function getBanco(){ return [...banco.map(norm), ...minhasPerguntas.map(norm)]; }
