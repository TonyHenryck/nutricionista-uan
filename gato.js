/* Bichinho do cabeçalho da Maternidade: um gatinho ou um cachorrinho (sorteado a cada visita) faz todas as
   animações do pacote na tela, uma depois da outra: entra andando, para, anda, corre, pula, desliza,
   se machuca, cai, fica deitado, levanta, senta de frente e sai correndo. Depois recomeça.
   Ao clicar nele, mia ou late. Imagens: img/gato.webp e img/cachorro.webp (folhas de sprites, uma linha por animação:
   idle, walk, jump, run, slide, hurt, fall, dead). Sons: sons/miau.ogg e sons/au.ogg (AHTu20). */
(()=>{
const reduz=matchMedia('(prefers-reduced-motion:reduce)');
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* cat e dog: pacote com todas as animações. pup: filhote feito pela equipe (só parado e andando, para os dois lados). */
const CFG={
 cat:{img:'img/gato.webp',som:'sons/miau.ogg',FW:146,FH:128,chao:.985,larg:146/128,SEQ:{idle:[0,10,8],walk:[1,10,11],jump:[2,8,8],run:[3,8,14],slide:[4,10,10],hurt:[5,10,10],fall:[6,8,10],dead:[7,10,10]}},
 dog:{img:'img/cachorro.webp',som:'sons/au.ogg',FW:146,FH:128,chao:.985,larg:146/128,SEQ:{idle:[0,10,8],walk:[1,10,11],jump:[2,8,8],run:[3,8,14],slide:[4,10,10],hurt:[5,10,10],fall:[6,8,10],dead:[7,10,10]}},
 pup:{img:'img/filhote.webp',som:'sons/filhote.ogg',FW:128,FH:128,chao:.9375,larg:1,mistura:true,SEQ:{idle:[0,4,5],walk:[1,4,7],esq:[2,4,7]}}};
/* Fixo no filhote. Para voltar ao sorteio ou usar o gato/cachorro, troque por 'cat', 'dog' ou sorteie entre as chaves de CFG. */
const bicho='pup';
const C=CFG[bicho],FW=C.FW,FH=C.FH,SEQ=C.SEQ;
const img=new Image();let pronta=false;img.onload=()=>{pronta=true};img.src=C.img;
let som=null;const toca=()=>{try{if(!som){som=new Audio(C.som);som.volume=.6}som.currentTime=0;som.play().catch(()=>{})}catch{}};

function monta(cv){
  const ctx=cv.getContext('2d');let W=0,H=0,dpr=1,sh=80,sw=90,chao=0,plano=[],total=1,corre=false,ultimo=0,t0=performance.now(),desvio=0,ax=-999,pulo=0;
  /* modo: 'loop' repete pelo tempo; 'uma' percorre os quadros uma vez; 'volta' percorre ao contrário (levantar) */
  function planeja(){if(bicho==='pup')return planejaPup();const v=sh*.95,x0=-sw,p1=W*.34,p2=W*.46,p3=W*.58,dj=Math.min(sh*1.6,W*.12),ds=Math.min(sh*1.1,W*.08),xf=p3+dj+ds,x1=W+sw;plano=[];let a=0;
    const add=(nome,d,modo,ex)=>{plano.push({nome,modo,a,b:a+Math.max(.2,d),...ex});a+=Math.max(.2,d)};
    add('walk',(p1-x0)/v,'loop',{x0,x1:p1});add('idle',2.8,'loop',{x0:p1,x1:p1});add('walk',(p2-p1)/v,'loop',{x0:p1,x1:p2});
    add('run',(p3-p2)/(v*2),'loop',{x0:p2,x1:p3});add('jump',1,'uma',{x0:p3,x1:p3+dj});add('slide',1,'uma',{x0:p3+dj,x1:xf});
    add('hurt',1.1,'uma',{x0:xf,x1:xf});add('fall',.9,'uma',{x0:xf,x1:xf});add('dead',1.6,'uma',{x0:xf,x1:xf});add('dead',1,'volta',{x0:xf,x1:xf});
    add('idle',2.6,'loop',{x0:xf,x1:xf});add('run',(x1-xf)/(v*2),'loop',{x0:xf,x1});add('pausa',2,'loop',{});total=a}
  function planejaPup(){const v=sh*.7,x0=-sw,p1=W*.34,p2=W*.50,p3=W*.72,x1=W+sw;plano=[];let a=0;
    const add=(nome,d,modo,ex)=>{plano.push({nome,modo,a,b:a+Math.max(.2,d),...ex});a+=Math.max(.2,d)};
    add('walk',(p1-x0)/v,'loop',{x0,x1:p1});add('idle',3,'loop',{x0:p1,x1:p1});add('walk',(p2-p1)/v,'loop',{x0:p1,x1:p2});add('idle',2.5,'loop',{x0:p2,x1:p2});
    add('walk',(p3-p2)/v,'loop',{x0:p2,x1:p3});add('idle',3.5,'loop',{x0:p3,x1:p3});add('esq',(p3-x0)/v,'loop',{x0:p3,x1:x0});add('pausa',2,'loop',{});total=a}
  function medir(){const p=cv.parentElement;if(!p||!p.clientWidth||!p.clientHeight)return false;const w=p.clientWidth,h=p.clientHeight,d=Math.min(devicePixelRatio||1,2);if(w===W&&h===H&&d===dpr)return true;W=w;H=h;dpr=d;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);sh=clamp(H*.92,56,112);sw=sh*C.larg;chao=H-1;planeja();return true}
  function quadro(t){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);ax=-999;if(!pronta)return;const c=((t%total)+total)%total,s=plano.find(z=>c>=z.a&&c<z.b);if(!s||s.nome==='pausa')return;
    const k=(c-s.a)/(s.b-s.a),[r,n,fps]=SEQ[s.nome];let i=s.modo==='loop'?Math.floor((c-s.a)*fps)%n:s.modo==='uma'?Math.min(n-1,Math.floor(k*n)):Math.max(0,n-1-Math.floor(k*n));
    const x=lerp(s.x0,s.x1,s.modo==='loop'&&s.nome==='idle'?0:k),y=pulo>0?-Math.sin((1-pulo)*Math.PI)*sh*.22:0;
    ax=x;ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x,chao-2,sw*.34,sh*.035,0,0,6.283);ctx.fill();
    const dx=x-sw/2,dy=chao-sh*C.chao+y;ctx.drawImage(img,i*FW,r*FH,FW,FH,dx,dy,sw,sh);
    if(C.mistura&&s.modo==='loop'){const f=(c-s.a)*fps,a=f-Math.floor(f);if(a>.02){ctx.globalAlpha=a;ctx.drawImage(img,((i+1)%n)*FW,r*FH,FW,FH,dx,dy,sw,sh);ctx.globalAlpha=1}}}
  function laco(agora){if(!corre)return;requestAnimationFrame(laco);const dt=Math.min(.1,(agora-ultimo)/1000);if(agora-ultimo<33)return;ultimo=agora;if(pulo>0)pulo=Math.max(0,pulo-dt/.45);if(document.hidden||!medir())return;quadro((agora-t0)/1000+desvio)}
  const alvo=cv.parentElement;
  const dentro=e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;return Math.abs(x-ax)<sw*.4&&y>H-sh&&y<=H};
  const clique=e=>{if(dentro(e)){toca();pulo=1;if(reduz.matches)quadro((performance.now()-t0)/1000+desvio)}};
  const move=e=>{alvo.style.cursor=dentro(e)?'pointer':''};
  alvo.addEventListener('click',clique);alvo.addEventListener('pointermove',move);
  const ro=new ResizeObserver(()=>{if(medir())quadro((performance.now()-t0)/1000+desvio)});ro.observe(alvo);
  img.addEventListener('load',()=>{if(medir())quadro((performance.now()-t0)/1000+desvio)});
  window.__gatoPlano=()=>plano;window.__gatoVa=t=>{desvio=t-(performance.now()-t0)/1000;if(medir())quadro(t)};window.__gatoBicho=bicho;
  if(medir()){if(reduz.matches){const z=plano.find(q=>q.nome==='idle');const f=()=>quadro(z?z.a+.5:0);pronta?f():img.addEventListener('load',f)}else{corre=true;ultimo=performance.now();requestAnimationFrame(laco)}}
  return()=>{corre=false;ro.disconnect();alvo.removeEventListener('click',clique);alvo.removeEventListener('pointermove',move)}}
window.montaGato=monta;
})();
