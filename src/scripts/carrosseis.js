/* Os dois carrosséis passam sozinhos: o do tema (três frases) e o dos eventos.
   Param só no botão de pausa, fora do ecrã ou com um formulário aberto. Depois de um toque, esperam TOQUE ms.
   Com "reduzir movimento" ligado continuam a passar, mas sem deslizar. */
const $=i=>document.getElementById(i),TOQUE=6000;
const carrossel=({zona,passos,pausa,n,tempo,mostra})=>{
 const bts=[...passos.querySelectorAll('.passo')];let atual=0,relogio=0,parado=false,visto=false,foco=false,toque=0;
 const dur=i=>Array.isArray(tempo)?tempo[i]:tempo;
 const vai=i=>{atual=(i+n)%n;passos.style.setProperty('--dur',dur(atual)+'ms');bts.forEach((b,j)=>j===atual?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));mostra(atual)};
 const auto=()=>{clearTimeout(relogio);const pode=!parado&&visto&&!foco&&!document.hidden&&!document.querySelector('dialog[open]'),falta=toque-Date.now();
  passos.classList.toggle('auto',pode&&falta<=0);if(!pode)return;relogio=falta>0?setTimeout(auto,falta):setTimeout(()=>{vai(atual+1);auto()},dur(atual))};
 const passa=d=>{vai(atual+d);toque=Date.now()+TOQUE;auto()},salta=i=>{vai(i);toque=Date.now()+TOQUE;auto()};
 bts.forEach((b,i)=>b.addEventListener('click',()=>salta(i)));
 pausa.addEventListener('click',()=>{parado=!parado;toque=0;pausa.classList.toggle('parada',parado);pausa.setAttribute('aria-label',parado?'Ligar a passagem automática':'Parar a passagem automática');auto()});
 zona.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')&&!passos.contains(e.target)){foco=true;auto()}});zona.addEventListener('focusout',()=>{foco=false;auto()});
 zona.addEventListener('keydown',e=>{if(/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();passa(e.key==='ArrowRight'?1:-1)}});
 new IntersectionObserver(e=>{visto=e[0].isIntersecting;auto()},{threshold:.15}).observe(zona);document.addEventListener('visibilitychange',auto);
 document.querySelectorAll('dialog').forEach(d=>new MutationObserver(auto).observe(d,{attributes:true,attributeFilter:['open']}));
 vai(0);return{passa,salta,atual:()=>atual}};

/* arrastar com o dedo ou o rato; o deslizar vertical continua a ser da página */
const arrasta=(el,passa,segue)=>{let x0=null,t0=0,dx=0,id=0;
 el.addEventListener('pointerdown',e=>{if(e.button||x0!==null)return;x0=e.clientX;t0=e.timeStamp;dx=0;id=e.pointerId});
 el.addEventListener('pointermove',e=>{if(x0===null||e.pointerId!==id)return;dx=e.clientX-x0;if(Math.abs(dx)>8){if(!el.hasPointerCapture(id))el.setPointerCapture(id);segue?.(dx)}});
 const larga=e=>{if(x0===null||e.pointerId!==id)return;x0=null;segue?.(0,true);if(e.type==='pointerup'&&(Math.abs(dx)>60||Math.abs(dx)>20&&Math.abs(dx)/(e.timeStamp-t0)>.35)){el.dataset.arrastou=1;setTimeout(()=>delete el.dataset.arrastou,60);passa(dx<0?1:-1)}};
 el.addEventListener('pointerup',larga);el.addEventListener('pointercancel',larga);
 el.addEventListener('click',e=>{if(el.dataset.arrastou){e.preventDefault();e.stopPropagation()}},true)};

/* tema 2027 */
{const cena=$('cena'),fases=[...$('fases').children];
 const c=carrossel({zona:cena,passos:$('passost'),pausa:$('pausat'),n:3,tempo:[3200,3200,4600],mostra:i=>{cena.dataset.f=i;fases.forEach((p,j)=>{p.classList.toggle('on',i===j);p.setAttribute('aria-hidden',i!==j)})}});
 arrasta(cena.querySelector('.palcot'),c.passa)}

/* eventos: o cartaz ativo ao centro, o anterior e o seguinte aos lados, sem fim */
{const tr=$('trilho'),cards=[...tr.children],amb=[...$('amb').children],n=cards.length;
 const c=carrossel({zona:tr,passos:$('passos'),pausa:$('pausa'),n,tempo:4200,mostra:i=>{cards.forEach((s,j)=>{let p=(j-i+n)%n;if(p>n/2)p-=n;s.dataset.p=Math.abs(p)>1?2:p;[...s.children].forEach(f=>f.inert=p!==0)});amb.forEach((a,j)=>a.classList.toggle('on',i===j))}});
 $('ant').addEventListener('click',()=>c.passa(-1));$('seg').addEventListener('click',()=>c.passa(1));
 cards.forEach((s,j)=>s.addEventListener('click',()=>{if(s.dataset.p!=='0')c.salta(j)}));
 arrasta(tr,c.passa,(dx,fim)=>{tr.classList.toggle('solto',!fim&&dx!==0);tr.style.setProperty('--dx',fim?'0px':dx+'px')})}
