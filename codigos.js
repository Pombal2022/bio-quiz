// ===== BIO QUIZ PRO v20 - André Pombal =====
let banco=[], minhasPerguntas=JSON.parse(localStorage.getItem('minhasPerguntas')||'[]');
let codigos=JSON.parse(localStorage.getItem('codigosBio')||'[]');
let ranking=JSON.parse(localStorage.getItem('rankingBio')||'[]');
let nivelSel=1, planoSel='MINSA Enfermagem - Mensal - 2000', filtroCod='todos';
let quiz=[], idx=0, pontos=0, certas=0, timer=null, tempo=30, nomeAtual='', demoUsado=false, usuarioAtual=null;

const MAPA={
 "I Ciclo - MED":{"Ensino Geral - I Ciclo":["Biologia","Língua Portuguesa","Matemática","História","Geografia","Física","Química","Inglês","Educação Física"]},
 "II Ciclo - MED":{"Ensino Geral - II Ciclo":["Biologia","Língua Portuguesa","Matemática","História","Geografia","Física","Química","Inglês"],"IMAG - Contabilidade":["Contabilidade","Gestão","Matemática Financeira","Informática"],"IMAG - Informática":["Informática","Programação","Redes","Matemática"]},
 "II Ciclo - MINSA":{"Enfermagem":["Biologia","Anatomia","Enfermagem","Farmacologia","Saúde"],"Análises Clínicas":["Biologia","Análises Clínicas","Hematologia","Microbiologia"],"Farmácia":["Farmácia","Farmacologia","Biologia","Química"],"Fisioterapia":["Fisioterapia","Anatomia","Biologia"],"Nutrição":["Nutrição","Biologia","Dietética"]},
 "Superior - MESCTI":{"Medicina":["Anatomia","Biologia","Fisiologia","Farmacologia"],"Enfermagem Superior":["Enfermagem","Anatomia","Farmacologia"],"Engenharia Informática":["Programação","Redes","Matemática","Informática"],"Gestão":["Gestão","Contabilidade","Economia"],"Direito":["Direito","História"]}
};
const PLANOS=[
 {id:"MINSA-ENF-M", nome:"MINSA Enfermagem - Mensal", ciclo:"II Ciclo - MINSA", area:"Enfermagem", dias:30, preco:2000},
 {id:"MINSA-ENF-T", nome:"MINSA Enfermagem - Trimestral", ciclo:"II Ciclo - MINSA", area:"Enfermagem", dias:90, preco:5000},
 {id:"MINSA-ANA-M", nome:"MINSA Análises Clínicas - Mensal", ciclo:"II Ciclo - MINSA", area:"Análises Clínicas", dias:30, preco:2000},
 {id:"MED-GERAL-M", nome:"MED Geral - Mensal", ciclo:"I Ciclo - MED", area:"Ensino Geral - I Ciclo", dias:30, preco:1500},
 {id:"SUP-MED-M", nome:"Superior Medicina - Mensal", ciclo:"Superior - MESCTI", area:"Medicina", dias:30, preco:3000},
];

function norm(p){
 let o=p.o||p.opcoes||p.alternativas||p.respostas||[];
 if(typeof o==='object'&&!Array.isArray(o)) o=[o.A||'',o.B||'',o.C||'',o.D||''];
 let c=p.c??p.certa??p.correta??p.resposta_certa??0;
 if(typeof c==='string'){let l=c.trim().toUpperCase(); if(['A','B','C','D'].includes(l)) c='ABCD'.indexOf(l); else c=parseInt(c)||0;}
 return {id:p.id||Date.now()+Math.random(), nivel:Number(p.nivel||1), ciclo:p.ciclo||'', area:p.area||'', disc:p.disc||p.disciplina||'', q:p.q||p.pergunta||'', o:o, c:Number(c)||0, e:p.e||p.explicacao||''};
}
function getBanco(){ return [...banco.map(norm), ...minhasPerguntas.map(norm)]; }
fetch('pergunta1.json').then(r=>r.json()).then(d=>{ let arr=Array.isArray(d)?d:(d.perguntas||d.data||[]); banco=arr.map(norm); mudarCiclo(); atualizarInfo(); }).catch(()=>{ mudarCiclo(); atualizarInfo(); });

// ===== USUÁRIO =====
function escolherPlano(p,el){ planoSel=p; document.querySelectorAll('.preco-card').forEach(c=>c.classList.remove('ativo')); if(el) el.classList.add('ativo'); document.getElementById('plano-sel').textContent='✅ Plano: '+p; }
function escolherNivel(n){ nivelSel=n; ['nv1','nv2','nv3','nv4'].forEach((id,i)=>{let e=document.getElementById(id); if(e) e.style.outline=(i+1===n)?'3px solid #4ade80':'none';}); document.getElementById('nivel-sel').textContent='✅ Nível: '+n; }
function mudarCiclo(){ let ciclo=document.getElementById('sel-ciclo').value; let selA=document.getElementById('sel-area'); selA.innerHTML=''; let areas=ciclo==='Todos'?Object.values(MAPA).flatMap(o=>Object.keys(o)):Object.keys(MAPA[ciclo]||{}); areas.forEach(a=>{let op=document.createElement('option'); op.value=a; op.textContent=a; selA.appendChild(op);}); mudarArea(); }
function mudarArea(){ let ciclo=document.getElementById('sel-ciclo').value, area=document.getElementById('sel-area').value; let selD=document.getElementById('sel-disc'); selD.innerHTML=''; let discs=[]; if(ciclo==='Todos'){Object.values(MAPA).forEach(o=>Object.values(o).forEach(d=>discs.push(...d)));} else discs=MAPA[ciclo]?.[area]||[]; [...new Set(discs)].forEach(d=>{let op=document.createElement('option'); op.value=d; op.textContent=d; selD.appendChild(op);}); atualizarInfo(); }
function atualizarInfo(){ let ciclo=document.getElementById('sel-ciclo').value, area=document.getElementById('sel-area').value, disc=document.getElementById('sel-disc').value; let total=getBanco().filter(p=>{ if(nivelSel!==0&&p.nivel!==nivelSel) return false; if(ciclo!=='Todos'&&p.ciclo&&p.ciclo!==ciclo) return false; if(area&&p.area&&p.area!==area) return false; if(disc&&p.disc&&p.disc!==disc) return false; return true;}); let el=document.getElementById('info-sel'); if(el) el.textContent=total.length>0?`📚 ${total.length} perguntas - ${disc||''}`:'📚 Ainda não há perguntas para esta disciplina / nível'; }
function comprarWhatsApp(tipo){ let num=tipo==='pessoal'?'244931323434':'244950379385'; let msg=encodeURIComponent(`Olá André! Quero comprar BIO QUIZ PRO - Plano: ${planoSel}. Nome: ${document.getElementById('nome').value||''}`); window.open(`https://wa.me/${num}?text=${msg}`,'_blank'); }
function testarDemo(){ let nome=document.getElementById('nome').value.trim(); if(!nome){alert('Escreve teu nome primeiro!');return;} if(demoUsado){alert('Demo já usado!');return;} document.getElementById('codigo-acesso').value='DEMO'; alert('✅ DEMO ativado! Clica COMEÇAR QUIZ'); }
function validarCodigo(){
 let cod=document.getElementById('codigo-acesso').value.trim().toUpperCase(); let nome=document.getElementById('nome').value.trim();
 if(!nome) return {ok:false,msg:'Escreve teu nome!'};
 if(cod==='DEMO'){ demoUsado=true; return {ok:true}; }
 if(!cod) return {ok:false,msg:'Escreve o código ou usa DEMO'};
 let c=codigos.find(x=>x.codigo===cod);
 if(!c) return {ok:false,msg:'❌ Código inválido'};
 if(c.nome&&c.nome.toLowerCase()!==nome.toLowerCase()) return {ok:false,msg:'❌ Este código é de '+c.nome};
 if(new Date(c.expira)<new Date()) return {ok:false,msg:'❌ Código expirado'};
 usuarioAtual=c;
 // NÍVEL PAGO: trava área e liberta TODAS disciplinas da área
 document.getElementById('sel-ciclo').value=c.ciclo; mudarCiclo();
 document.getElementById('sel-area').value=c.area; mudarArea();
 document.getElementById('info-acesso').textContent=`✅ ${c.plano} | Acesso a TODAS: ${c.disciplinas.join(', ')}`;
 return {ok:true};
}
function comecar(){ let v=validarCodigo(); if(!v.ok){document.getElementById('codigo-msg').textContent=v.msg;return;} nomeAtual=document.getElementById('nome').value.trim(); let ciclo=document.getElementById('sel-ciclo').value, area=document.getElementById('sel-area').value, disc=document.getElementById('sel-disc').value; quiz=getBanco().filter(p=>{ if(nivelSel!==0&&p.nivel!==nivelSel) return false; if(ciclo!=='Todos'&&p.ciclo&&p.ciclo!==ciclo) return false; if(area&&p.area&&p.area!==area) return false; if(disc&&p.disc&&p.disc!==disc) return false; return true;}); if(quiz.length===0){alert('Ainda não há perguntas para esta disciplina / nível');return;} quiz=quiz.sort(()=>Math.random()-0.5).slice(0,10); idx=0; pontos=0; certas=0; mostrarTela('tela-quiz'); mostrarPergunta(); }
function mostrarTela(id
