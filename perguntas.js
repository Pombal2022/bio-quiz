// ===== PERGUNTAS.JS - v20 =====
let banco=[], minhasPerguntas=JSON.parse(localStorage.getItem('minhasPerguntas')||'[]');
let ranking=JSON.parse(localStorage.getItem('rankingBio')||'[]');

const MAPA={
 "I Ciclo - MED":{"Ensino Geral - I Ciclo":["Biologia","Língua Portuguesa","Matemática","História","Geografia","Física","Química","Inglês","Educação Física"]},
 "II Ciclo - MED":{"Ensino Geral - II Ciclo":["Biologia","Língua Portuguesa","Matemática","História","Geografia","Física","Química","Inglês"],"IMAG - Contabilidade":["Contabilidade","Gestão","Matemática Financeira","Informática"],"IMAG - Informática":["Informática","Programação","Redes","Matemática"]},
 "II Ciclo - MINSA":{"Enfermagem":["Biologia","Anatomia","Enfermagem","Farmacologia","Saúde"],"Análises Clínicas":["Biologia","Análises Clínicas","Hematologia","Microbiologia"],"Farmácia":["Farmácia","Farmacologia","Biologia","Química"],"Fisioterapia":["Fisioterapia","Anatomia","Biologia"],"Nutrição":["Nutrição","Biologia","Dietética"]},
 "Superior - MESCTI":{"Medicina":["Anatomia","Biologia","Fisiologia","Farmacologia"],"Enfermagem Superior":["Enfermagem","Anatomia","Farmacologia"],"Engenharia Informática":["Programação","Redes","Matemática","Informática"],"Gestão":["Gestão","Contabilidade","Economia"],"Direito":["Direito","História"]}
};
function norm(p){
 let o=p.o||p.opcoes||p.alternativas||p.respostas||[];
 if(typeof o==='object'&&!Array.isArray(o)) o=[o.A||'',o.B||'',o.C||'',o.D||''];
 let c=p.c??p.certa??p.correta??p.resposta_certa??0;
 if(typeof c==='string'){let l=c.trim().toUpperCase(); if(['A','B','C','D'].includes(l)) c='ABCD'.indexOf(l); else c=parseInt(c)||0;}
 return {id:p.id||Date.now()+Math.random(), nivel:Number(p.nivel||1), ciclo:p.ciclo||'', area:p.area||'', disc:p.disc||p.disciplina||'', q:p.q||p.pergunta||'', o:o, c:Number(c)||0, e:p.e||p.explicacao||''};
}
function getBanco(){ return [...banco.map(norm), ...minhasPerguntas.map(norm)]; }
