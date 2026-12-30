import { SITE } from '../data/site.js';
import { EVENTOS, CORES, GVS, PROCURAS, FORMULARIOS as FORMS } from '../data/conteudo.js';
{
const $=i=>document.getElementById(i), calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const MORADA=SITE.pesquisa, IGREJA=SITE.coordenadas, C=CORES;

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
const fts=[...new Set(PROCURAS.map(o=>o[4]))];
PROCURAS.forEach((o,i)=>$('op'+i).addEventListener('click',()=>{PROCURAS.forEach((_,j)=>{$('op'+j).setAttribute('aria-expanded',i===j);$('r'+j).classList.toggle('ab',i===j)});[...$('fotos').children].forEach((im,j)=>im.classList.toggle('on',fts[j]===o[4]))}));

/* ---------- eventos ---------- */
EVENTOS.forEach((e,i)=>{if(e.quando&&local(e.quando)+4*36e5<ag){const p=$('quando'+i);p.classList.add('passou');p.lastElementChild.append(' (já passou)')}});
// Carrossel: passa sozinho a cada ESPERA ms e volta ao início. Pára no botão de pausa, com o rato ou o teclado
// em cima, fora do ecrã e com um formulário aberto; depois de um toque, espera TOQUE ms. Não anda com "reduzir movimento".
const ESPERA=4500,TOQUE=8000,DURA=420;
const tr=$('trilho'),cards=[...tr.children],passos=[...document.querySelectorAll('.passo')];
const alvo=i=>Math.min(cards[i].offsetLeft-cards[0].offsetLeft,tr.scrollWidth-tr.clientWidth);
const perto=()=>cards.reduce((m,_,i)=>Math.abs(alvo(i)-tr.scrollLeft)<Math.abs(alvo(m)-tr.scrollLeft)?i:m,0);
let atual=0,anim=0,relogio=0,parado=calmo,visto=false,sobre=false,toque=0;
const marca=i=>{atual=i;passos.forEach((p,j)=>j===i?p.setAttribute('aria-current','true'):p.removeAttribute('aria-current'))};
const solta=()=>{cancelAnimationFrame(anim);anim=0;tr.classList.remove('move')};
const vai=i=>{i=(i+cards.length)%cards.length;solta();marca(i);const de=tr.scrollLeft,ate=alvo(i);if(calmo||Math.abs(ate-de)<2){tr.scrollLeft=ate;return}
 tr.classList.add('move');const t0=performance.now(),f=t=>{const k=Math.min(1,Math.max(0,(t-t0)/DURA));tr.scrollLeft=de+(ate-de)*(1-(1-k)**3);if(k<1)anim=requestAnimationFrame(f);else solta()};anim=requestAnimationFrame(f)};
const auto=()=>{clearTimeout(relogio);const pode=!parado&&visto&&!sobre&&!document.hidden&&!document.querySelector('dialog[open]'),falta=toque-Date.now();
 $('passos').classList.toggle('auto',pode&&falta<=0);if(!pode)return;if(falta>0){relogio=setTimeout(auto,falta);return}
 relogio=setTimeout(()=>{vai(atual+1);auto()},ESPERA)};
const mexeu=()=>{toque=Date.now()+TOQUE;auto()};
$('passos').style.setProperty('--dur',ESPERA+'ms');
$('ant').addEventListener('click',()=>{vai(atual-1);mexeu()});$('seg').addEventListener('click',()=>{vai(atual+1);mexeu()});passos.forEach((p,i)=>p.addEventListener('click',()=>{vai(i);mexeu()}));
tr.addEventListener('scroll',()=>{if(!anim){const i=perto();if(i!==atual)marca(i)}},{passive:true});
tr.addEventListener('pointerdown',()=>{solta();mexeu()});tr.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){solta();mexeu()}},{passive:true});
tr.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){sobre=true;auto()}});tr.addEventListener('pointerleave',()=>{sobre=false;auto()});
tr.addEventListener('focusin',()=>{if(tr.matches(':has(:focus-visible)')||document.activeElement.matches(':focus-visible')){sobre=true;auto()}});tr.addEventListener('focusout',()=>{sobre=false;auto()});
tr.addEventListener('keydown',e=>{if(e.target===tr&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();vai(atual+(e.key==='ArrowRight'?1:-1));mexeu()}});
const botao=()=>{$('pausa').classList.toggle('parada',parado);$('pausa').setAttribute('aria-label',parado?'Ligar a passagem automática':'Parar a passagem automática')};
$('pausa').hidden=calmo;$('pausa').addEventListener('click',()=>{parado=!parado;toque=0;botao();auto()});
new IntersectionObserver(e=>{visto=e[0].isIntersecting;auto()},{threshold:.35}).observe(tr);document.addEventListener('visibilitychange',auto);
document.querySelectorAll('dialog').forEach(d=>new MutationObserver(auto).observe(d,{attributes:true,attributeFilter:['open']}));
addEventListener('resize',()=>{if(!anim)tr.scrollLeft=alvo(atual)});

/* ---------- mapas ---------- */
// Google Maps incorporado. Onde o site que aloja a página não deixar carregá-lo, fica o mapa desenhado.
let google=true;
const semGoogle=()=>{google=false;document.querySelectorAll('.mapa iframe').forEach(f=>f.remove())};
document.addEventListener('securitypolicyviolation',e=>{if(/frame|child|default/.test(e.effectiveDirective))semGoogle()});
const NORTE=[[39.2,-9.36],[38.96,-9.42],[38.78,-9.5],[38.735,-9.475],[38.709,-9.485],[38.693,-9.42],[38.7,-9.395],[38.679,-9.335],[38.675,-9.322],[38.692,-9.29],[38.698,-9.27],[38.696,-9.23],[38.692,-9.213],[38.7,-9.175],[38.705,-9.145],[38.713,-9.122],[38.73,-9.103],[38.765,-9.092],[38.795,-9.09],[38.86,-9.05],[38.95,-8.98],[39.2,-8.85]];
const SUL=[[39.1,-8.8],[38.95,-8.95],[38.85,-8.97],[38.755,-8.965],[38.705,-8.98],[38.69,-9.03],[38.66,-9.05],[38.664,-9.082],[38.645,-9.1],[38.675,-9.115],[38.688,-9.147],[38.679,-9.205],[38.672,-9.237],[38.645,-9.245],[38.56,-9.195],[38.4,-9.17],[38.4,-8.7],[39.1,-8.7]];
const ROT=[['Sintra',38.8,-9.385],['Lisboa',38.72,-9.155],['Cascais',38.7,-9.42],['Amadora',38.757,-9.235],['Cacém',38.775,-9.338],['Oeiras',38.692,-9.312],['Loures',38.83,-9.168],['Almada',38.67,-9.158],['Rio Tejo',38.683,-9.175],['Odivelas',38.793,-9.182]];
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
const abreCP=()=>{$('gv').scrollIntoView({behavior:calmo?'auto':'smooth'});$('codpostal').focus({preventScroll:true});setTimeout(()=>$('cpbox').scrollIntoView({behavior:calmo?'auto':'smooth',block:'center'}),60)};
for(const c of ['codpostal','cpcapa'])$(c).addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,7);e.target.value=d.length>4?d.slice(0,4)+'-'+d.slice(4):d});
let casa,lista;
const mostra=i=>{const g=lista[i];
 $('achtxt').innerHTML=`<p>${i?'Outro GV perto de si':'O GV mais perto de si'}</p><h3>GV ${g.n}</h3><p class="rd" style="--c:${C[g.r]}">Rede ${g.r}</p><p>Encontro à ${g.d}, a ${nkm(g.k)} de si.</p><button class="bt esc" data-form="gv" data-rede="Rede ${g.r}" data-gv="${g.n}">Quero conhecer este GV</button><div class="out">${lista.map((o,j)=>j===i?'':`<button data-ver="${j}"><span>GV ${o.n}</span><span>${nkm(o.k)}</span></button>`).join('')}</div><p class="nota" style="margin-top:14px">Grupo de exemplo. O mapa mostra a zona; a morada da casa é dada no contacto.</p><p style="margin-top:8px"><a href="https://www.google.com/maps/search/?api=1&query=${g.la},${g.lo}" target="_blank" rel="noopener">Ver a zona no Google Maps</a></p>`;
 mapa($('mapagv'),`${g.la},${g.lo}`,14,[Object.assign([g.la,g.lo],{cor:C[g.r]}),Object.assign([casa[0],casa[1]],{casa:1})],`Mapa com a zona do GV ${g.n}`)};
// A mesma pesquisa serve a capa e a secção dos GVs; o resultado aparece sempre na secção.
const pesquisa=async(campo,erro)=>{const v=campo.value.trim(),bt=campo.form.querySelector('button');bt.setAttribute('aria-busy','true');let CP4;try{({default:CP4}=await import('../data/codigos-postais.js'))}catch{}bt.removeAttribute('aria-busy');
 const c=CP4?.[v.slice(0,4)],m=!CP4?'Não foi possível carregar os códigos postais. Verifique a ligação e tente de novo.':!/^\d{4}(-\d{3})?$/.test(v)?'Escreva os 4 ou 7 algarismos, por exemplo 2735-309.':!c?'Não encontrámos este código postal. Confirme os primeiros 4 algarismos.':'';
 erro.textContent=m;campo.setAttribute('aria-invalid',!!m);if(m){campo.focus();return}
 $('codpostal').value=v;$('ecp').textContent='';$('codpostal').setAttribute('aria-invalid','false');
 casa=c;lista=GVS.map(g=>({...g,k:km(c[0],c[1],g.la,g.lo)})).sort((a,b)=>a.k-b.k).slice(0,3);$('ach').hidden=false;
 if(lista[0].k>60){$('achtxt').innerHTML='<h3>Ainda não há um GV na sua zona</h3><p>Deixe o seu contacto e avisamos quando abrir um grupo mais perto.</p><button class="bt esc" data-form="gv">Deixar contacto</button>';mapa($('mapagv'),MORADA,12,[Object.assign([...IGREJA],{cor:'#ff7500'})],'Mapa com a Atitude Lisboa')}
 else mostra(0);
 $('cpbox').scrollIntoView({behavior:calmo?'auto':'smooth',block:'start'})};
$('fcp').addEventListener('submit',e=>{e.preventDefault();pesquisa($('codpostal'),$('ecp'))});
$('fcapa').addEventListener('submit',e=>{e.preventDefault();pesquisa($('cpcapa'),$('ecapa'))});

/* ---------- formulário ---------- */
let tipo='gv';
const CAMPOS=['nome','email','tel','aceito'],poe=(i,m)=>{$('e-'+i).textContent=m||'';$(i).setAttribute('aria-invalid',!!m)},limpa=()=>CAMPOS.forEach(i=>poe(i));
CAMPOS.forEach(i=>$(i).addEventListener('input',()=>poe(i)));
const abre=(t,rede,gv)=>{tipo=t;const f=FORMS[t];$('dt').textContent=gv?`Quero conhecer o GV ${gv}`:f[0];$('dp').textContent=f[1];$('env').textContent=gv?'Pedir contacto':f[2];$('lrede').hidden=t!=='gv';if(rede)$('rede').value=rede;$('dform').hidden=false;$('dok').hidden=true;limpa();$('dlg').showModal()};
$('fechar').addEventListener('click',()=>$('dlg').close());$('okf').addEventListener('click',()=>$('dlg').close());
$('dlg').addEventListener('click',e=>{if(e.target===$('dlg'))$('dlg').close()});
$('fgv').addEventListener('submit',e=>{e.preventDefault();
 const n=$('nome').value.trim(),t=$('tel').value.replace(/\D/g,''),er=[['nome',!/\S+\s+\S+/.test(n),'Escreva o nome e o apelido.'],['email',!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($('email').value.trim()),'Confirme o email: falta algo, como o @ ou o domínio.'],['tel',$('ind').value==='Portugal'?!/^[29]\d{8}$/.test(t):$('ind').value==='Brasil'?!/^\d{10,11}$/.test(t):!/^\d{6,14}$/.test(t),'Confirme o número de telefone para o país escolhido.'],['aceito',!$('aceito').checked,'Precisamos da sua autorização para o contactar.']];
 er.forEach(([i,m,t])=>poe(i,m&&t));const p=er.find(x=>x[1]);if(p){$(p[0]).focus();return}
 // LIGAR AQUI o envio real dos dados (CRM, email ou folha de cálculo).
 $('okt').textContent=`Obrigado, ${n.split(/\s+/)[0]}`;$('okp').textContent=FORMS[tipo][3];$('fgv').reset();$('dform').hidden=true;$('dok').hidden=false;$('dok').focus()});

/* ---------- cliques e cópia ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-form],[data-abrir-cp],[data-ir],[data-ver]');if(!b)return;const d=b.dataset;
 if(d.form)abre(d.form,d.rede,d.gv);else if('abrirCp' in d)abreCP();else if(d.ver)mostra(+d.ver);
 else{const x=PROCURAS[d.ir][3];if(x==='cp')abreCP();else if(x==='falar')abre('falar');else document.querySelector(x).scrollIntoView({behavior:calmo?'auto':'smooth'})}});
const copia=(b,txt)=>b.addEventListener('click',async()=>{const o=b.dataset.o??=b.textContent;try{await navigator.clipboard.writeText(txt);b.textContent='Copiado'}catch{b.textContent='Selecione e copie o texto'}setTimeout(()=>b.textContent=o,2200)});
copia($('copmor'),MORADA);copia($('copiban'),$('iban').textContent);
}
