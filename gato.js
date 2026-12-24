/* Gatinho do cabeçalho da Maternidade: passa andando, pula, senta de frente olhando, pisca e depois sai.
   Desenhado em canvas (sem imagens). Usado no lugar das pétalas quando a área é a Maternidade. */
(()=>{
const COR={b:'#3b4552',d:'#2a323c',c:'#566272',o:'#f08fb8',olho:'#f2d81c',L:'#0a0a0d',bigode:'#c9d0da'};
const reduz=matchMedia('(prefers-reduced-motion:reduce)');
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let CT=1; /* espessura do contorno, em função do tamanho (u) */

function perna(g,x0,y0,x1,y1,w,cor){g.lineCap='round';g.strokeStyle=COR.L;g.lineWidth=w+CT*1.6;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle=cor;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()}
function tri(g,a,b,c,cor,sem){g.fillStyle=cor;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineTo(...c);g.closePath();g.fill();if(!sem){g.strokeStyle=COR.L;g.lineWidth=CT;g.lineJoin='round';g.stroke()}}
function elip(g,x,y,rx,ry,cor,rot=0,sem){g.fillStyle=cor;g.beginPath();g.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),rot,0,6.283);g.fill();if(!sem){g.strokeStyle=COR.L;g.lineWidth=CT;g.stroke()}}
function rabo(g,u,x0,y0,pts,w){g.lineCap='round';g.lineJoin='round';for(const[cor,l]of[[COR.L,w+CT*1.8],[COR.b,w]]){g.strokeStyle=cor;g.lineWidth=l;g.beginPath();g.moveTo(x0,y0);g.bezierCurveTo(...pts);g.stroke()}}

/* gato de lado, olhando para a direita; origem no chão, embaixo do corpo */
function lado(g,u,p){const{fase=0,tilt=0,ar=0,sq=1,rabo:rb=0}=p;CT=Math.max(1.4,.05*u);
  g.save();g.scale(1/sq,sq);g.translate(0,-.6*u);g.rotate(tilt);g.translate(0,.6*u);
  /* rabo */
  rabo(g,u,-.55*u,-.64*u,[-.98*u,-.66*u,-.98*u+rb*.1*u,-1.08*u,-.8*u+rb*.24*u,-1.28*u],.13*u);
  /* pernas de trás (a de longe mais escura) e da frente */
  const pe=(hx,off,cor,frente)=>{const f=fase+off,hy=-.4*u,andar=[hx+Math.sin(f)*.2*u,-.03*u-Math.max(0,Math.cos(f))*.12*u],voo=[hx+(frente?.38:-.36)*u,frente?-.42*u:-.38*u];
    perna(g,hx,hy,lerp(andar[0],voo[0],ar),lerp(andar[1],voo[1],ar),.13*u,cor);elip(g,lerp(andar[0],voo[0],ar)+.03*u,lerp(andar[1],voo[1],ar),.085*u,.05*u,cor)};
  pe(-.4*u,Math.PI,COR.d,false);pe(.38*u,0,COR.d,true);
  /* corpo */
  elip(g,0,-.58*u,.6*u,.27*u,COR.b);elip(g,-.36*u,-.58*u,.28*u,.27*u,COR.b,0,true);elip(g,-.36*u,-.58*u,.27*u,.26*u,COR.b,0,true);
  elip(g,.08*u,-.42*u,.42*u,.07*u,COR.c,0,true);
  pe(-.34*u,0,COR.b,false);pe(.4*u,Math.PI,COR.b,true);
  /* cabeça */
  g.save();g.translate(.62*u,-.82*u);
  tri(g,[-.18*u,-.06*u],[-.1*u,-.42*u],[.06*u,-.18*u],COR.b);tri(g,[.02*u,-.2*u],[.17*u,-.42*u],[.22*u,-.06*u],COR.b);tri(g,[.09*u,-.2*u],[.16*u,-.34*u],[.18*u,-.13*u],COR.o,true);
  elip(g,0,0,.26*u,.23*u,COR.b);
  /* olho amarelo bravo: pálpebra inclinada */
  g.save();g.beginPath();g.ellipse(.1*u,-.03*u,.08*u,.07*u,0,0,6.283);g.clip();g.fillStyle=COR.olho;g.fillRect(0,-.14*u,.3*u,.24*u);
  g.fillStyle=COR.L;g.fillRect(.1*u,-.12*u,.035*u,.18*u);
  g.fillStyle=COR.b;g.beginPath();g.moveTo(.0*u,-.14*u);g.lineTo(.22*u,-.14*u);g.lineTo(.22*u,-.0*u);g.lineTo(.0*u,-.06*u);g.fill();g.restore();
  g.strokeStyle=COR.L;g.lineWidth=CT*.8;g.beginPath();g.ellipse(.1*u,-.03*u,.08*u,.07*u,0,0,6.283);g.stroke();
  g.beginPath();g.moveTo(.02*u,-.07*u);g.lineTo(.18*u,-.0*u);g.stroke();
  elip(g,.25*u,.02*u,.034*u,.026*u,COR.o);
  g.strokeStyle=COR.bigode;g.lineWidth=Math.max(1,.012*u);g.beginPath();for(const dy of[-.01,.04]){g.moveTo(.2*u,(.06+dy)*u);g.lineTo(.42*u,(.04+dy*2)*u)}g.stroke();
  g.restore();g.restore()}

/* gato sentado, de frente */
function frente(g,u,p){const{blink=0,orelha=0,rabo:rb=0,tilt=0}=p;CT=Math.max(1.5,.055*u);
  rabo(g,u,.26*u,-.1*u,[.78*u,-.06*u,.84*u,-.52*u,.56*u+rb*.05*u,-.66*u],.13*u);
  elip(g,0,-.34*u,.36*u,.36*u,COR.b);elip(g,0,-.26*u,.17*u,.24*u,COR.c,0,true);
  elip(g,-.13*u,-.06*u,.11*u,.075*u,COR.b);elip(g,.13*u,-.06*u,.11*u,.075*u,COR.b);
  g.strokeStyle=COR.L;g.lineWidth=CT*.7;g.lineCap='round';for(const s of[-1,1]){g.beginPath();g.moveTo(s*.13*u,-.1*u);g.lineTo(s*.13*u,-.03*u);g.stroke()}
  g.save();g.translate(0,-.66*u);g.rotate(tilt);g.translate(0,.66*u);g.translate(0,-.88*u);
  g.save();g.translate(-.2*u,-.2*u);g.rotate(-orelha*.3);tri(g,[-.12*u,.12*u],[-.08*u,-.24*u],[.12*u,.04*u],COR.b);tri(g,[-.06*u,.06*u],[-.05*u,-.14*u],[.07*u,.03*u],COR.o,true);g.restore();
  g.save();g.translate(.2*u,-.2*u);tri(g,[.12*u,.12*u],[.08*u,-.24*u],[-.12*u,.04*u],COR.b);tri(g,[.06*u,.06*u],[.05*u,-.14*u],[-.07*u,.03*u],COR.o,true);g.restore();
  elip(g,0,0,.31*u,.27*u,COR.b);
  const aberto=1-blink;
  for(const s of[-1,1]){const ex=s*.13*u,ey=-.02*u;
    if(aberto>.3){g.save();g.beginPath();g.ellipse(ex,ey,.1*u,.095*u*aberto,0,0,6.283);g.clip();g.fillStyle=COR.olho;g.fillRect(ex-.12*u,ey-.12*u,.24*u,.24*u);
      g.fillStyle=COR.L;g.fillRect(ex-.02*u,ey-.12*u,.04*u,.24*u);
      /* pálpebra inclinada para o centro: dá o olhar bravo */
      g.fillStyle=COR.b;g.beginPath();g.moveTo(ex-s*.12*u,ey-.12*u);g.lineTo(ex+s*.12*u,ey-.12*u);g.lineTo(ex+s*.12*u,ey-.02*u);g.lineTo(ex-s*.12*u,ey-.07*u);g.closePath();g.fill();g.restore();
      g.strokeStyle=COR.L;g.lineWidth=CT*.8;g.beginPath();g.ellipse(ex,ey,.1*u,.095*u*aberto,0,0,6.283);g.stroke();
      g.lineWidth=CT*1.1;g.lineCap='round';g.beginPath();g.moveTo(ex-s*.11*u,ey-.07*u);g.lineTo(ex+s*.11*u,ey-.02*u);g.stroke()}
    else{g.strokeStyle=COR.L;g.lineWidth=CT;g.lineCap='round';g.beginPath();g.moveTo(ex-.07*u,ey+.01*u);g.lineTo(ex+.07*u,ey+.01*u);g.stroke()}}
  tri(g,[-.04*u,.07*u],[.04*u,.07*u],[0,.115*u],COR.o);
  g.strokeStyle=COR.L;g.lineWidth=Math.max(1,.018*u);g.lineCap='round';g.beginPath();g.moveTo(0,.115*u);g.lineTo(0,.14*u);g.moveTo(0,.14*u);g.quadraticCurveTo(-.03*u,.18*u,-.07*u,.15*u);g.moveTo(0,.14*u);g.quadraticCurveTo(.03*u,.18*u,.07*u,.15*u);g.stroke();
  g.strokeStyle=COR.bigode;g.lineWidth=Math.max(1,.012*u);g.beginPath();
  for(const s of[-1,1])for(const dy of[.07,.12]){g.moveTo(s*.17*u,dy*u);g.lineTo(s*.43*u,(dy-.04+(dy-.07)*1.2)*u)}g.stroke();
  g.restore()}

/* ---- cachorro com gorro de Natal (aparece de 1/12 a 6/1, no lugar do gato) ---- */
const CD={p:'#c98a4b',d:'#9a6531',c:'#f3dcb4',n:'#1a1411',o:'#7a4a22',l:'#e8808c',ve:'#c8102e',br:'#ffffff'};
function gorroLado(g,u){g.fillStyle=CD.ve;g.strokeStyle=COR.L;g.lineWidth=CT;g.lineJoin='round';g.beginPath();g.moveTo(-.22*u,-.1*u);g.lineTo(.14*u,-.17*u);g.quadraticCurveTo(.12*u,-.5*u,-.12*u,-.5*u);g.quadraticCurveTo(-.36*u,-.5*u,-.5*u,-.3*u);g.quadraticCurveTo(-.3*u,-.3*u,-.22*u,-.1*u);g.closePath();g.fill();g.stroke();
  elip(g,-.04*u,-.14*u,.2*u,.055*u,CD.br,-.18);elip(g,-.5*u,-.28*u,.065*u,.065*u,CD.br)}
function ladoC(g,u,p){const{fase=0,tilt=0,ar=0,sq=1,rabo:rb=0}=p;CT=Math.max(1.4,.05*u);
  g.save();g.scale(1/sq,sq);g.translate(0,-.6*u);g.rotate(tilt);g.translate(0,.6*u);
  g.lineCap='round';for(const[cor,l]of[[COR.L,.15*u+CT*1.8],[CD.p,.15*u]]){g.strokeStyle=cor;g.lineWidth=l;g.beginPath();g.moveTo(-.56*u,-.7*u);g.quadraticCurveTo(-.8*u,-.74*u,-.84*u+rb*.1*u,-1.02*u);g.stroke()}
  const pe=(hx,off,cor,pata,frente)=>{const f=fase+off,hy=-.42*u,andar=[hx+Math.sin(f)*.2*u,-.03*u-Math.max(0,Math.cos(f))*.12*u],voo=[hx+(frente?.38:-.36)*u,frente?-.42*u:-.38*u],x=lerp(andar[0],voo[0],ar),y=lerp(andar[1],voo[1],ar);
    perna(g,hx,hy,x,y,.15*u,cor);elip(g,x+.03*u,y,.095*u,.055*u,pata)};
  pe(-.4*u,Math.PI,CD.d,CD.o,false);pe(.4*u,0,CD.d,CD.o,true);
  elip(g,0,-.6*u,.62*u,.3*u,CD.p);elip(g,.06*u,-.4*u,.42*u,.08*u,CD.c,0,true);
  pe(-.34*u,0,CD.p,CD.c,false);pe(.42*u,Math.PI,CD.p,CD.c,true);
  g.save();g.translate(.66*u,-.9*u);
  elip(g,0,0,.25*u,.22*u,CD.p);elip(g,.2*u,.06*u,.17*u,.1*u,CD.c);elip(g,.34*u,.02*u,.046*u,.036*u,CD.n);
  g.strokeStyle=COR.L;g.lineWidth=CT*.7;g.beginPath();g.moveTo(.33*u,.1*u);g.quadraticCurveTo(.24*u,.14*u,.16*u,.1*u);g.stroke();
  elip(g,.25*u,.14*u,.03*u,.05*u+Math.max(0,rb)*.02*u,CD.l);
  elip(g,.09*u,-.05*u,.04*u,.045*u,CD.n,0,true);elip(g,.1*u,-.065*u,.012*u,.012*u,'#fff',0,true);
  g.save();g.translate(-.05*u,-.08*u);g.rotate(.3+ar*-.4+Math.sin(fase)*.05);elip(g,-.02*u,.13*u,.09*u,.2*u,CD.o);g.restore();
  gorroLado(g,u);
  g.restore();g.restore()}
function gorroFrente(g,u){g.fillStyle=CD.ve;g.strokeStyle=COR.L;g.lineWidth=CT;g.lineJoin='round';g.beginPath();g.moveTo(-.27*u,-.2*u);g.bezierCurveTo(-.27*u,-.5*u,-.1*u,-.7*u,.12*u,-.66*u);g.bezierCurveTo(.3*u,-.63*u,.42*u,-.5*u,.4*u,-.38*u);g.bezierCurveTo(.3*u,-.5*u,.2*u,-.42*u,.27*u,-.2*u);g.closePath();g.fill();g.stroke();
  elip(g,0,-.2*u,.3*u,.06*u,CD.br);elip(g,.4*u,-.38*u,.075*u,.075*u,CD.br)}
function frenteC(g,u,p){const{blink=0,orelha=0,rabo:rb=0,tilt=0}=p;CT=Math.max(1.5,.055*u);
  g.lineCap='round';for(const[cor,l]of[[COR.L,.15*u+CT*1.8],[CD.p,.15*u]]){g.strokeStyle=cor;g.lineWidth=l;g.beginPath();g.moveTo(.3*u,-.1*u);g.quadraticCurveTo(.62*u,-.1*u,.66*u+rb*.14*u,-.42*u);g.stroke()}
  elip(g,0,-.34*u,.36*u,.36*u,CD.p);elip(g,0,-.26*u,.17*u,.25*u,CD.c,0,true);
  elip(g,-.13*u,-.06*u,.11*u,.075*u,CD.c);elip(g,.13*u,-.06*u,.11*u,.075*u,CD.c);
  g.strokeStyle=COR.L;g.lineWidth=CT*.7;for(const s of[-1,1]){g.beginPath();g.moveTo(s*.13*u,-.1*u);g.lineTo(s*.13*u,-.03*u);g.stroke()}
  g.save();g.translate(0,-.66*u);g.rotate(tilt);g.translate(0,.66*u);g.translate(0,-.88*u);
  for(const s of[-1,1]){g.save();g.translate(s*.31*u,-.02*u);g.rotate(s*(.3+(s>0?orelha*.3:0)));elip(g,0,.1*u,.12*u,.22*u,CD.o);g.restore()}
  elip(g,0,0,.3*u,.26*u,CD.p);elip(g,0,.1*u,.16*u,.12*u,CD.c);elip(g,0,.04*u,.05*u,.037*u,CD.n);
  g.strokeStyle=COR.L;g.lineWidth=Math.max(1,.012*u);g.beginPath();g.moveTo(0,.07*u);g.lineTo(0,.13*u);g.moveTo(0,.13*u);g.quadraticCurveTo(-.05*u,.19*u,-.1*u,.15*u);g.moveTo(0,.13*u);g.quadraticCurveTo(.05*u,.19*u,.1*u,.15*u);g.stroke();
  elip(g,0,.2*u,.04*u,.05*u+Math.max(0,rb)*.015*u,CD.l);
  const aberto=1-blink;for(const s of[-1,1]){const ex=s*.12*u,ey=-.04*u;if(aberto>.3){elip(g,ex,ey,.05*u,.055*u*aberto,CD.n,0,true);elip(g,ex+.012*u,ey-.018*u,.014*u,.014*u,'#fff',0,true)}else{g.strokeStyle=COR.L;g.lineWidth=CT;g.beginPath();g.moveTo(ex-.06*u,ey);g.lineTo(ex+.06*u,ey);g.stroke()}}
  gorroFrente(g,u);
  g.restore()}
const natal=(()=>{const d=new Date(),m=d.getMonth(),dia=d.getDate();return m===11||(m===0&&dia<=6)})();
const LADO=natal?ladoC:lado,FRENTE=natal?frenteC:frente;

function monta(cv){
  const ctx=cv.getContext('2d');let W=0,H=0,dpr=1,u=40,chao=0,plano=[],total=1,corre=false,ultimo=0,t0=performance.now(),desvio=0;
  function planeja(){const v=u*1.5,x0=-u,xj=W*.32,dj=2.4*u,xs=Math.max(W*.74,xj+dj+u),x1=W+u;plano=[];let a=0;const add=(tipo,d,ex)=>{plano.push({tipo,a,b:a+Math.max(.2,d),...ex});a+=Math.max(.2,d)};
    add('anda',(xj-x0)/v,{x0,x1:xj});add('pula',1.05,{x0:xj,x1:xj+dj});add('anda',(xs-xj-dj)/v,{x0:xj+dj,x1:xs});add('vira',.6,{x:xs,para:'frente'});add('senta',9,{x:xs});add('vira',.6,{x:xs,para:'lado'});add('anda',(x1-xs)/v,{x0:xs,x1});add('pausa',2.5,{});total=a}
  function medir(){const p=cv.parentElement;if(!p||!p.clientWidth||!p.clientHeight)return false;const w=p.clientWidth,h=p.clientHeight,d=Math.min(devicePixelRatio||1,2);if(w===W&&h===H&&d===dpr)return true;W=w;H=h;dpr=d;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);u=clamp(H*.5,26,54);chao=H-6;planeja();return true}
  function quadro(t){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);const c=((t%total)+total)%total,s=plano.find(z=>c>=z.a&&c<z.b);if(!s||s.tipo==='pausa')return;const k=(c-s.a)/(s.b-s.a);
    const sombra=x=>{ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(x,chao+1,u*.6,u*.07,0,0,6.283);ctx.fill()};
    const poe=(x,y,fn)=>{ctx.save();ctx.translate(x,y);fn();ctx.restore()};
    if(s.tipo==='anda'){const x=lerp(s.x0,s.x1,k);sombra(x);poe(x,chao,()=>LADO(ctx,u,{fase:c*9,rabo:Math.sin(c*3)}))}
    else if(s.tipo==='pula'){let x=s.x0,y=0,sq=1,tilt=0,ar=0;if(k<.22){sq=lerp(1,.78,k/.22)}else if(k<.72){const f=(k-.22)/.5;x=lerp(s.x0,s.x1,f);y=-4*u*.5*f*(1-f);tilt=-(1-2*f)*.5;ar=1;sq=lerp(1.1,1,f)}else{x=s.x1;sq=lerp(.8,1,(k-.72)/.28)}
      sombra(x);poe(x,chao+y,()=>LADO(ctx,u,{fase:0,tilt,ar,sq,rabo:Math.sin(c*6)}))}
    else if(s.tipo==='vira'){const f=s.para==='frente'?k:1-k,x=s.x;sombra(x);poe(x,chao,()=>{if(f<.5){ctx.scale(Math.max(.05,1-f*2),1);LADO(ctx,u,{fase:0,rabo:Math.sin(c*3)})}else{ctx.scale(Math.max(.05,(f-.5)*2),1);FRENTE(ctx,u,{rabo:Math.sin(c*3)})}})}
    else if(s.tipo==='senta'){const tt=c-s.a,bl=(tt%3.6)<.16?Math.sin((tt%3.6)/.16*Math.PI):0,or=(tt%5.3)<.3?Math.sin((tt%5.3)/.3*Math.PI):0;sombra(s.x);poe(s.x,chao,()=>FRENTE(ctx,u,{blink:bl,orelha:or,rabo:Math.sin(tt*1.8),tilt:Math.sin(tt*.7)*.06}))}}
  function laco(agora){if(!corre)return;requestAnimationFrame(laco);if(agora-ultimo<33)return;ultimo=agora;if(document.hidden||!medir())return;quadro((agora-t0)/1000+desvio)}
  const ro=new ResizeObserver(()=>{if(medir())quadro((performance.now()-t0)/1000+desvio)});ro.observe(cv.parentElement);
  window.__gatoPlano=()=>plano;window.__gatoVa=t=>{desvio=t-(performance.now()-t0)/1000;if(medir())quadro(t)};
  if(medir()){if(reduz.matches){const z=plano.find(q=>q.tipo==='senta');quadro(z?z.a+.5:0)}else{corre=true;ultimo=performance.now();requestAnimationFrame(laco)}}
  return()=>{corre=false;ro.disconnect()}}
window.montaGato=monta;
})();
