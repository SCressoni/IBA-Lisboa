/* Efeitos visuais. Tudo o que depende do deslizar é calculado uma vez por imagem, só com transform e opacity.
   Quem pede "reduzir movimento" no telemóvel ou computador vê a página parada e completa. */
{
const $=i=>document.getElementById(i), calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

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
 c+=v*vec3(.2,.09,.02)*u.x;c*=mix(.42,.92,smoothstep(-.05,.75,u.x+u.y*.3));
 for(int i=0;i<3;i++){float l=float(i),e=9.+l*5.;vec2 g=vec2(u.x*r.x/r.y,u.y)*e;g.y-=t*(.35+l*.16);g.x+=sin(t*.5+l*2.+g.y*.6)*.25;vec2 k2=floor(g);float a=h(k2+l*17.);if(a>.82){vec2 d=fract(g)-vec2(.3+.4*h(k2+3.),.3+.4*h(k2+9.));c+=vec3(1.,.55,.15)*smoothstep(.09,.0,length(d))*(.5+.5*sin(t*3.+a*40.))*(1.-u.y*.5);}}c+=(h(gl_FragCoord.xy+t)-.5)*.035;gl_FragColor=vec4(c,1.);}`));
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){c.remove();return}
 gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);
 const U=x=>gl.getUniformLocation(p,x),ur=U('r'),um=U('m'),ut=U('t');let mx=.5,my=.5,ax=.5,ay=.5,vis=true,ult=0,id=0;
 const mede=()=>{const e=Math.min(.6,520/Math.max(c.clientWidth,1));c.width=Math.max(2,c.clientWidth*e|0);c.height=Math.max(2,c.clientHeight*e|0);gl.viewport(0,0,c.width,c.height);des(ult)};
 const des=t=>{mx+=(ax-mx)*.05;my+=(ay-my)*.05;gl.uniform2f(ur,c.width,c.height);gl.uniform2f(um,mx,my);gl.uniform1f(ut,t/1000+20);gl.drawArrays(gl.TRIANGLES,0,3)};
 const ciclo=t=>{id=0;if(!vis||document.hidden)return;if(t-ult>32){ult=t;des(t)}id=requestAnimationFrame(ciclo)},anda=()=>{if(!id&&!calmo)id=requestAnimationFrame(ciclo)};
 new ResizeObserver(mede).observe(c);new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)anda()}).observe(c);document.addEventListener('visibilitychange',anda);
 $('capa').addEventListener('pointermove',e=>{ax=e.clientX/innerWidth;ay=1-e.clientY/innerHeight})};
try{lava()}catch{$('lava')?.remove()}

/* profundidade da capa: cada camada anda à sua velocidade, com o rato e com o deslizar */
if(!calmo){const cam=[['.fundo',-26,120],['.simbolo',-12,70],['.pastor',14,28]].map(([q,x,y])=>[document.querySelector(q),x,y]);let mx=0,my=0,ax=0,ay=0,id=0;
 const des=()=>{id=0;mx+=(ax-mx)*.08;my+=(ay-my)*.08;const s=lim(scrollY/innerHeight);cam.forEach(([e,x,y])=>{e.style.translate=`${(mx*x).toFixed(1)}px ${(my*x*.4+s*y).toFixed(1)}px`});if(Math.abs(ax-mx)+Math.abs(ay-my)>.004)id=requestAnimationFrame(des)},anda=()=>{id||=requestAnimationFrame(des)};
 if(matchMedia('(hover:hover) and (pointer:fine)').matches)$('capa').addEventListener('pointermove',e=>{ax=e.clientX/innerWidth*2-1;ay=e.clientY/innerHeight*2-1;anda()});
 addEventListener('scroll',()=>{if(scrollY<innerHeight*1.2)anda()},{passive:true})}

/* títulos: sobem uma vez, ao entrar no ecrã */
if(!calmo){const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('baixo');o.unobserve(e.target)}}),{rootMargin:'0px 0px -12%'});document.querySelectorAll('main .sec h2,.gv h2,.redes h2,.mor h2').forEach(h=>{if(h.getBoundingClientRect().top>innerHeight){h.classList.add('baixo');o.observe(h)}})}

/* redes: as famílias entram em cena uma a uma */
const pais=$('pais');if(calmo)pais.classList.remove('espera');else new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){pais.classList.remove('espera');o.disconnect()}},{threshold:.18}).observe(pais);
}
