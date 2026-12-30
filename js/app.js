{
const $=i=>document.getElementById(i), calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const MORADA='Estrada de Paço de Arcos 167, São Marcos, Cacém, Portugal', IGREJA=[38.7668,-9.3045];

/* ---------- CONTEÚDO A EDITAR ---------- */
// Eventos: "quando" (AAAA-MM-DDTHH:MM, hora de Lisboa) serve para marcar os que já passaram.
const EVENTOS=[
 {t:'Culto da Virada',quando:'2026-12-31T22:00',q:'Quinta-feira, 31 de dezembro, a partir das 22h',p:'Uma noite de gratidão pelo que Deus fez e de expectativa pelo que ainda vai fazer. Traga a família e entre em 2027 connosco.',cta:'Ver como chegar',href:'#morada',arte:1},
 {t:'Ceia do Senhor',q:'Próxima data a anunciar no Instagram',p:'Partilhamos o pão e o cálice em memória de Jesus, como uma só família à volta da mesma mesa.',img:'ceia.jpg',alt:'Mãos a segurar o pão e o cálice, com o título Ceia do Senhor',cta:'Seguir no Instagram',href:'https://www.instagram.com/atitudelisboa/'},
 {t:'Batismo',quando:'2026-12-20T10:00',q:'20 de dezembro, 10h',p:'O batismo nas águas é a forma pública de dizer: agora caminho com Jesus. Se quer dar este passo, fale connosco.',img:'batismo.jpg',alt:'Cartaz do Batismo nas águas, 20 de dezembro às 10h',cta:'Quero ser batizado',form:'batismo'}];
// Grupos de Vida: EXEMPLOS. Substituir pelos grupos reais (usar a zona, não a morada da casa).
const C={Azul:'#1746d1',Laranja:'#ff7500',Vermelha:'#c8140a',Branca:'#fff6e4'};
const GVS=[['Cacém',38.768,-9.298,'Azul','segunda-feira'],['Rio de Mouro',38.777,-9.328,'Laranja','terça-feira'],['Queluz',38.757,-9.255,'Vermelha','quinta-feira'],['Amadora',38.757,-9.232,'Branca','sexta-feira'],['Benfica',38.748,-9.199,'Azul','quinta-feira'],['Arroios',38.731,-9.136,'Laranja','terça-feira'],['Oeiras',38.695,-9.312,'Vermelha','segunda-feira'],['Cascais',38.704,-9.418,'Branca','quinta-feira'],['Odivelas',38.793,-9.182,'Laranja','sexta-feira'],['Almada',38.676,-9.160,'Azul','terça-feira']].map(([n,la,lo,r,d])=>({n,la,lo,r,d}));
const OPS=[
 ['Um novo sentido para a vida','Não precisa de ter as respostas todas para entrar. Venha num domingo, às 10h, e ouça com calma.','Ver como chegar','#morada','louvor.jpg','Mulher a cantar com o braço erguido durante o culto'],
 ['Uma igreja em Lisboa','Estamos em São Marcos, no Cacém, com culto ao domingo às 10h e à quarta às 20h30. À porta há sempre alguém para o receber.','Ver a morada','#morada','cumprimento.jpg','Voluntária da receção a cumprimentar uma visitante'],
 ['Um grupo de oração','Nos Grupos de Vida oramos uns pelos outros, em casa, com pessoas que ficam a saber o seu nome.','Encontrar um GV','cp','abraco.jpg','Duas pessoas a abraçar-se à chegada'],
 ['Respostas sobre fé e espiritualidade','Traga as perguntas difíceis. O Culto da Resposta é à quarta-feira, às 20h30, e pode vir só para ouvir.','Ver como chegar','#morada','rececao.jpg','Equipa de acolhimento com cartazes de boas-vindas'],
 ['Ajuda para um momento difícil','Ninguém deve atravessar isto sem companhia. Deixe o seu contacto para conversar em particular com alguém da igreja.','Quero falar com alguém','falar','abraco.jpg','Duas pessoas a abraçar-se à chegada']];
const FORMS={
 gv:['Quero fazer parte de um GV','Diga-nos como falar consigo. O resto fazemos juntos.','Eu quero fazer parte de um GV','O próximo passo é uma conversa para encontrar o grupo mais próximo de si.'],
 batismo:['Quero ser batizado','Deixe o seu contacto para conversarmos sobre este passo.','Pedir contacto','O próximo passo é uma conversa sobre o batismo.'],
 falar:['Quero falar com alguém','Deixe o seu contacto. A conversa é particular.','Pedir contacto','O próximo passo é uma conversa consigo, ao seu ritmo.']};
const PAISES='Portugal 351,Brasil 55,Albânia 355,Alemanha 49,Andorra 376,Arménia 374,Áustria 43,Azerbaijão 994,Bélgica 32,Bielorrússia 375,Bósnia e Herzegovina 387,Bulgária 359,Chéquia 420,Chipre 357,Croácia 385,Dinamarca 45,Eslováquia 421,Eslovénia 386,Espanha 34,Estónia 372,Finlândia 358,França 33,Geórgia 995,Grécia 30,Hungria 36,Irlanda 353,Islândia 354,Itália 39,Kosovo 383,Letónia 371,Listenstaine 423,Lituânia 370,Luxemburgo 352,Macedónia do Norte 389,Malta 356,Moldávia 373,Mónaco 377,Montenegro 382,Noruega 47,Países Baixos 31,Polónia 48,Reino Unido 44,Roménia 40,Rússia 7,San Marino 378,Sérvia 381,Suécia 46,Suíça 41,Turquia 90,Ucrânia 380,Vaticano 39'.split(',').map(s=>s.match(/(.+) (\d+)$/).slice(1));

/* ---------- topo e menu ---------- */
const rol=()=>{$('topo').classList.toggle('solido',scrollY>40);$('barra').classList.toggle('on',scrollY>innerHeight*.8)};
addEventListener('scroll',rol,{passive:true});rol();
const menu=a=>{$('topo').classList.toggle('aberto',a);$('hamb').setAttribute('aria-expanded',a);$('hamb').setAttribute('aria-label',a?'Fechar menu':'Menu');document.body.style.overflow=a?'hidden':'';$('conteudo').inert=a};
$('hamb').addEventListener('click',()=>menu(!$('topo').classList.contains('aberto')));
$('menu').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('topo').classList.contains('aberto')){menu(false);$('hamb').focus()}});
matchMedia('(min-width:1200px)').addEventListener('change',()=>menu(false));

/* ---------- próximo encontro (hora de Lisboa) ---------- */
const lis=()=>{const o={};new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Lisbon',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).forEach(x=>o[x.type]=x.value);return Date.UTC(o.year,o.month-1,o.day,o.hour,o.minute)};
const DIA=864e5, ag=lis(), local=s=>Date.parse(s+':00Z');
const prox=()=>{const hoje=ag-ag%DIA,l=[];for(let i=0;i<8;i++){const d=hoje+i*DIA,w=new Date(d).getUTCDay();if(w===0)l.push([d+10*36e5,'10h']);if(w===3)l.push([d+20.5*36e5,'20h30'])}
 EVENTOS.forEach(e=>{if(e.quando)l.push([local(e.quando),e.quando.slice(11,13)*1+'h',e.t])});
 const [t,h,n]=l.filter(x=>x[0]>ag).sort((a,b)=>a[0]-b[0])[0],q=Math.round((t-t%DIA-hoje)/DIA);
 const dia=q===0?'Hoje':q===1?'Amanhã':new Date(t).toLocaleDateString('pt-PT',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
 return dia[0].toUpperCase()+dia.slice(1)+', '+h+(n?': '+n:'')};
$('prox').textContent=prox();

/* ---------- o que procura ---------- */
$('ops').innerHTML=OPS.map(([t,p,b],i)=>`<button class="op" id="op${i}" aria-expanded="${!i}" aria-controls="r${i}">${t}</button><div class="res${i?'':' ab'}" id="r${i}"><div><p>${p}</p><button class="bt esc" data-ir="${i}">${b}</button></div></div>`).join('');
const fts=[...new Set(OPS.map(o=>o[4]))];
$('fotos').innerHTML=fts.map((f,i)=>`<img src="img/${f}" class="${i?'':'on'}" alt="${OPS.find(o=>o[4]===f)[5]}">`).join('');
OPS.forEach((o,i)=>$('op'+i).addEventListener('click',()=>{OPS.forEach((_,j)=>{$('op'+j).setAttribute('aria-expanded',i===j);$('r'+j).classList.toggle('ab',i===j)});[...$('fotos').children].forEach((im,j)=>im.classList.toggle('on',fts[j]===o[4]))}));

/* ---------- eventos ---------- */
const arte=`<div class="v27"><svg viewBox="0 0 450 515" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><text x="225" y="342" text-anchor="middle" font-family="Inter Tight,Inter,sans-serif" font-weight="700" font-size="372" letter-spacing="-20" fill="#d00000">27</text></svg><svg class="m" viewBox="1640 330 380 465" aria-hidden="true"><use href="#amp" fill="#fff6e4"/></svg><b>Culto<br>da Virada</b></div>`;
$('trilho').innerHTML=EVENTOS.map(e=>{const foi=e.quando&&local(e.quando)+4*36e5<ag;
 return `<article class="slide"><div class="img">${e.arte?arte:`<img src="img/${e.img}" alt="${e.alt}" loading="lazy">`}</div><div class="d"><h3>${e.t}</h3><p class="q">${foi?'Último: ':''}${e.q}</p><p>${e.p}</p>${e.form?`<button class="bt esc" data-form="${e.form}">${e.cta}</button>`:`<a class="bt esc" href="${e.href}"${e.href[0]==='#'?'':' target="_blank" rel="noopener"'}>${e.cta}</a>`}</div></article>`}).join('');
const tr=$('trilho'),passo=()=>tr.children[1].offsetLeft-tr.children[0].offsetLeft,anda=d=>tr.scrollBy({left:d*passo(),behavior:calmo?'auto':'smooth'});
const setas=()=>{$('ant').disabled=tr.scrollLeft<8;$('seg').disabled=tr.scrollLeft>tr.scrollWidth-tr.clientWidth-8};
$('ant').addEventListener('click',()=>anda(-1));$('seg').addEventListener('click',()=>anda(1));tr.addEventListener('scroll',setas,{passive:true});setas();
tr.addEventListener('keydown',e=>{if(e.target===tr&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();anda(e.key==='ArrowRight'?1:-1)}});

/* ---------- redes ---------- */
$('pais').innerHTML=[['Azul','#fff','116%'],['Laranja','#260202','108%'],['Vermelha','#fff','112%','dir'],['Branca','#260202','116%','dir']].map(([n,f,l,k],i)=>`<button class="rede ${k||''}" data-form="gv" data-rede="Rede ${n}" style="--c:${C[n]};--f:${f};--l:${l};--at:${i*110}ms" aria-label="Rede ${n}: quero fazer parte"><span class="n">Rede<br>${n}</span><img src="img/rede-${n.toLowerCase()}.webp" srcset="img/rede-${n.toLowerCase()}-p.webp 480w, img/rede-${n.toLowerCase()}.webp 900w" sizes="(min-width:900px) 30vw, 58vw" alt="" loading="lazy"></button>`).join('');

/* ---------- mapas ---------- */
// Google Maps incorporado. Onde o site que aloja a página não deixar carregá-lo, fica o mapa desenhado.
let google=!self.claude;
const semGoogle=()=>{google=false;document.querySelectorAll('.mapa iframe').forEach(f=>f.remove())};
document.addEventListener('securitypolicyviolation',e=>{if(/frame|child|default/.test(e.effectiveDirective))semGoogle()});
const NORTE=[[39.2,-9.36],[38.96,-9.42],[38.78,-9.5],[38.735,-9.475],[38.709,-9.485],[38.693,-9.42],[38.7,-9.395],[38.679,-9.335],[38.675,-9.322],[38.692,-9.29],[38.698,-9.27],[38.696,-9.23],[38.692,-9.213],[38.7,-9.175],[38.705,-9.145],[38.713,-9.122],[38.73,-9.103],[38.765,-9.092],[38.795,-9.09],[38.86,-9.05],[38.95,-8.98],[39.2,-8.85]];
const SUL=[[39.1,-8.8],[38.95,-8.95],[38.85,-8.97],[38.755,-8.965],[38.705,-8.98],[38.69,-9.03],[38.66,-9.05],[38.664,-9.082],[38.645,-9.1],[38.675,-9.115],[38.688,-9.147],[38.679,-9.205],[38.672,-9.237],[38.645,-9.245],[38.56,-9.195],[38.4,-9.17],[38.4,-8.7],[39.1,-8.7]];
const ROT=[['Sintra',38.8,-9.385],['Lisboa',38.72,-9.155],['Cascais',38.7,-9.42],['Amadora',38.757,-9.235],['Cacém',38.768,-9.298],['Oeiras',38.692,-9.312],['Loures',38.83,-9.168],['Almada',38.67,-9.158],['Rio Tejo',38.683,-9.175],['Odivelas',38.793,-9.182]];
const desenho=(pts,rot)=>{const W=800,H=560,k=Math.cos(38.75*Math.PI/180);
 const la=pts.map(p=>p[0]),lo=pts.map(p=>p[1]),cy=(Math.min(...la)+Math.max(...la))/2,cx=(Math.min(...lo)+Math.max(...lo))/2;
 const esc=Math.min(pts.length>1?5200:3000,W*.5/((Math.max(...lo)-Math.min(...lo))*k||1e-9),H*.5/((Math.max(...la)-Math.min(...la))||1e-9));
 const X=o=>W/2+(o-cx)*k*esc,Y=a=>H/2-(a-cy)*esc,pl=l=>l.map(([a,o])=>X(o).toFixed(1)+','+Y(a).toFixed(1)).join(' ');
 return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${rot}"><g fill="#efe4cc"><polygon points="${pl(NORTE)}"/><polygon points="${pl(SUL)}"/></g><g font-family="Inter,sans-serif" font-size="17" fill="#6b5f4c" text-anchor="middle">${ROT.filter(r=>r[0]!=='Rio Tejo').map(r=>`<text x="${X(r[2]).toFixed()}" y="${(Y(r[1])+(/Cascais|Oeiras/.test(r[0])?-16:30)).toFixed()}">${r[0]}</text>`).join('')}</g>${pts.length>1&&pts[1].casa?`<path d="M${X(pts[0][1])} ${Y(pts[0][0])}L${X(pts[1][1])} ${Y(pts[1][0])}" stroke="#260202" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>`:''}${pts.map(p=>p.casa?`<circle cx="${X(p[1])}" cy="${Y(p[0])}" r="9" fill="#fff" stroke="#260202" stroke-width="5"/>`:`<g transform="translate(${X(p[1])} ${Y(p[0])})"><circle class="onda" r="22" fill="none" stroke="${p.cor}" stroke-width="3"/><g class="pino"><path d="M0 0C-7-16-27-28-27-50a27 27 0 0 1 54 0C27-28 7-16 0 0Z" fill="${p.cor}" stroke="#260202" stroke-width="3"/><circle cy="-50" r="9" fill="#260202"/></g></g>`).join('')}</svg>`};
const mapa=(el,q,z,pts,rot)=>{el.innerHTML=desenho(pts,rot);if(google){const f=document.createElement('iframe');f.title=rot;f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';f.src=`https://www.google.com/maps?q=${encodeURIComponent(q)}&z=${z}&hl=pt-PT&output=embed`;el.append(f)}};
mapa($('mapaig'),MORADA,16,[Object.assign([...IGREJA],{cor:'#ff7500'})],'Mapa com a localização da Atitude Lisboa em São Marcos, Cacém');

/* ---------- código postal ---------- */
const km=(a,b,c,d)=>{const r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 12742*Math.asin(Math.sqrt(x))};
const nkm=d=>d<1?'menos de 1 km':`cerca de ${Math.round(d)} km`;
const abreCP=()=>{$('cpbox').classList.add('ab');$('abrecp').setAttribute('aria-expanded','true');setTimeout(()=>{$('fcp').scrollIntoView({behavior:calmo?'auto':'smooth',block:'center'});$('codpostal').focus({preventScroll:true})},calmo?0:350)};
$('abrecp').addEventListener('click',abreCP);
$('codpostal').addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,7);e.target.value=d.length>4?d.slice(0,4)+'-'+d.slice(4):d});
let casa,lista;
const mostra=i=>{const g=lista[i];
 $('achtxt').innerHTML=`<p>${i?'Outro GV perto de si':'O GV mais perto de si'}</p><h3>GV ${g.n}</h3><p class="rd" style="--c:${C[g.r]}">Rede ${g.r}</p><p>Encontro à ${g.d}, a ${nkm(g.k)} de si.</p><button class="bt esc" data-form="gv" data-rede="Rede ${g.r}" data-gv="${g.n}">Quero conhecer este GV</button><div class="out">${lista.map((o,j)=>j===i?'':`<button data-ver="${j}"><span>GV ${o.n}</span><span>${nkm(o.k)}</span></button>`).join('')}</div><p class="nota" style="margin-top:14px">Grupo de exemplo. O mapa mostra a zona; a morada da casa é dada no contacto.</p><p style="margin-top:8px"><a href="https://www.google.com/maps/search/?api=1&query=${g.la},${g.lo}" target="_blank" rel="noopener">Ver a zona no Google Maps</a></p>`;
 mapa($('mapagv'),`${g.la},${g.lo}`,14,[Object.assign([g.la,g.lo],{cor:C[g.r]}),Object.assign([casa[0],casa[1]],{casa:1})],`Mapa com a zona do GV ${g.n}`)};
$('fcp').addEventListener('submit',e=>{e.preventDefault();const v=$('codpostal').value,c=self.CP4&&CP4[v.slice(0,4)],m=!/^\d{4}(-\d{3})?$/.test(v)?'Escreva os 4 ou 7 algarismos do código postal, por exemplo 2735-309.':!c?'Não encontrámos este código postal. Confirme os primeiros 4 algarismos.':'';
 $('ecp').textContent=m;$('codpostal').setAttribute('aria-invalid',!!m);if(m){$('ach').hidden=true;return}
 casa=c;lista=GVS.map(g=>({...g,k:km(c[0],c[1],g.la,g.lo)})).sort((a,b)=>a.k-b.k).slice(0,3);$('ach').hidden=false;
 if(lista[0].k>60){$('achtxt').innerHTML='<h3>Ainda não há um GV na sua zona</h3><p>Deixe o seu contacto e avisamos quando abrir um grupo mais perto.</p><button class="bt esc" data-form="gv">Deixar contacto</button>';mapa($('mapagv'),MORADA,12,[Object.assign([...IGREJA],{cor:'#ff7500'})],'Mapa com a Atitude Lisboa')}
 else mostra(0);
 $('ach').scrollIntoView({behavior:calmo?'auto':'smooth',block:'nearest'})});

/* ---------- formulário ---------- */
$('ind').innerHTML=PAISES.map(([n,c],i)=>`<option value="${n}">${n} +${c}</option>`).join('');
let tipo='gv';
const abre=(t,rede,gv)=>{tipo=t;const f=FORMS[t];$('dt').textContent=gv?`Quero conhecer o GV ${gv}`:f[0];$('dp').textContent=f[1];$('env').textContent=gv?'Pedir contacto':f[2];$('lrede').hidden=t!=='gv';if(rede)$('rede').value=rede;$('dform').hidden=false;$('dok').hidden=true;$('egv').textContent='';$('dlg').showModal()};
$('fechar').addEventListener('click',()=>$('dlg').close());$('okf').addEventListener('click',()=>$('dlg').close());
$('dlg').addEventListener('click',e=>{if(e.target===$('dlg'))$('dlg').close()});
$('fgv').addEventListener('submit',e=>{e.preventDefault();
 const n=$('nome').value.trim(),t=$('tel').value.replace(/\D/g,''),er=[['nome',!/\S+\s+\S+/.test(n),'Escreva o nome e o apelido.'],['email',!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($('email').value.trim()),'Confirme o email: falta algo, como o @ ou o domínio.'],['tel',$('ind').value==='Portugal'?!/^[29]\d{8}$/.test(t):$('ind').value==='Brasil'?!/^\d{10,11}$/.test(t):!/^\d{6,14}$/.test(t),'Confirme o número de telefone para o país escolhido.'],['aceito',!$('aceito').checked,'Precisamos da sua autorização para o contactar.']];
 er.forEach(([i,m])=>$(i).setAttribute('aria-invalid',m));const p=er.find(x=>x[1]);$('egv').textContent=p?p[2]:'';if(p){$(p[0]).focus();return}
 // LIGAR AQUI o envio real dos dados (CRM, email ou folha de cálculo).
 $('okt').textContent=`Obrigado, ${n.split(/\s+/)[0]}`;$('okp').textContent=FORMS[tipo][3];$('fgv').reset();$('dform').hidden=true;$('dok').hidden=false;$('dok').focus()});

/* ---------- cliques e cópia ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-form],[data-abrir-cp],[data-ir],[data-ver]');if(!b)return;const d=b.dataset;
 if(d.form)abre(d.form,d.rede,d.gv);else if('abrirCp' in d)abreCP();else if(d.ver)mostra(+d.ver);
 else{const x=OPS[d.ir][3];if(x==='cp')abreCP();else if(x==='falar')abre('falar');else document.querySelector(x).scrollIntoView({behavior:calmo?'auto':'smooth'})}});
const copia=(b,txt)=>b.addEventListener('click',async()=>{const o=b.dataset.o??=b.textContent;try{await navigator.clipboard.writeText(txt);b.textContent='Copiado'}catch{b.textContent='Selecione e copie o texto'}setTimeout(()=>b.textContent=o,2200)});
copia($('copmor'),MORADA);copia($('copiban'),$('iban').textContent);
}
