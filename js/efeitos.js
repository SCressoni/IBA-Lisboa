/* Efeitos visuais. Tudo o que depende do deslizar é calculado uma vez por imagem, só com transform e opacity.
   Quem pede "reduzir movimento" no telemóvel ou computador vê a página parada e completa. */
{
const $=i=>document.getElementById(i), calmo=matchMedia('(prefers-reduced-motion:reduce)').matches, rato=matchMedia('(hover:hover)').matches;
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), suave=t=>1-(1-t)**3, troco=(s,a,b)=>suave(lim((s-a)/(b-a)));

/* lava da capa: ruído dobrado sobre si, nas cores da igreja (WebGL). Sem WebGL fica o degradê do CSS. */
const lava=()=>{const c=$('lava'),gl=c.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});if(!gl){c.remove();return}
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();
 gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
 gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision mediump float;uniform vec2 r,m;uniform float t;
 float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 float b(vec2 p){return n(p)*.6+n(p*2.1+7.)*.28+n(p*4.3+3.)*.12;}
 void main(){vec2 u=gl_FragCoord.xy/r,q=u*vec2(r.x/r.y,1.)*1.15;q+=(m-.5)*.25;
 vec2 w=vec2(b(q+t*.06),b(q+vec2(5.2,1.3)-t*.05));float f=b(q+2.4*w+vec2(t*.03,0.));
 float k=clamp(f*1.25+(u.x-.5)*.55-.12,0.,1.),v=smoothstep(.46,.5,b(q*1.3+1.6*w))*smoothstep(.56,.5,b(q*1.3+1.6*w));
 vec3 c=mix(vec3(.3,.012,.01),vec3(.75,.12,.02),smoothstep(.12,.45,k));c=mix(c,vec3(1.,.42,0.),smoothstep(.42,.72,k));c=mix(c,vec3(1.,.68,.26),smoothstep(.78,1.,k));
 c+=v*vec3(.2,.09,.02)*u.x;c*=mix(.62,1.,smoothstep(-.1,.55,u.x+u.y*.35));c+=(h(gl_FragCoord.xy+t)-.5)*.035;gl_FragColor=vec4(c,1.);}`));
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){c.remove();return}
 gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);
 const U=x=>gl.getUniformLocation(p,x),ur=U('r'),um=U('m'),ut=U('t');let mx=.5,my=.5,ax=.5,ay=.5,vis=true,ult=0,id=0;
 const mede=()=>{const e=Math.min(.6,520/Math.max(c.clientWidth,1));c.width=Math.max(2,c.clientWidth*e|0);c.height=Math.max(2,c.clientHeight*e|0);gl.viewport(0,0,c.width,c.height);des(ult)};
 const des=t=>{mx+=(ax-mx)*.05;my+=(ay-my)*.05;gl.uniform2f(ur,c.width,c.height);gl.uniform2f(um,mx,my);gl.uniform1f(ut,t/1000+20);gl.drawArrays(gl.TRIANGLES,0,3)};
 const ciclo=t=>{id=0;if(!vis||document.hidden)return;if(t-ult>32){ult=t;des(t)}id=requestAnimationFrame(ciclo)},anda=()=>{if(!id&&!calmo)id=requestAnimationFrame(ciclo)};
 new ResizeObserver(mede).observe(c);new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)anda()}).observe(c);document.addEventListener('visibilitychange',anda);
 $('capa').addEventListener('pointermove',e=>{ax=e.clientX/innerWidth;ay=1-e.clientY/innerHeight})};
try{lava()}catch{$('lava')?.remove()}

/* profundidade da capa com o rato */
if(!calmo&&rato)$('capa').addEventListener('pointermove',e=>{const s=$('capa').style;s.setProperty('--mx',(e.clientX/innerWidth*2-1).toFixed(3));s.setProperty('--my',(e.clientY/innerHeight*2-1).toFixed(3))});

/* faixa com a assinatura do tema */
$('faixa').firstElementChild.innerHTML='<svg viewBox="130 330 2775 465"><use href="#tema27"/></svg>'.repeat(8);

/* palavras que acendem */
if(!calmo)$('luz').innerHTML=$('luz').textContent.split(' ').map(p=>`<span>${p}</span>`).join(' ');
const luz=[...$('luz').children],fases=[...$('fases').children];

/* tudo o que segue o deslizar */
let faixaX=0,ant=scrollY,pede=0;
const quadro=()=>{pede=0;const H=innerHeight,y=scrollY,passa=e=>{const r=e.getBoundingClientRect();return lim((H-r.top)/(H+r.height))};
 if(y<H*1.3)$('capa').style.setProperty('--sy',lim(y/H).toFixed(3));
 faixaX=(faixaX-(y-ant)*.6);ant=y;const f=$('faixa').firstElementChild,l=f.scrollWidth/8||1;faixaX=((faixaX%l)-l)%l;f.style.setProperty('--f',faixaX.toFixed(1)+'px');
 const r=$('cena').getBoundingClientRect();if(r.top<H&&r.bottom>0){const s=lim(-r.top/(r.height-H)),e=lim(1-r.top/H);
  const pe=(i,p,o)=>{const g=$('g'+i).style;g.setProperty('--p',p.toFixed(3));g.setProperty('--o',o.toFixed(3))},junta=troco(s,.58,.74);
  pe(1,suave(e),1-.86*troco(s,.27,.36)+.86*junta);pe(2,troco(s,.27,.44),troco(s,.27,.34));pe(3,junta,lim(junta*3));
  $('amp').style.setProperty('--ec',(.45+.35*s+.45*troco(s,.68,1)).toFixed(3));$('amp').style.setProperty('--eo',(.25+.75*junta).toFixed(3));
  const k=s<.3?0:s<.62?1:2;fases.forEach((p,i)=>{p.classList.toggle('on',i===k);p.setAttribute('aria-hidden',i!==k)})}
 const q=$('luz').getBoundingClientRect(),n=lim((H*.88-q.top)/(H*.5))*luz.length;luz.forEach((w,i)=>w.style.setProperty('--o',i<n?1:.3));
 $('gv').style.setProperty('--gi',passa($('gv')).toFixed(3));$('contribuir').style.setProperty('--ci',(passa($('contribuir'))*2-1).toFixed(3))};
const agenda=()=>{pede||=requestAnimationFrame(quadro)};
if(!calmo){addEventListener('scroll',agenda,{passive:true});addEventListener('resize',agenda);quadro();
 /* a faixa também anda sozinha, devagar */
 let fv=false,ft=0;const fa=t=>{if(!fv)return;const d=Math.min(50,t-ft);ft=t;faixaX-=d*.035;const f=$('faixa').firstElementChild,l=f.scrollWidth/8||1;if(faixaX<-2*l)faixaX+=l;f.style.setProperty('--f',faixaX.toFixed(1)+'px');requestAnimationFrame(fa)};
 new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!fv){fv=true;ft=performance.now();requestAnimationFrame(fa)}else if(!v)fv=false}).observe($('faixa'))}

/* carrossel: os cartazes rodam e recuam ao sair do centro */
const tr=$('trilho'),roda=()=>{const m=tr.scrollWidth-tr.clientWidth;$('linha').style.setProperty('--t',m>0?(tr.scrollLeft/m).toFixed(3):0);if(calmo)return;
 const b=parseFloat(getComputedStyle(tr).paddingLeft);[...tr.children].forEach(s=>{const v=lim((s.offsetLeft-tr.offsetLeft-b-tr.scrollLeft)/s.offsetWidth,-1,1);s.style.setProperty('--v',v.toFixed(3));s.style.setProperty('--a',Math.abs(v).toFixed(3))})};
tr.addEventListener('scroll',()=>requestAnimationFrame(roda),{passive:true});addEventListener('resize',roda);addEventListener('load',roda);

/* redes: as famílias entram em cena uma a uma */
const pais=$('pais');if(calmo)pais.classList.remove('espera');else new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){pais.classList.remove('espera');o.disconnect()}},{threshold:.18}).observe(pais);

/* imagem do GV inclina com o rato; botões enchem a partir do ponteiro */
if(rato&&!calmo){const f=$('figgv');f.addEventListener('pointermove',e=>{const r=f.getBoundingClientRect();f.style.setProperty('--ix',((e.clientX-r.left)/r.width*2-1).toFixed(2));f.style.setProperty('--iy',((e.clientY-r.top)/r.height*2-1).toFixed(2))});f.addEventListener('pointerleave',()=>{f.style.setProperty('--ix',0);f.style.setProperty('--iy',0)})}
document.addEventListener('pointerover',e=>{const b=e.target.closest?.('.bt');if(!b||b.contains(e.relatedTarget))return;const r=b.getBoundingClientRect();b.style.setProperty('--bx',e.clientX-r.left+'px');b.style.setProperty('--by',e.clientY-r.top+'px')});
}
