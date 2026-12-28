/* Bichinho do cabeçalho da Maternidade: um gatinho ou um cachorrinho (sorteado a cada visita) passa andando,
   pula, senta de frente por alguns segundos e sai correndo. Ao clicar nele, mia ou late.
   Imagens: folha de sprites img/bichos.webp (linhas: gato, cachorro e cachorro de gorro de Natal; cada um com idle/walk/jump/run).
   Sons: sons/miau.ogg e sons/au.ogg (Animals & Creatures Free 40, AHTu20). */
(()=>{
const reduz=matchMedia('(prefers-reduced-motion:reduce)');
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const FW=146,BH=128,FH=150,SEQ={idle:[0,10,8],walk:[1,10,11],jump:[2,8,8],run:[3,8,14]};
let bicho='';try{bicho=sessionStorage.getItem('mapa-bicho')||''}catch{}
if(bicho!=='cat'&&bicho!=='dog'){bicho=Math.random()<.5?'cat':'dog';try{sessionStorage.setItem('mapa-bicho',bicho)}catch{}}
const natal=(()=>{const d=new Date(),m=d.getMonth();return m===11||(m===0&&d.getDate()<=6)})();
const base=bicho==='dog'?(natal?8:4):0; /* linhas 8-11: cachorro com gorro de Natal (1 de dezembro a 6 de janeiro) */
const img=new Image();let pronta=false;img.onload=()=>{pronta=true};img.src='img/bichos.webp';
let som=null;const toca=()=>{try{if(!som){som=new Audio(bicho==='dog'?'sons/au.ogg':'sons/miau.ogg');som.volume=.6}som.currentTime=0;som.play().catch(()=>{})}catch{}};

function monta(cv){
  const ctx=cv.getContext('2d');let W=0,H=0,dpr=1,sh=80,sw=90,chao=0,plano=[],total=1,corre=false,ultimo=0,t0=performance.now(),desvio=0,ax=-999,pulo=0;
  function planeja(){const v=sh*.95,x0=-sw,xj=W*.32,dj=sh*1.6,xs=Math.max(W*.74,xj+dj+sw),x1=W+sw;plano=[];let a=0;const add=(tipo,d,ex)=>{plano.push({tipo,a,b:a+Math.max(.2,d),...ex});a+=Math.max(.2,d)};
    add('anda',(xj-x0)/v,{x0,x1:xj});add('pula',.95,{x0:xj,x1:xj+dj});add('anda',(xs-xj-dj)/v,{x0:xj+dj,x1:xs});add('senta',9,{x:xs});add('corre',(x1-xs)/(v*2),{x0:xs,x1});add('pausa',2.5,{});total=a}
  function medir(){const p=cv.parentElement;if(!p||!p.clientWidth||!p.clientHeight)return false;const w=p.clientWidth,h=p.clientHeight,d=Math.min(devicePixelRatio||1,2);if(w===W&&h===H&&d===dpr)return true;W=w;H=h;dpr=d;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);sh=clamp(H*.92,56,112);sw=sh*FW/BH;chao=H-1;planeja();return true}
  function frame(nome,t,loopT){const[r,n,fps]=SEQ[nome];const i=loopT===undefined?Math.floor(t*fps)%n:Math.min(n-1,Math.floor(loopT*n));return[i*FW,(base+r)*FH]}
  function quadro(t){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);ax=-999;if(!pronta)return;const c=((t%total)+total)%total,s=plano.find(z=>c>=z.a&&c<z.b);if(!s||s.tipo==='pausa')return;const k=(c-s.a)/(s.b-s.a);
    let x,nome,fr,y=0;
    if(s.tipo==='anda'){x=lerp(s.x0,s.x1,k);nome='walk';fr=frame(nome,c)}
    else if(s.tipo==='corre'){x=lerp(s.x0,s.x1,k);nome='run';fr=frame(nome,c)}
    else if(s.tipo==='pula'){x=lerp(s.x0,s.x1,k);nome='jump';fr=frame(nome,c,k)}
    else{x=s.x;nome='idle';fr=frame(nome,c-s.a)}
    if(pulo>0){const q=1-pulo;y=-Math.sin(q*Math.PI)*sh*.22}
    ax=x;ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x,chao-2,sw*.34,sh*.035,0,0,6.283);ctx.fill();
    const k2=sh/BH;ctx.drawImage(img,fr[0],fr[1],FW,FH,x-sw/2,chao+BH*.015*k2-FH*k2+y,sw,FH*k2)}
  function laco(agora){if(!corre)return;requestAnimationFrame(laco);const dt=Math.min(.1,(agora-ultimo)/1000);if(agora-ultimo<33)return;ultimo=agora;if(pulo>0)pulo=Math.max(0,pulo-dt/.45);if(document.hidden||!medir())return;quadro((agora-t0)/1000+desvio)}
  const alvo=cv.parentElement;
  const dentro=e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;return Math.abs(x-ax)<sw*.4&&y>H-sh&&y<=H};
  const clique=e=>{if(dentro(e)){toca();pulo=1;if(reduz.matches)quadro((performance.now()-t0)/1000+desvio)}};
  const move=e=>{alvo.style.cursor=dentro(e)?'pointer':''};
  alvo.addEventListener('click',clique);alvo.addEventListener('pointermove',move);
  const ro=new ResizeObserver(()=>{if(medir())quadro((performance.now()-t0)/1000+desvio)});ro.observe(alvo);
  img.addEventListener('load',()=>{if(medir())quadro((performance.now()-t0)/1000+desvio)});
  window.__gatoPlano=()=>plano;window.__gatoVa=t=>{desvio=t-(performance.now()-t0)/1000;if(medir())quadro(t)};window.__gatoBicho=bicho;
  if(medir()){if(reduz.matches){const z=plano.find(q=>q.tipo==='senta');const f=()=>quadro(z?z.a+.5:0);pronta?f():img.addEventListener('load',f)}else{corre=true;ultimo=performance.now();requestAnimationFrame(laco)}}
  return()=>{corre=false;ro.disconnect();alvo.removeEventListener('click',clique);alvo.removeEventListener('pointermove',move)}}
window.montaGato=monta;
})();
