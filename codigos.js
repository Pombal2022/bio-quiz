// app.js - v24 - ATIVA TUDO - ADM + INDEX
let nivelAtual=1, perguntasAtuais=[], idx=0, pontos=0, timer=null, tempoRest=30, planoSel='', codigoUsado=null, filtroCod='todos';
let temaAtual={ciclo:'Ensino Primário - MED',area:'',disc:''};

// ---------- SELECTS - INDEX ----------
function encherSelects(){
 let sc=document.getElementById('sel-ciclo'); if(!sc) return;
 let ciclo=sc.value||'Ensino Primário - MED';
 let areas=Object.keys(MAPA[ciclo]||MAPA['Ensino Primário - MED']);
 let sa=document.getElementById('sel-area'); sa.innerHTML='';
 areas.forEach(a=>{let o=document.createElement('option');o.textContent=a;sa.appendChild(o)});
 mudarArea();
}
function mudarCiclo(){ encherSelects(); atualizarInfo(); }
function mudarArea(){
 let ciclo=document.getElementById('sel-ciclo').value;
 if(ciclo==='Todos'){ // junta tudo
   let sa=document.getElementById('sel-area'); sa.innerHTML='<option value="Todas">Todas Áreas</option>';
   let sd=document.getElementById('sel-disc'); sd.innerHTML='<option value="Todas">Todas Disciplinas</option>'; atualizarInfo(); return;
 }
 let area=document.getElementById('sel-area').value;
 let discs=MAPA[ciclo][area]||[];
 let sd=document.getElementById('sel-disc'); sd.innerHTML='';
 discs.forEach(d=>{let o=document.createElement('option');o.textContent=d;sd.appendChild(o)});
 atualizarInfo();
}
function escolherNivel(n){ nivelAtual=n; [1,2,3,4].forEach(i=>{let b=document.getElementById('nv'+i); if(b) b.style.background=i===n?'#22c55e':'#334155')}); let e=document.getElementById('nivel-sel'); if(e) e.textContent='✅ Nível: '+n+' - '+['','Básico','Interm.','Avanç.','Exame'][n]; atualizarInfo(); }
function atualizarInfo(){
 let ciclo=document.getElementById('sel-ciclo')?.value||'Todos';
 let area=document.getElementById('sel-area')?.value||'';
 let disc=document.getElementById('sel-disc')?.value||'';
 let total=getBanco().filter(p=>(ciclo==='Todos'||p.ciclo===ciclo)&&(area==='Todas'||!area||p.area===area)&&(disc==='Todas'||!disc||p.disc===disc)&&p.nivel===nivelAtual).length;
 let el=document.getElementById('info-sel'); if(el) el.textContent='📚 '+ciclo+' > '+(area||'Todas')+' > '+(disc||'Todas')+' | N'+nivelAtual+' | '+total+' perguntas';
}
function escolherPlano(txt,el){ planoSel=txt; document.querySelectorAll('.preco-card').forEach(c=>c.classList.remove('ativo')); if(el) el.classList.add('ativo'); let p=document.getElementById('plano-sel'); if(p) p.textContent='✅ Plano: '+txt; }

// ---------- ADM - ATIVA TUDO - A CORREÇÃO ----------
function encherAdm(){
 let c=document.getElementById('adm-ciclo'); if(!c) return;
 let ciclo=c.value||'Ensino Primário - MED';
 // ÁREA
 let a=document.getElementById('adm-area'); a.innerHTML='';
 Object.keys(MAPA[ciclo]||{}).forEach(x=>{let o=document.createElement('option');o.textContent=x;a.appendChild(o)});
 encherDiscAdm();
 // FILTROS TAMBÉM
 let fa=document.getElementById('filtro-area'); if(fa){ fa.innerHTML='<option value="Todas">Todas Áreas</option>'; Object.keys(MAPA[ciclo]||{}).forEach(x=>{let o=document.createElement('option');o.textContent=x;fa.appendChild(o)}); }
}
function encherDiscAdm(){
 let ciclo=document.getElementById('adm-ciclo').value;
 let area=document.getElementById('adm-area').value;
 let d=document.getElementById('adm-disc'); d.innerHTML='';
 (MAPA[ciclo]?.[area]||[]).forEach(x=>{let o=document.createElement('option');o.textContent=x;d.appendChild(o)});
}
function mudarCicloAdm(){ encherAdm(); }
function mudarFiltroArea(){
 let ciclo=document.getElementById('filtro-ciclo').value;
 let fa=document.getElementById('filtro-area'); fa.innerHTML='<option value="Todas">Todas Áreas</option>';
 if(ciclo!=='Todas'){ Object.keys(MAPA[ciclo]||{}).forEach(x=>{let o=document.createElement('option');o.textContent=x;fa.appendChild(o)}); }
 let fd=document.getElementById('filtro-disc'); fd.innerHTML='<option value="Todas">Todas Disciplinas</option>';
 listarPerguntas();
}
// LISTA - quando mudas filtro de área, enche disciplinas do filtro
document.addEventListener('change',e=>{
 if(e.target.id==='adm-area') encherDiscAdm();
 if(e.target.id==='filtro-area'){
   let ciclo=document.getElementById('filtro-ciclo').value;
   let area=e.target.value;
   let fd=document.getElementById('filtro-disc'); fd.innerHTML='<option value="Todas">Todas Disciplinas</option>';
   if(ciclo!=='Todas'&&area!=='Todas'){ (MAPA[ciclo]?.[area]||[]).forEach(x=>{let o=document.createElement('option');o.textContent=x;fd.appendChild(o)}); }
 }
});

// ---------- ADM LOGIN / ABAS ----------
function abrirAdm(){ window.location.href='adm.html'; }
function criarSenhaAdm(){ let s=document.getElementById('nova-senha').value.trim(), m=document.getElementById('nova-mestra').value.trim(); if(!s||!m) return alert('Preenche senha + chave mestre'); localStorage.setItem('senhaAdm',s); localStorage.setItem('chaveMestra',m); alert('Criado! Entra agora.'); location.reload(); }
function entrarAdm(){ let s=document.getElementById('senha-adm').value; if(s===localStorage.getItem('senhaAdm')){ document.getElementById('tela-adm-login').classList.add('hidden'); document.getElementById('tela-adm').classList.remove('hidden'); encherAdm(); listarPerguntas(); listarCodigos(); } else document.getElementById('erro-adm').classList.remove('hidden'); }
function entrarMestra(){ let m=document.getElementById('mestra-adm').value; if(m===localStorage.getItem('chaveMestra')){ document.getElementById('tela-adm-login').classList.add('hidden'); document.getElementById('tela-adm').classList.remove('hidden'); encherAdm(); listarPerguntas(); listarCodigos(); } else alert('Chave mestre errada'); }
function recuperarAdmComMestra(){ let m=prompt('Escreve a Chave Mestre:'); if(m===localStorage.getItem('chaveMestra')){ let nova=prompt('Nova senha ADM:'); if(nova){ localStorage.setItem('senhaAdm',nova); alert('Senha nova guardada! Entra com ela.'); } } else alert('Chave errada'); }
function sairAdm(){ document.getElementById('tela-adm').classList.add('hidden'); document.getElementById('tela-adm-login').classList.remove('hidden'); }
function mudarAbaAdm(aba){ ['perg','cod','vendas'].forEach(a=>document.getElementById('aba-'+a).classList.add('hidden')); document.getElementById('aba-'+aba).classList.remove('hidden'); if(aba==='perg') encherAdm(); if(aba==='cod') listarCodigos(); }

// ---------- PERGUNTAS ----------
function adicionarPergunta(){
 let p={ciclo:document.getElementById('adm-ciclo').value, area:document.getElementById('adm-area').value, disc:document.getElementById('adm-disc').value, nivel:Number(document.getElementById('adm-nivel').value), q:document.getElementById('adm-pergunta').value.trim(), o:[document.getElementById('adm-o1').value.trim(),document.getElementById('adm-o2').value.trim(),document.getElementById('adm-o3').value.trim(),document.getElementById('adm-o4').value.trim()], c:Number(document.getElementById('adm-certa').value), e:document.getElementById('adm-exp').value.trim()};
 if(!p.q||!p.o[0]||!p.o[1]) return alert('Preenche pergunta + A + B');
 minhasPerguntas.push(p); localStorage.setItem('minhasPerguntas',JSON.stringify(minhasPerguntas));
 alert('✅ Adicionada em '+p.ciclo+' > '+p.area+' > '+p.disc);
 document.getElementById('adm-pergunta').value=''; listarPerguntas();
}
function importarTudoSozinho(){
 let txt=document.getElementById('adm-bloco').value; if(!txt.trim()) return alert('Cola o bloco P: / A: / B: / C: / D: / E:');
 let ciclo=document.getElementById('adm-ciclo').value, area=document.getElementById('adm-area').value, disc=document.getElementById('adm-disc').value, nivel=Number(document.getElementById('adm-nivel').value);
 let blocos=txt.split(/\n\s*\n/); let n=0;
 blocos.forEach(b=>{
   let get=(k)=>{let m=b.match(new RegExp(k+':\\s*([\\s\\S]*?)(?=\\n[A-E]:|$)','i')); return m?m[1].trim():''};
   let q=get('P'); if(!q) return;
   minhasPerguntas.push({ciclo,area,disc,nivel,q,o:[get('A'),get('B'),get('C'),get('D')],c:0,e:get('E')}); n++;
 });
 // formato antigo Pergunta | A | B | C | D | Letra | Exp
 if(n===0){ txt.split('\n').forEach(l=>{let p=l.split('|'); if(p.length>=6){ let letras={A:0,B:1,C:2,D:3}; minhasPerguntas.push({ciclo,area,disc,nivel,q:p[0].trim(),o:[p[1].trim(),p[2].trim(),p[3].trim(),p[4].trim()],c:letras[p[5].trim().toUpperCase()]||0,e:p[6]||''}); n++; }}); }
 localStorage.setItem('minhasPerguntas',JSON.stringify(minhasPerguntas)); alert('✅ Importadas '+n+' para '+ciclo+' > '+area+' > '+disc); listarPerguntas();
}
function listarPerguntas(){
 let fc=document.getElementById('filtro-ciclo')?.value||'Todas', fa=document.getElementById('filtro-area')?.value||'Todas', fd=document.getElementById('filtro-disc')?.value||'Todas', fn=document.getElementById('filtro-nivel')?.value||'Todas';
 let lista=minhasPerguntas.map((p,i)=>({...p,_i:i})).filter(p=>(fc==='Todas'||p.ciclo===fc)&&(fa==='Todas'||p.area===fa)&&(fd==='Todas'||p.disc===fd)&&(fn==='Todas'||String(p.nivel)===fn));
 let box=document.getElementById('lista-q'); if(!box) return;
 box.innerHTML=lista.length?lista.map(p=>`<div class="card"><b>[N${p.nivel}] ${p.ciclo} > ${p.area} > ${p.disc}</b><br>${p.q}<br><small>A) ${p.o[0]} | B) ${p.o[1]} | C) ${p.o[2]} | D) ${p.o[3]} | Certa: ${'ABCD'[p.c]}</small><br><button class="btn vermelho" onclick="apagarPergunta(${p._i})">Apagar</button></div>`).join(''):'<p>Nenhuma pergunta neste filtro. Muda o ciclo / área.</p>';
 let t=document.getElementById('total-q'); if(t) t.textContent=minhasPerguntas.length;
}
function apagarPergunta(i){ if(confirm('Apagar?')){ minhasPerguntas.splice(i,1); localStorage.setItem('minhasPerguntas',JSON.stringify(minhasPerguntas)); listarPerguntas(); } }
function apagarTodas(){ if(confirm('Apagar TODAS?')){ minhasPerguntas=[]; localStorage.setItem('minhasPerguntas','[]'); listarPerguntas(); } }
function apagarSoMinhas(){ apagarTodas(); }
function copiarMinhasPerguntas(){ navigator.clipboard.writeText(JSON.stringify(minhasPerguntas)); alert('Copiado! Cola no perguntas.js se quiseres fixar.'); }

// ---------- CÓDIGOS ----------
function gerarCodigo(){
 let nome=document.getElementById('cod-nome').value.trim(), whats=document.getElementById('cod-whats').value.trim(), pid=document.getElementById('cod-plano').value;
 let plano=PLANOS.find(p=>p.id===pid); if(!nome||!plano) return alert('Preenche nome + plano');
 let codigo='BQ-'+Math.random().toString(36).slice(2,6).toUpperCase();
 let exp=new Date(); exp.setDate(exp.getDate()+plano.dias);
 let u={nome,whats,codigo,plano:plano.nome,planoId:pid,ciclo:plano.ciclo,area:plano.area,preco:plano.preco,dias:plano.dias,exp:exp.toISOString(),criado:new Date().toISOString(),ativo:true};
 codigos.push(u); localStorage.setItem('codigosBio',JSON.stringify(codigos));
 document.getElementById('codigo-gerado').classList.remove('hidden');
 document.getElementById('codigo-texto').textContent='CÓDIGO: '+codigo;
 document.getElementById('codigo-detalhe').textContent=nome+' | '+plano.nome+' | '+plano.ciclo+' > '+plano.area+' | Válido até '+exp.toLocaleDateString('pt-PT');
 listarCodigos();
}
function copiarCodigo(){ navigator.clipboard.writeText(document.getElementById('codigo-texto').textContent); alert('Copiado'); }
function enviarCodigoWhats(){ let t=document.getElementById('codigo-texto').textContent+' - '+document.getElementById('codigo-detalhe').textContent; window.open('https://wa.me/244'+document.getElementById('cod-whats').value.replace(/\D/g,'')+'?text='+encodeURIComponent('🧬 BIO QUIZ PRO\n'+t),'_blank'); }
function listarCodigos(){
 let box=document.getElementById('lista-codigos'); if(!box) return;
 let lista=codigos.filter(u=>filtroCod==='todos'||(filtroCod==='ativo'&&new Date(u.exp)>new Date())||(filtroCod==='expirado'&&new Date(u.exp)<=new Date()));
 box.innerHTML=lista.map((u,i)=>`<div class="card"><b>${u.nome}</b> - ${u.codigo}<br>${u.plano} | ${u.ciclo} > ${u.area}<br>Expira: ${new Date(u.exp).toLocaleDateString('pt-PT')} - ${new Date(u.exp)>new Date()?'✅ Ativo':'❌ Expirado'}<br><button class="btn vermelho" onclick="apagarCodigo(${codigos.indexOf(u)})">Apagar</button></div>`).join('')||'<p>Sem usuários</p>';
 let total=codigos.reduce((s,u)=>s+(u.preco||0),0), ativos=codigos.filter(u=>new Date(u.exp)>new Date()).length;
 ['vendas-total','vendas-total2'].forEach(id=>{let e=document.getElementById(id); if(e) e.textContent=total+' Kz'});
 ['vendas-qtd','vendas-qtd2'].forEach(id=>{let e=document.getElementById(id); if(e) e.textContent=codigos.length});
 let va=document.getElementById('vendas-ativos'); if(va) va.textContent=ativos;
}
function apagarCodigo(i){ codigos.splice(i,1); localStorage.setItem('codigosBio',JSON.stringify(codigos)); listarCodigos(); }
function apagarCodigos(){ if(confirm('Apagar todos?')){ codigos=[]; localStorage.setItem('codigosBio','[]'); listarCodigos(); } }
function filtrarCodigos(f){ filtroCod=f; listarCodigos(); }
function pesquisarUsuario(){ let q=document.getElementById('pesquisa-usuario').value.toLowerCase(); let box=document.getElementById('lista-codigos'); if(!q){ listarCodigos(); return; } let f=codigos.filter(u=>u.nome.toLowerCase().includes(q)||u.codigo.toLowerCase().includes(q)); box.innerHTML=f.map(u=>`<div class="card"><b>${u.nome}</b> - ${u.codigo}<br>${u.plano}</div>`).join(''); }
function exportarCodigos(){ navigator.clipboard.writeText(JSON.stringify(codigos)); alert('Exportado'); }
function copiarTextoVenda(){ navigator.clipboard.writeText(document.getElementById('texto-venda').textContent); alert('Copiado'); }

// ---------- QUIZ ----------
function validarAcesso(){
 let nome=document.getElementById('nome').value.trim(), cod=document.getElementById('codigo-acesso').value.trim().toUpperCase();
 if(cod==='DEMO') return {ok:true,demo:true};
 if(!cod) return {ok:false,msg:'Escreve o código ou DEMO'};
 let u=codigos.find(x=>x.codigo===cod); if(!u) return {ok:false,msg:'Código não existe'};
 if(new Date(u.exp)<new Date()) return {ok:false,msg:'Código expirado'};
 // trava por plano: só deixa jogar no ciclo/área do plano
 let ciclo=document.getElementById('sel-ciclo').value, area=document.getElementById('sel-area').value;
 if(ciclo!=='Todos'&&u.ciclo&&u.ciclo!==ciclo) return {ok:false,msg:'Teu plano é '+u.ciclo+' > '+u.area+'. Escolhe esse ciclo.'};
 return {ok:true,user:u};
}
function comecar(){
 let v=validarAcesso(); if(!v.ok){ document.getElementById('codigo-msg').textContent=v.msg; return; }
 let ciclo=document.getElementById('sel-ciclo').value, area=document.getElementById('sel-area').value, disc=document.getElementById('sel-disc').value;
 perguntasAtuais=getBanco().filter(p=>(ciclo==='Todos'||p.ciclo===ciclo)&&(area==='Todas'||!area||p.area===area)&&(disc==='Todas'||!disc||p.disc===disc)&&p.nivel===nivelAtual);
 if(!perguntasAtuais.length) return alert('Sem perguntas aqui ainda. Escolhe outra disciplina ou pede ao ADM.');
 perguntasAtuais=perguntasAtuais.sort(()=>Math.random()-0.5).slice(0,10); idx=0; pontos=0;
 document.getElementById('tela-inicio').classList.add('hidden'); document.getElementById('tela-quiz').classList.remove('hidden'); mostrarPergunta();
}
function testarDemo(){ document.getElementById('codigo-acesso').value='DEMO'; comecar(); }
function mostrarPergunta(){
 let p=perguntasAtuais[idx]; if(!p) return fim();
 document.getElementById('prog').textContent='Pergunta '+(idx+1)+' / '+perguntasAtuais.length+' | Pontos: '+pontos;
 document.getElementById('cab-q').textContent=p.ciclo+' > '+p.area+' > '+p.disc+' | N'+p.nivel;
 document.getElementById('pergunta-texto').textContent=p.q;
 document.getElementById('exp-box').classList.add('hidden'); document.getElementById('btn-proxima').classList.add('hidden');
 let box=document.getElementById('opcoes-box'); box.innerHTML='';
 p.o.forEach((op,i)=>{ let b=document.createElement('button'); b.className='btn cinza'; b.textContent='ABCD'[i]+') '+op; b.onclick=()=>responder(i,b); box.appendChild(b); });
 tempoRest=30; clearInterval(timer); timer=setInterval(()=>{ tempoRest--; document.getElementById('tempo').textContent='⏰ '+tempoRest+'s'; document.getElementById('barra').style.width=(tempoRest/30*100)+'%'; if(tempoRest<=0){ clearInterval(timer); responder(-1,null); } },1000);
}
function responder(i,btn){
 clearInterval(timer);
 let p=perguntasAtuais[idx];
 document.querySelectorAll('#opcoes-box button').forEach((b,j)=>{ b.disabled=true; if(j===p.c) b.style.background='#22c55e'; else if(j===i) b.style.background='#ef4444'; });
 if(i===p.c) pontos+=10;
 let ex=document.getElementById('exp-box'); ex.classList.remove('hidden'); ex.innerHTML=(i===p.c?'✅ Certa! +10':'❌ Errada. Certa: '+'ABCD'[p.c]+' - '+p.o[p.c])+'<br><br>💡 '+(p.e||'Sem explicação');
 document.getElementById('btn-proxima').classList.remove('hidden');
}
function proxima(){ idx++; if(idx>=perguntasAtuais.length) fim(); else mostrarPergunta(); }
function fim(){
 document.getElementById('tela-quiz').classList.add('hidden'); document.getElementById('tela-fim').classList.remove('hidden');
 let nome=document.getElementById('nome').value||'Aluno';
 document.getElementById('resultado-final').innerHTML='<h2>🎉 Fim!</h2><p>'+nome+' - '+pontos+' pontos / '+(perguntasAtuais.length*10)+'</p><p>'+(pontos>=70?'🏆 Excelente!':'💪 Continua, vais conseguir!')+'</p>';
 ranking.push({nome,pontos,data:new Date().toLocaleDateString('pt-PT')}); ranking.sort((a,b)=>b.pontos-a.pontos); ranking=ranking.slice(0,20); localStorage.setItem('rankingBio',JSON.stringify(ranking));
}
function jogarOutraVez(){ document.getElementById('tela-fim').classList.add('hidden'); document.getElementById('tela-inicio').classList.remove('hidden'); }
function verRanking(){ document.getElementById('tela-inicio').classList.add('hidden'); document.getElementById('tela-fim').classList.add('hidden'); document.getElementById('tela-ranking').classList.remove('hidden'); document.getElementById('ranking-box').innerHTML=ranking.map((r,i)=>`<div class="card">${i+1}º ${r.nome} - ${r.pontos} pts - ${r.data}</div>`).join('')||'Sem ranking ainda'; }
function voltarInicio(){ document.getElementById('tela-ranking').classList.add('hidden'); document.getElementById('tela-inicio').classList.remove('hidden'); }
function comprarWhatsApp(tipo){ let msg='Olá! Quero comprar BIO QUIZ PRO - Plano: '+planoSel; window.open('https://wa.me/244931323434?text='+encodeURIComponent(msg),'_blank'); }

// ---------- INICIO AUTOMÁTICO ----------
window.onload=()=>{
 encherSelects(); encherAdm();
 let la=document.getElementById('adm-entrar'); let lc=document.getElementById('adm-criar');
 if(la&&lc){ if(localStorage.getItem('senhaAdm')){ lc.classList.add('hidden'); la.classList.remove('hidden'); } }
};
