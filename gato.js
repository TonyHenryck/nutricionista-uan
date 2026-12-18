/* Gatinho do cabeçalho da Maternidade: passa andando, pula, senta de frente olhando, pisca e depois sai.
   Desenhado em canvas (sem imagens). Usado no lugar das pétalas quando a área é a Maternidade. */
(()=>{
const COR={b:'#f0a24f',d:'#c46f26',c:'#ffe6c4',o:'#f4a6b8',olho:'#e6e255',L:'#2a1a1f'};
const reduz=matchMedia('(prefers-reduced-motion:reduce)');
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

function perna(g,x0,y0,x1,y1,w,cor){g.strokeStyle=cor;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()}
function tri(g,a,b,c,cor){g.fillStyle=cor;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineTo(...c);g.closePath();g.fill()}
function elip(g,x,y,rx,ry,cor,rot=0){g.fillStyle=cor;g.beginPath();g.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),rot,0,6.283);g.fill()}

/* gato de lado, olhando para a direita; origem no chão, embaixo do corpo */
function lado(g,u,p){const{fase=0,tilt=0,ar=0,sq=1,rabo=0}=p;
  g.save();g.scale(1/sq,sq);g.translate(0,-.6*u);g.rotate(tilt);g.translate(0,.6*u);
  /* rabo */
  g.strokeStyle=COR.d;g.lineWidth=.17*u;g.lineCap='round';g.beginPath();g.moveTo(-.55*u,-.64*u);g.bezierCurveTo(-.98*u,-.66*u,-.98*u+rabo*.1*u,-1.08*u,-.8*u+rabo*.24*u,-1.28*u);g.stroke();
  g.strokeStyle=COR.b;g.lineWidth=.12*u;g.beginPath();g.moveTo(-.55*u,-.64*u);g.bezierCurveTo(-.98*u,-.66*u,-.98*u+rabo*.1*u,-1.08*u,-.8*u+rabo*.24*u,-1.28*u);g.stroke();
  /* pernas de trás (a de longe mais escura) e da frente */
  const pe=(hx,off,cor,frente)=>{const f=fase+off,hy=-.4*u,andar=[hx+Math.sin(f)*.2*u,-.03*u-Math.max(0,Math.cos(f))*.12*u],voo=[hx+(frente?.38:-.36)*u,frente?-.42*u:-.38*u];
    perna(g,hx,hy,lerp(andar[0],voo[0],ar),lerp(andar[1],voo[1],ar),.13*u,cor);elip(g,lerp(andar[0],voo[0],ar)+.03*u,lerp(andar[1],voo[1],ar),.085*u,.05*u,cor===COR.d?COR.d:COR.c)};
  pe(-.4*u,Math.PI,COR.d,false);pe(.38*u,0,COR.d,true);
  /* corpo */
  elip(g,0,-.58*u,.6*u,.27*u,COR.b);elip(g,-.36*u,-.58*u,.28*u,.27*u,COR.b);elip(g,.08*u,-.42*u,.46*u,.1*u,COR.c);
  g.strokeStyle=COR.d;g.lineWidth=.05*u;g.lineCap='round';for(const x of[-.42,-.18,.08,.3]){g.beginPath();g.moveTo(x*u,-.84*u);g.quadraticCurveTo((x+.08)*u,-.74*u,(x+.04)*u,-.64*u);g.stroke()}
  pe(-.34*u,0,COR.b,false);pe(.4*u,Math.PI,COR.b,true);
  /* cabeça */
  g.save();g.translate(.62*u,-.82*u);
  tri(g,[-.16*u,-.1*u],[-.1*u,-.4*u],[.04*u,-.2*u],COR.b);tri(g,[.02*u,-.2*u],[.16*u,-.4*u],[.2*u,-.08*u],COR.b);tri(g,[.1*u,-.2*u],[.15*u,-.33*u],[.17*u,-.14*u],COR.o);
  elip(g,0,0,.25*u,.23*u,COR.b);elip(g,.15*u,.07*u,.11*u,.08*u,COR.c);
  elip(g,.1*u,-.04*u,.032*u,.048*u,COR.L);elip(g,.112*u,-.058*u,.011*u,.015*u,'#fff');
  elip(g,.25*u,.02*u,.03*u,.022*u,COR.o);
  g.strokeStyle=COR.L;g.lineWidth=Math.max(1,.012*u);g.beginPath();for(const dy of[-.01,.04]){g.moveTo(.2*u,(.06+dy)*u);g.lineTo(.4*u,(.04+dy*2)*u)}g.stroke();
  g.restore();g.restore()}

/* gato sentado, de frente */
function frente(g,u,p){const{blink=0,orelha=0,rabo=0,tilt=0}=p;
  g.strokeStyle=COR.d;g.lineWidth=.17*u;g.lineCap='round';g.beginPath();g.moveTo(.26*u,-.1*u);g.bezierCurveTo(.78*u,-.06*u,.84*u,-.52*u,.56*u+rabo*.05*u,-.66*u);g.stroke();
  g.strokeStyle=COR.b;g.lineWidth=.12*u;g.beginPath();g.moveTo(.26*u,-.1*u);g.bezierCurveTo(.78*u,-.06*u,.84*u,-.52*u,.56*u+rabo*.05*u,-.66*u);g.stroke();
  elip(g,0,-.34*u,.36*u,.36*u,COR.b);elip(g,0,-.3*u,.19*u,.26*u,COR.c);
  g.strokeStyle=COR.d;g.lineWidth=.045*u;g.lineCap='round';for(const s of[-1,1]){g.beginPath();g.moveTo(s*.34*u,-.4*u);g.lineTo(s*.26*u,-.36*u);g.moveTo(s*.34*u,-.27*u);g.lineTo(s*.27*u,-.24*u);g.stroke()}
  elip(g,-.13*u,-.06*u,.11*u,.075*u,COR.c);elip(g,.13*u,-.06*u,.11*u,.075*u,COR.c);
  g.save();g.translate(0,-.66*u);g.rotate(tilt);g.translate(0,.66*u);g.translate(0,-.88*u);
  g.save();g.translate(-.2*u,-.2*u);g.rotate(-orelha*.3);tri(g,[-.1*u,.12*u],[-.06*u,-.2*u],[.12*u,.04*u],COR.b);tri(g,[-.05*u,.06*u],[-.04*u,-.12*u],[.07*u,.03*u],COR.o);g.restore();
  g.save();g.translate(.2*u,-.2*u);tri(g,[.1*u,.12*u],[.06*u,-.2*u],[-.12*u,.04*u],COR.b);tri(g,[.05*u,.06*u],[.04*u,-.12*u],[-.07*u,.03*u],COR.o);g.restore();
  elip(g,0,0,.3*u,.27*u,COR.b);elip(g,-.15*u,.08*u,.12*u,.09*u,COR.c);elip(g,.15*u,.08*u,.12*u,.09*u,COR.c);elip(g,0,.13*u,.1*u,.07*u,COR.c);
  g.strokeStyle=COR.d;g.lineWidth=.04*u;g.lineCap='round';for(const x of[-.06,0,.06]){g.beginPath();g.moveTo(x*u,-.26*u);g.lineTo(x*u*.8,-.16*u);g.stroke()}
  for(const s of[-1,1]){const ex=s*.12*u,ey=-.03*u,aberto=1-blink;
    elip(g,ex,ey,.065*u,.075*u*Math.max(.08,aberto),COR.olho);if(aberto>.3){elip(g,ex,ey,.022*u,.06*u*aberto,COR.L);elip(g,ex+.015*u,ey-.025*u,.012*u,.014*u,'#fff')}else{g.strokeStyle=COR.L;g.lineWidth=.03*u;g.beginPath();g.moveTo(ex-.06*u,ey);g.lineTo(ex+.06*u,ey);g.stroke()}}
  tri(g,[-.035*u,.07*u],[.035*u,.07*u],[0,.11*u],COR.o);
  g.strokeStyle=COR.L;g.lineWidth=Math.max(1,.014*u);g.beginPath();g.moveTo(0,.11*u);g.quadraticCurveTo(-.03*u,.16*u,-.07*u,.14*u);g.moveTo(0,.11*u);g.quadraticCurveTo(.03*u,.16*u,.07*u,.14*u);
  for(const s of[-1,1])for(const dy of[.07,.12]){g.moveTo(s*.16*u,dy*u);g.lineTo(s*.42*u,(dy-.04+(dy-.07)*1.2)*u)}g.stroke();
  g.restore()}

function monta(cv){
  const ctx=cv.getContext('2d');let W=0,H=0,dpr=1,u=40,chao=0,plano=[],total=1,corre=false,ultimo=0,t0=performance.now(),desvio=0;
  function planeja(){const v=u*1.5,x0=-u,xj=W*.32,dj=2.4*u,xs=Math.max(W*.74,xj+dj+u),x1=W+u;plano=[];let a=0;const add=(tipo,d,ex)=>{plano.push({tipo,a,b:a+Math.max(.2,d),...ex});a+=Math.max(.2,d)};
    add('anda',(xj-x0)/v,{x0,x1:xj});add('pula',1.05,{x0:xj,x1:xj+dj});add('anda',(xs-xj-dj)/v,{x0:xj+dj,x1:xs});add('vira',.6,{x:xs,para:'frente'});add('senta',9,{x:xs});add('vira',.6,{x:xs,para:'lado'});add('anda',(x1-xs)/v,{x0:xs,x1});add('pausa',2.5,{});total=a}
  function medir(){const p=cv.parentElement;if(!p||!p.clientWidth||!p.clientHeight)return false;const w=p.clientWidth,h=p.clientHeight,d=Math.min(devicePixelRatio||1,2);if(w===W&&h===H&&d===dpr)return true;W=w;H=h;dpr=d;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);u=clamp(H*.5,26,54);chao=H-6;planeja();return true}
  function quadro(t){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);const c=((t%total)+total)%total,s=plano.find(z=>c>=z.a&&c<z.b);if(!s||s.tipo==='pausa')return;const k=(c-s.a)/(s.b-s.a);
    const sombra=x=>{ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(x,chao+1,u*.6,u*.07,0,0,6.283);ctx.fill()};
    const poe=(x,y,fn)=>{ctx.save();ctx.translate(x,y);fn();ctx.restore()};
    if(s.tipo==='anda'){const x=lerp(s.x0,s.x1,k);sombra(x);poe(x,chao,()=>lado(ctx,u,{fase:c*9,rabo:Math.sin(c*3)}))}
    else if(s.tipo==='pula'){let x=s.x0,y=0,sq=1,tilt=0,ar=0;if(k<.22){sq=lerp(1,.78,k/.22)}else if(k<.72){const f=(k-.22)/.5;x=lerp(s.x0,s.x1,f);y=-4*u*.5*f*(1-f);tilt=-(1-2*f)*.5;ar=1;sq=lerp(1.1,1,f)}else{x=s.x1;sq=lerp(.8,1,(k-.72)/.28)}
      sombra(x);poe(x,chao+y,()=>lado(ctx,u,{fase:0,tilt,ar,sq,rabo:Math.sin(c*6)}))}
    else if(s.tipo==='vira'){const f=s.para==='frente'?k:1-k,x=s.x;sombra(x);poe(x,chao,()=>{if(f<.5){ctx.scale(Math.max(.05,1-f*2),1);lado(ctx,u,{fase:0,rabo:Math.sin(c*3)})}else{ctx.scale(Math.max(.05,(f-.5)*2),1);frente(ctx,u,{rabo:Math.sin(c*3)})}})}
    else if(s.tipo==='senta'){const tt=c-s.a,bl=(tt%3.6)<.16?Math.sin((tt%3.6)/.16*Math.PI):0,or=(tt%5.3)<.3?Math.sin((tt%5.3)/.3*Math.PI):0;sombra(s.x);poe(s.x,chao,()=>frente(ctx,u,{blink:bl,orelha:or,rabo:Math.sin(tt*1.8),tilt:Math.sin(tt*.7)*.06}))}}
  function laco(agora){if(!corre)return;requestAnimationFrame(laco);if(agora-ultimo<33)return;ultimo=agora;if(document.hidden||!medir())return;quadro((agora-t0)/1000+desvio)}
  const ro=new ResizeObserver(()=>{if(medir())quadro((performance.now()-t0)/1000+desvio)});ro.observe(cv.parentElement);
  window.__gatoPlano=()=>plano;window.__gatoVa=t=>{desvio=t-(performance.now()-t0)/1000;if(medir())quadro(t)};
  if(medir()){if(reduz.matches){const z=plano.find(q=>q.tipo==='senta');quadro(z?z.a+.5:0)}else{corre=true;ultimo=performance.now();requestAnimationFrame(laco)}}
  return()=>{corre=false;ro.disconnect()}}
window.montaGato=monta;
})();
