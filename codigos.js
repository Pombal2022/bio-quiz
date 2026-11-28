// FIX v25 - MAPA dentro do app.js - ativa Área + Disciplina mesmo se perguntas.js estiver velho
if(typeof MAPA==='undefined'||!MAPA['II Ciclo - Ensino Geral']){
var MAPA={
"Ensino Primário - MED":{"Ensino Primário - 1ª a 6ª":["Língua Portuguesa","Matemática","Estudo do Meio","Ciências da Natureza","História","Geografia","Educação Manual e Plástica","Educação Musical","Educação Física","Educação Moral e Cívica","Língua Inglesa","Língua Nacional"]},
"I Ciclo - MED":{"Ensino Geral - I Ciclo":["Língua Portuguesa","Língua Estrangeira - Inglês","Língua Estrangeira - Francês","Matemática","Biologia","Física","Química","Geografia","História","Educação Física","Educação Moral e Cívica","Educação Visual e Plástica","Educação Laboral","Empreendedorismo"]},
"II Ciclo - Ensino Geral":{"Ciências Físicas e Biológicas":["Biologia","Física","Química","Matemática","Língua Portuguesa","Inglês","Filosofia","História","Geografia","Geometria Descritiva","Educação Física","Informática"],"Ciências Económicas e Jurídicas":["Introdução à Economia","Introdução ao Direito","História","Geografia","Língua Portuguesa","Matemática","Filosofia","Inglês","Sociologia","Psicologia"],"Ciências Humanas":["História","Geografia","Língua Portuguesa","Filosofia","Sociologia","Psicologia","Antropologia","Desenvolvimento Económico e Social","Literatura Angolana","Literatura Universal","Inglês"],"Artes Visuais":["História das Artes","Teoria e Prática do Design","Técnicas de Expressão Artística","Educação Visual e Plástica","Desenho","Língua Portuguesa","História","Filosofia"]},
"II Ciclo - Técnico Profissional":{"IMAG - Administração e Gestão":["Contabilidade","Gestão","Finanças","Comércio","Administração Pública","Gestão de Recursos Humanos","Estatística e Planeamento","Informática de Gestão","Economia"],"Informática":["Informática","Programação","Redes","Gestão de Sistemas Informáticos","Multimédia","Matemática","Língua Portuguesa"],"Industrial - Electricidade / Mecânica":["Electricidade","Electrónica","Mecatrónica","Mecânica","Frio e Climatização","Manutenção Industrial","Física","Matemática"],"Construção Civil":["Construção Civil","Topografia","Desenho Técnico","Matemática","Física"],"Agricultura / Pescas / Alimentar":["Agricultura","Produção Vegetal","Produção Animal","Gestão Agrícola","Recursos Florestais","Agro-Alimentar"],"Saúde - ITS":["Anatomia e Fisiologia Humana","Enfermagem","Análises Clínicas","Farmácia"],"Magistério - Formação de Professores":["Pedagogia","Didáctica","Psicologia","Língua Portuguesa","Matemática","Prática Pedagógica","Ensino Primário"],"Comunicação e Informação":["Comunicação Social","Jornalismo","Marketing","Informática"]},
"Ensino Superior - MESCTI":{"Ciências da Saúde":["Medicina","Enfermagem","Análises Clínicas e Saúde Pública","Ciências Farmacêuticas","Fisioterapia","Nutrição","Medicina Dentária","Saúde Pública"],"Ciências Sociais e Humanas":["Direito","Psicologia","Sociologia","Comunicação Social","Ciências Políticas e Administrativas","Antropologia","Serviço Social","Relações Internacionais"],"Engenharias":["Engenharia Informática","Engenharia Civil","Engenharia de Petróleos","Engenharia Electrotécnica e Telecomunicações","Engenharia Mecânica","Engenharia do Ambiente","Arquitectura e Urbanismo"],"Ciências Económicas e Empresariais":["Economia","Gestão de Empresas","Contabilidade","Gestão de Recursos Humanos","Finanças","Auditoria","Marketing"],"Ciências da Educação":["Pedagogia","Ensino Primário","Educação de Infância","Ensino de Língua Portuguesa","Ciências da Educação Física e Desporto","Educação Especial"],"Ciências Agrárias e Naturais":["Agronomia","Medicina Veterinária","Biologia","Geologia","Química","Física","Matemática"]},
"Preparatório MINSA":{"Carreira Médica":["Medicina - Clínica Geral","Anatomia","Fisiologia","Farmacologia","Patologia","Semiologia","Ética Médica","Cultura Geral / Saúde Angola"],"Carreira Enfermagem":["Sinais Vitais","Cálculos de Medicamentos","Suporte Básico de Vida","Banho no Leito","Administração de Medicação","Enfermagem Médico-Cirúrgica","Enfermagem Pediátrica","Enfermagem Obstétrica","Ética e Deontologia"],"Diagnóstico e Terapêutica - Análises Clínicas":["Hematologia","Bioquímica Clínica","Microbiologia Clínica","Parasitologia","Imunologia","Urinologia","Coproparasitologia","Imunohematologia","Biossegurança"],"Diagnóstico e Terapêutica - Farmácia":["Farmacologia","Farmácia Galénica","Química Farmacêutica","Gestão Farmacêutica"],"Diagnóstico e Terapêutica - Fisioterapia / Radiologia / Outros":["Fisioterapia","Radiologia","Cardiopneumologia","Electromedicina","Estomatologia","Nutrição","Psicologia Clínica","Saúde Ambiental"],"Apoio Hospitalar":["Secretariado Clínico","Vigilância","Condução de Ambulância","Primeiros Socorros","Ética e Atendimento","Maqueiro - Transporte de Doentes"],"Regime Geral / Trabalhador Social":["Administração Pública","Contabilidade","Direito","Gestão de Recursos Humanos","Estatística","Informática","Assistência Social"]}
};
}
// FORÇA ENCHER ADM ASSIM QUE ABRE - mesmo sem login
setTimeout(()=>{if(typeof encherAdm==='function')encherAdm();if(typeof encherSelects==='function')encherSelects();},500);
setTimeout(()=>{if(typeof encherAdm==='function')encherAdm();},1500);



// app.js v24 - PARTE 1
let nivelAtual=1,perguntasAtuais=[],idx=0,pontos=0,timer=null,tempoRest=30,planoSel='',filtroCod='todos';
function encherSelects(){
let sc=document.getElementById('sel-ciclo');if(!sc)return;
let ciclo=sc.value||'Ensino Primário - MED';
let sa=document.getElementById('sel-area');sa.innerHTML='';
Object.keys(MAPA[ciclo]||{}).forEach(a=>{let o=document.createElement('option');o.textContent=a;sa.appendChild(o)});
mudarArea();
}
function mudarCiclo(){encherSelects();atualizarInfo();}
function mudarArea(){
let ciclo=document.getElementById('sel-ciclo').value;
let area=document.getElementById('sel-area').value;
let sd=document.getElementById('sel-disc');sd.innerHTML='';
if(ciclo==='Todos'){sd.innerHTML='<option value="Todas">Todas Disciplinas</option>';atualizarInfo();return;}
(MAPA[ciclo][area]||[]).forEach(d=>{let o=document.createElement('option');o.textContent=d;sd.appendChild(o)});
atualizarInfo();
}
function escolherNivel(n){nivelAtual=n;document.getElementById('nivel-sel').textContent='✅ Nível: '+n;atualizarInfo();}
function atualizarInfo(){
let ciclo=document.getElementById('sel-ciclo')?.value||'Todos';
let area=document.getElementById('sel-area')?.value||'';
let disc=document.getElementById('sel-disc')?.value||'';
let total=getBanco().filter(p=>(ciclo==='Todos'||p.ciclo===ciclo)&&(area==='Todas'||!area||p.area===area)&&(disc==='Todas'||!disc||p.disc===disc)&&p.nivel===nivelAtual).length;
let el=document.getElementById('info-sel');if(el)el.textContent='📚 '+ciclo+' > '+area+' > '+disc+' | N'+nivelAtual+' | '+total+' perguntas';
}
function escolherPlano(txt,el){planoSel=txt;document.querySelectorAll('.preco-card').forEach(c=>c.classList.remove('ativo'));if(el)el.classList.add('ativo');document.getElementById('plano-sel').textContent='✅ Plano: '+txt;}
// ADM - ATIVA TUDO
function encherAdm(){
let c=document.getElementById('adm-ciclo');if(!c)return;
let ciclo=c.value;
let a=document.getElementById('adm-area');a.innerHTML='';
Object.keys(MAPA[ciclo]||{}).forEach(x=>{let o=document.createElement('option');o.textContent=x;a.appendChild(o)});
encherDiscAdm();
}
function encherDiscAdm(){
let ciclo=document.getElementById('adm-ciclo').value;
let area=document.getElementById('adm-area').value;
let d=document.getElementById('adm-disc');d.innerHTML='';
(MAPA[ciclo]?.[area]||[]).forEach(x=>{let o=document.createElement('option');o.textContent=x;d.appendChild(o)});
}
function mudarCicloAdm(){encherAdm();}
function mudarFiltroArea(){
let ciclo=document.getElementById('filtro-ciclo').value;
let fa=document.getElementById('filtro-area');fa.innerHTML='<option value="Todas">Todas Áreas</option>';
if(ciclo!=='Todas')Object.keys(MAPA[ciclo]||{}).forEach(x=>{let o=document.createElement('option');o.textContent=x;fa.appendChild(o)});
document.getElementById('filtro-disc').innerHTML='<option value="Todas">Todas Disciplinas</option>';
listarPerguntas();
}
document.addEventListener('change',e=>{
if(e.target.id==='adm-area')encherDiscAdm();
if(e.target.id==='filtro-area'){
let ciclo=document.getElementById('filtro-ciclo').value,area=e.target.value;
let fd=document.getElementById('filtro-disc');fd.innerHTML='<option value="Todas">Todas Disciplinas</option>';
if(ciclo!=='Todas'&&area!=='Todas')(MAPA[ciclo]?.[area]||[]).forEach(x=>{let o=document.createElement('option');o.textContent=x;fd.appendChild(o)});
}
});
function abrirAdm(){window.location.href='adm.html';}
function criarSenhaAdm(){let s=document.getElementById('nova-senha').value.trim(),m=document.getElementById('nova-mestra').value.trim();if(!s||!m)return alert('Preenche senha + mestra');localStorage.setItem('senhaAdm',s);localStorage.setItem('chaveMestra',m);alert('Criado!');location.reload();}
function entrarAdm(){if(document.getElementById('senha-adm').value===localStorage.getItem('senhaAdm')){document.getElementById('tela-adm-login').classList.add('hidden');document.getElementById('tela-adm').classList.remove('hidden');encherAdm();listarPerguntas();listarCodigos();}else document.getElementById('erro-adm').classList.remove('hidden');}
function entrarMestra(){if(document.getElementById('mestra-adm').value===localStorage.getItem('chaveMestra')){document.getElementById('tela-adm-login').classList.add('hidden');document.getElementById('tela-adm').classList.remove('hidden');encherAdm();listarPerguntas();listarCodigos();}else alert('Mestra errada');}
function recuperarAdmComMestra(){let m=prompt('Chave Mestre:');if(m===localStorage.getItem('chaveMestra')){let n=prompt('Nova senha ADM:');if(n){localStorage.setItem('senhaAdm',n);alert('Guardada!');}}else alert('Errada');}
function sairAdm(){document.getElementById('tela-adm').classList.add('hidden');document.getElementById('tela-adm-login').classList.remove('hidden');}
function mudarAbaAdm(aba){['perg','cod','vendas'].forEach(a=>document.getElementById('aba-'+a).classList.add('hidden'));document.getElementById('aba-'+aba).classList.remove('hidden');if(aba==='perg')encherAdm();if(aba==='cod')listarCodigos();}
// app.js v24 - PARTE 2
function adicionarPergunta(){
let p={ciclo:document.getElementById('adm-ciclo').value,area:document.getElementById('adm-area').value,disc:document.getElementById('adm-disc').value,nivel:Number(document.getElementById('adm-nivel').value),q:document.getElementById('adm-pergunta').value.trim(),o:[document.getElementById('adm-o1').value.trim(),document.getElementById('adm-o2').value.trim(),document.getElementById('adm-o3').value.trim(),document.getElementById('adm-o4').value.trim()],c:Number(document.getElementById('adm-certa').value),e:document.getElementById('adm-exp').value.trim()};
if(!p.q||!p.o[0]||!p.o[1])return alert('Preenche pergunta + A + B');
minhasPerguntas.push(p);localStorage.setItem('minhasPerguntas',JSON.stringify(minhasPerguntas));
alert('✅ '+p.ciclo+' > '+p.area+' > '+p.disc);
document.getElementById('adm-pergunta').value='';listarPerguntas();
}
function importarTudoSozinho(){
let txt=document.getElementById('adm-bloco').value;if(!txt.trim())return alert('Cola o bloco');
let ciclo=document.getElementById('adm-ciclo').value,area=document.getElementById('adm-area').value,disc=document.getElementById('adm-disc').value,nivel=Number(document.getElementById('adm-nivel').value);
let n=0;txt.split(/\n\s*\n/).forEach(b=>{
let get=k=>{let m=b.match(new RegExp(k+':\\s*([\\s\\S]*?)(?=\\n[A-E]:|$)','i'));return m?m[1].trim():''};
let q=get('P');if(!q)return;
minhasPerguntas.push({ciclo,area,disc,nivel,q,o:[get('A'),get('B'),get('C'),get('D')],c:0,e:get('E')});n++;
});
localStorage.setItem('minhasPerguntas',JSON.stringify(minhasPerguntas));alert('✅ Importadas '+n+' para '+ciclo+' > '+area+' > '+disc);listarPerguntas();
}
function listarPerguntas(){
let fc=document.getElementById('filtro-ciclo')?.value||'Todas',fa=document.getElementById('filtro-area')?.value||'Todas',fd=document.getElementById('filtro-disc')?.value||'Todas',fn=document.getElementById('filtro-nivel')?.value||'Todas';
let lista=minhasPerguntas.map((p,i)=>({...p,_i:i})).filter(p=>(fc==='Todas'||p.ciclo===fc)&&(fa==='Todas'||p.area===fa)&&(fd==='Todas'||p.disc===fd)&&(fn==='Todas'||String(p.nivel)===fn));
let box=document.getElementById('lista-q');if(!box)return;
box.innerHTML=lista.length?lista.map(p=>`<div class="card"><b>[N${p.nivel}] ${p.ciclo} > ${p.area} > ${p.disc}</b><br>${p.q}<br><small>Certa: ${'ABCD'[p.c]}</small><br><button class="btn vermelho" onclick="apagarPergunta(${p._i})">Apagar</button></div>`).join(''):'<p>Sem perguntas neste filtro.</p>';
let t=document.getElementById('total-q');if(t)t.textContent=minhasPerguntas.length;
}
function apagarPergunta(i){if(confirm('Apagar?')){minhasPerguntas.splice(i,1);localStorage.setItem('minhasPerguntas',JSON.stringify(minhasPerguntas));listarPerguntas();}}
function apagarTodas(){if(confirm('Apagar TODAS?')){minhasPerguntas=[];localStorage.setItem('minhasPerguntas','[]');listarPerguntas();}}
function apagarSoMinhas(){apagarTodas();}
function copiarMinhasPerguntas(){navigator.clipboard.writeText(JSON.stringify(minhasPerguntas));alert('Copiado');}
function gerarCodigo(){
let nome=document.getElementById('cod-nome').value.trim(),whats=document.getElementById('cod-whats').value.trim(),pid=document.getElementById('cod-plano').value;
let plano=PLANOS.find(p=>p.id===pid);if(!nome||!plano)return alert('Preenche nome + plano');
let codigo='BQ-'+Math.random().toString(36).slice(2,6).toUpperCase();
let exp=new Date();exp.setDate(exp.getDate()+plano.dias);
let u={nome,whats,codigo,plano:plano.nome,planoId:pid,ciclo:plano.ciclo,area:plano.area,preco:plano.preco,dias:plano.dias,exp:exp.toISOString(),ativo:true};
codigos.push(u);localStorage.setItem('codigosBio',JSON.stringify(codigos));
document.getElementById('codigo-gerado').classList.remove('hidden');
document.getElementById('codigo-texto').textContent='CÓDIGO: '+codigo;
document.getElementById('codigo-detalhe').textContent=nome+' | '+plano.nome+' | '+plano.ciclo+' > '+plano.area+' | Até '+exp.toLocaleDateString('pt-PT');
listarCodigos();
}
function copiarCodigo(){navigator.clipboard.writeText(document.getElementById('codigo-texto').textContent);alert('Copiado');}
function enviarCodigoWhats(){window.open('https://wa.me/244'+document.getElementById('cod-whats').value.replace(/\D/g,'')+'?text='+encodeURIComponent(document.getElementById('codigo-texto').textContent),'_blank');}
function listarCodigos(){
let box=document.getElementById('lista-codigos');if(!box)return;
let lista=codigos.filter(u=>filtroCod==='todos'||(filtroCod==='ativo'&&new Date(u.exp)>new Date())||(filtroCod==='expirado'&&new Date(u.exp)<=new Date()));
box.innerHTML=lista.map((u,i)=>`<div class="card"><b>${u.nome}</b> - ${u.codigo}<br>${u.plano} | ${u.ciclo} > ${u.area}<br>Expira: ${new Date(u.exp).toLocaleDateString('pt-PT')}<br><button class="btn vermelho" onclick="apagarCodigo(${codigos.indexOf(u)})">Apagar</button></div>`).join('')||'<p>Sem usuários</p>';
let total=codigos.reduce((s,u)=>s+(u.preco||0),0);
['vendas-total','vendas-total2'].forEach(id=>{let e=document.getElementById(id);if(e)e.textContent=total+' Kz'});
['vendas-qtd','vendas-qtd2'].forEach(id=>{let e=document.getElementById(id);if(e)e.textContent=codigos.length});
let va=document.getElementById('vendas-ativos');if(va)va.textContent=codigos.filter(u=>new Date(u.exp)>new Date()).length;
}
function apagarCodigo(i){codigos.splice(i,1);localStorage.setItem('codigosBio',JSON.stringify(codigos));listarCodigos();}
function apagarCodigos(){if(confirm('Apagar todos?')){codigos=[];localStorage.setItem('codigosBio','[]');listarCodigos();}}
function filtrarCodigos(f){filtroCod=f;listarCodigos();}
function pesquisarUsuario(){let q=document.getElementById('pesquisa-usuario').value.toLowerCase();if(!q){listarCodigos();return;}let f=codigos.filter(u=>u.nome.toLowerCase().includes(q));document.getElementById('lista-codigos').innerHTML=f.map(u=>`<div class="card"><b>${u.nome}</b> - ${u.codigo}<br>${u.plano}</div>`).join('');}
function exportarCodigos(){navigator.clipboard.writeText(JSON.stringify(codigos));alert('Exportado');}
function copiarTextoVenda(){navigator.clipboard.writeText(document.getElementById('texto-venda').textContent);alert('Copiado');}
function comecar(){
let cod=document.getElementById('codigo-acesso').value.trim().toUpperCase();
if(cod!=='DEMO'){let u=codigos.find(x=>x.codigo===cod);if(!u){document.getElementById('codigo-msg').textContent='Código não existe';return;}if(new Date(u.exp)<new Date()){document.getElementById('codigo-msg').textContent='Código expirado';return;}}
let ciclo=document.getElementById('sel-ciclo').value,area=document.getElementById('sel-area').value,disc=document.getElementById('sel-disc').value;
perguntasAtuais=getBanco().filter(p=>(ciclo==='Todos'||p.ciclo===ciclo)&&(area==='Todas'||!area||p.area===area)&&(disc==='Todas'||!disc||p.disc===disc)&&p.nivel===nivelAtual);
if(!perguntasAtuais.length)return alert('Sem perguntas aqui ainda.');
perguntasAtuais=perguntasAtuais.sort(()=>Math.random()-0.5).slice(0,10);idx=0;pontos=0;
document.getElementById('tela-inicio').classList.add('hidden');document.getElementById('tela-quiz').classList.remove('hidden');mostrarPergunta();
}
function testarDemo(){document.getElementById('codigo-acesso').value='DEMO';comecar();}
function mostrarPergunta(){
let p=perguntasAtuais[idx];if(!p)return fim();
document.getElementById('prog').textContent='Pergunta '+(idx+1)+' / '+perguntasAtuais.length+' | Pontos: '+pontos;
document.getElementById('cab-q').textContent=p.ciclo+' > '+p.area+' > '+p.disc+' | N'+p.nivel;
document.getElementById('pergunta-texto').textContent=p.q;
document.getElementById('exp-box').classList.add('hidden');document.getElementById('btn-proxima').classList.add('hidden');
let box=document.getElementById('opcoes-box');box.innerHTML='';
p.o.forEach((op,i)=>{let b=document.createElement('button');b.className='btn cinza';b.textContent='ABCD'[i]+') '+op;b.onclick=()=>responder(i,b);box.appendChild(b);});
tempoRest=30;clearInterval(timer);timer=setInterval(()=>{tempoRest--;document.getElementById('tempo').textContent='⏰ '+tempoRest+'s';document.getElementById('barra').style.width=(tempoRest/30*100)+'%';if(tempoRest<=0){clearInterval(timer);responder(-1,null);}},1000);
}
function responder(i,btn){
clearInterval(timer);let p=perguntasAtuais[idx];
document.querySelectorAll('#opcoes-box button').forEach((b,j)=>{b.disabled=true;if(j===p.c)b.style.background='#22c55e';else if(j===i)b.style.background='#ef4444';});
if(i===p.c)pontos+=10;
let ex=document.getElementById('exp-box');ex.classList.remove('hidden');ex.innerHTML=(i===p.c?'✅ Certa! +10':'❌ Errada. Certa: '+'ABCD'[p.c]+' - '+p.o[p.c])+'<br><br>💡 '+(p.e||'');
document.getElementById('btn-proxima').classList.remove('hidden');
}
function proxima(){idx++;if(idx>=perguntasAtuais.length)fim();else mostrarPergunta();}
function fim(){
document.getElementById('tela-quiz').classList.add('hidden');document.getElementById('tela-fim').classList.remove('hidden');
let nome=document.getElementById('nome').value||'Aluno';
document.getElementById('resultado-final').innerHTML='<h2>🎉 Fim!</h2><p>'+nome+' - '+pontos+' pontos</p>';
ranking.push({nome,pontos,data:new Date().toLocaleDateString('pt-PT')});ranking.sort((a,b)=>b.pontos-a.pontos);ranking=ranking.slice(0,20);localStorage.setItem('rankingBio',JSON.stringify(ranking));
}
function jogarOutraVez(){document.getElementById('tela-fim').classList.add('hidden');document.getElementById('tela-inicio').classList.remove('hidden');}
function verRanking(){document.getElementById('tela-inicio').classList.add('hidden');document.getElementById('tela-fim').classList.add('hidden');document.getElementById('tela-ranking').classList.remove('hidden');document.getElementById('ranking-box').innerHTML=ranking.map((r,i)=>`<div class="card">${i+1}º ${r.nome} - ${r.pontos} pts</div>`).join('')||'Sem ranking';}
function voltarInicio(){document.getElementById('tela-ranking').classList.add('hidden');document.getElementById('tela-inicio').classList.remove('hidden');}
function comprarWhatsApp(){window.open('https://wa.me/244931323434?text='+encodeURIComponent('Olá! Quero comprar BIO QUIZ PRO - Plano: '+planoSel),'_blank');}
window.onload=()=>{
encherSelects();encherAdm();
let la=document.getElementById('adm-entrar'),lc=document.getElementById('adm-criar');
if(la&&lc&&localStorage.getItem('senhaAdm')){lc.classList.add('hidden');la.classList.remove('hidden');}
};
