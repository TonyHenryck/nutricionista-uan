/* Escolha da área de trabalho, depois do login.
   Cada card tem uma cena desenhada em canvas: UPA (campo de flores, de jardim.js) e Maternidade
   (caminho de cerejeiras com pétalas ao vento). Sem imagens nem vídeos: nada para baixar. */
(()=>{
const KEY='mapa-area';
const AREAS=[
  {id:'upa',nome:'UPA',sub:'Mapa de dietas',ativa:true},
  {id:'mat',nome:'MATERNIDADE',sub:'Mapa de dietas',ativa:true},
  {id:'cmp',nome:'COMPRAS',sub:'Planejar compras',ativa:false},
  {id:'dia',nome:'DIÁRIAS',sub:'Substituições e WhatsApp',ativa:false}
];
const reduz=matchMedia('(prefers-reduced-motion:reduce)');
const mulberry=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const lerp=(a,b,t)=>a+(b-a)*t;

/* ---------- cena: caminho de cerejeiras ---------- */
const PETALAS=[['#fff1f6','#f7a1c0'],['#ffe0ec','#f48fb5'],['#ffffff','#f9b6cd'],['#ffd3e3','#ef7aa5']];
const spritesPetala=PETALAS.map(([a,b])=>{const S=48,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');g.translate(S/2,S/2);
  const gr=g.createLinearGradient(0,15,0,-15);gr.addColorStop(0,b);gr.addColorStop(1,a);g.fillStyle=gr;g.beginPath();g.moveTo(0,15);
  g.bezierCurveTo(-14,7,-16,-8,-6,-15);g.quadraticCurveTo(-2,-16,0,-10);g.quadraticCurveTo(2,-16,6,-15);g.bezierCurveTo(16,-8,14,7,0,15);g.fill();return c});
const ROSAS=['#f7c6d9','#f3a6c3','#fbd9e6','#ee8fb5','#fff0f5','#f9b6cd'];

function cenaSakura(cv){
  const ctx=cv.getContext('2d');let W=0,H=0,dpr=1,bg=null,vivo=[],ps=[],corre=false,ultimo=0,t0=performance.now(),parar=false;
  const copa=(g,x,y,rx,ry,n,r0,R,alfa)=>{const out=[];for(let i=0;i<n;i++){const a=R()*6.283,d=Math.sqrt(R());const c={x:x+Math.cos(a)*rx*d,y:y+Math.sin(a)*ry*d,r:r0*(.6+R()*.8),c:ROSAS[(R()*ROSAS.length)|0],a:alfa*(.65+R()*.35),f:R()*6.28};out.push(c)}return out};
  const bola=(g,c,dx=0,dy=0)=>{g.globalAlpha=c.a;g.fillStyle=c.c;g.beginPath();g.arc(c.x+dx,c.y+dy,c.r,0,6.283);g.fill()};
  function monta(){
    bg=document.createElement('canvas');bg.width=W*dpr;bg.height=H*dpr;const g=bg.getContext('2d');g.scale(dpr,dpr);const R=mulberry(21),vx=W*.5,vy=H*.5;vivo=[];
    const ceu=g.createLinearGradient(0,0,0,H*.55);ceu.addColorStop(0,'#f1bfd5');ceu.addColorStop(.6,'#fbe3ec');ceu.addColorStop(1,'#fdf1f4');g.fillStyle=ceu;g.fillRect(0,0,W,H);
    const gl=g.createRadialGradient(vx,H*.44,0,vx,H*.44,H*.55);gl.addColorStop(0,'rgba(255,252,250,.95)');gl.addColorStop(1,'rgba(255,252,250,0)');g.fillStyle=gl;g.fillRect(0,0,W,H);
    /* neblina rosada ao fundo e lago */
    for(const c of copa(g,vx,H*.42,W*.5,H*.1,60,W*.04,R,.5))bola(g,c);g.globalAlpha=1;
    g.fillStyle='rgba(222,214,226,.8)';g.beginPath();g.ellipse(W*.78,H*.58,W*.3,H*.07,0,0,6.283);g.fill();
    /* chão de grama e caminho */
    const gr=g.createLinearGradient(0,H*.5,0,H);gr.addColorStop(0,'#86a46a');gr.addColorStop(1,'#4b6b3e');g.fillStyle=gr;g.fillRect(0,H*.5,W,H*.5);
    const cam=g.createLinearGradient(0,H*.5,0,H);cam.addColorStop(0,'#e3c0ca');cam.addColorStop(1,'#cfa3b1');g.fillStyle=cam;g.beginPath();g.moveTo(W*.1,H);g.lineTo(W*.9,H);g.lineTo(W*.535,H*.5);g.lineTo(W*.465,H*.5);g.closePath();g.fill();
    for(let i=0;i<260;i++){const t=Math.pow(R(),1.6),y=lerp(H*.5,H,t),half=lerp(W*.035,W*.4,t),x=vx+(R()*2-1)*half,s=lerp(1.2,7,t);g.globalAlpha=.55;g.fillStyle=R()<.5?'#fff0f5':'#f4a6c1';g.beginPath();g.ellipse(x,y,s,s*.5,R()*3,0,6.283);g.fill()}g.globalAlpha=1;
    /* postes com corrente */
    const postes=[];for(const lado of[-1,1])for(let k=0;k<9;k++){const t=Math.pow((k+1)/10,.85),y=lerp(H*.52,H*1.0,t),x=vx+lado*lerp(W*.045,W*.4,t),h=lerp(H*.014,H*.15,t),w=lerp(W*.003,W*.016,t);postes.push({lado,x,y,h,w})}
    for(const lado of[-1,1]){const L=postes.filter(p=>p.lado===lado);g.strokeStyle='rgba(235,225,230,.75)';g.lineWidth=1.5;for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1];g.beginPath();g.moveTo(a.x,a.y-a.h*.8);g.quadraticCurveTo((a.x+b.x)/2,(a.y+b.y)/2-a.h*.4,b.x,b.y-b.h*.8);g.stroke()}}
    for(const p of postes){g.fillStyle='#231f24';g.fillRect(p.x-p.w/2,p.y-p.h,p.w,p.h)}
    /* cerejeiras, de longe para perto */
    const arvores=[];for(let k=0;k<7;k++)for(const lado of[-1,1])arvores.push({k,lado,s:lerp(.12,1,Math.pow(k/6,1.5))});
    for(const a of arvores){const s=a.s,x=vx+a.lado*lerp(W*.09,W*.55,Math.pow(s,1.05)),by=lerp(H*.52,H*1.04,s),tw=lerp(W*.005,W*.045,s),th=lerp(H*.1,H*.6,s),
      cx=x-a.lado*lerp(W*.01,W*.1,s),cy=by-th*1.12,rx=lerp(W*.06,W*.27,s),ry=lerp(H*.05,H*.2,s);
      const tr=g.createLinearGradient(x-tw,0,x+tw,0);tr.addColorStop(0,'#2e2226');tr.addColorStop(1,'#5b4549');g.fillStyle=tr;g.beginPath();g.moveTo(x-tw,by);g.quadraticCurveTo(x-tw*.5,by-th*.5,x-tw*.5,by-th*1.1);g.lineTo(x+tw*.5,by-th*1.1);g.quadraticCurveTo(x+tw*.5,by-th*.5,x+tw,by);g.closePath();g.fill();
      g.strokeStyle='#3a2b2f';g.lineCap='round';for(let b=0;b<3;b++){g.lineWidth=Math.max(1,tw*(.45-b*.1));g.beginPath();g.moveTo(x,by-th*(.8+b*.1));g.quadraticCurveTo(lerp(x,cx,.5),by-th*1.1-b*ry*.15,cx+(b-1)*rx*.45,cy);g.stroke()}
      const bolas=copa(g,cx,cy,rx,ry,Math.round(lerp(40,190,s)),lerp(W*.006,W*.03,s),R,.8);
      if(s>.55)bolas.forEach(c=>vivo.push(c));else{bolas.forEach(c=>bola(g,c));g.globalAlpha=1}}
    /* arco de flores fechando o alto do caminho */
    copa(g,vx,H*.03,W*.6,H*.12,150,W*.03,R,.85).forEach(c=>vivo.push(c));
    g.globalAlpha=1;
  }
  const nova=(ini)=>{const d=Math.random(),p={x:ini?Math.random()*W:Math.random()*W*.9-30,y:ini?Math.random()*H*.8:-20,d,s:lerp(6,22,d),v:(Math.random()*4)|0,rot:Math.random()*6.28,rv:(Math.random()-.5)*2.6,fl:Math.random()*6.28,fv:1.5+Math.random()*2,ph:Math.random()*6.28,
    cai:lerp(14,42,d),pe:.7+Math.random()*.6,chao:lerp(H*.6,H*.97,d),pous:false,t:0,dur:3+Math.random()*4,fade:1,sy:1};return p};
  function medir(){const p=cv.parentElement;if(!p||!p.clientWidth||!p.clientHeight)return false;const w=p.clientWidth,h=p.clientHeight,d=Math.min(devicePixelRatio||1,2);if(w===W&&h===H&&d===dpr)return true;W=w;H=h;dpr=d;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);monta();ps=Array.from({length:Math.max(18,Math.min(44,Math.round(W/12)))},()=>nova(true));return true}
  function quadro(t,dt){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.drawImage(bg,0,0,W,H);
    const raj=.6+.4*Math.sin(t*.45+1);
    for(const c of vivo){bola(ctx,c,Math.sin(t*.9+c.f)*raj*2.4,Math.cos(t*.7+c.f)*raj*1.4)}ctx.globalAlpha=1;
    const vento=44+30*Math.sin(t*.4)+16*Math.sin(t*1.3+2);
    for(const p of ps){if(dt){
        if(!p.pous){p.x+=(vento*p.pe*(.5+p.d)+Math.cos(t*1.1+p.ph)*9)*dt;p.y+=(p.cai+Math.sin(t*1.7+p.ph)*8)*dt;p.rot+=p.rv*dt;p.fl+=p.fv*dt;p.sy=Math.max(.25,Math.abs(Math.cos(p.fl)));if(p.y>=p.chao){p.pous=true;p.t=0;p.rv*=.4}else if(p.x>W+30)Object.assign(p,nova(false))}
        else{p.t+=dt;p.rv*=Math.max(0,1-dt*4);p.rot+=p.rv*dt;p.sy+=(.35-p.sy)*Math.min(1,dt*6);if(p.t>p.dur){p.fade-=dt/1.6;if(p.fade<=0)Object.assign(p,nova(false))}}}
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.scale(1,p.sy);ctx.globalAlpha=.95*p.fade;ctx.drawImage(spritesPetala[p.v],-p.s/2,-p.s/2,p.s,p.s);ctx.restore()}
  }
  function laco(agora){if(!corre)return;requestAnimationFrame(laco);if(agora-ultimo<33)return;const dt=Math.min((agora-ultimo)/1000,.1);ultimo=agora;if(document.hidden||!medir())return;quadro((agora-t0)/1000,dt)}
  const ro=new ResizeObserver(()=>{if(medir())quadro((performance.now()-t0)/1000,0)});ro.observe(cv.parentElement);
  if(medir()){quadro(0,0);if(!reduz.matches){corre=true;ultimo=performance.now();requestAnimationFrame(laco)}}
  return()=>{corre=false;ro.disconnect()};
}

/* ---------- cenas animadas por quadros: lago com cerejeiras (Maternidade) e campo florido (UPA). Folha 8x8 de quadros de 256 px, 70 ms cada. `reserva` desenha a cena antiga se a imagem não carregar ---------- */
function cenaQuadros(cv,src,reserva_){
  const ctx=cv.getContext('2d'),img=new Image(),FR=64,MS=70;let W=0,H=0,dpr=1,corre=false,ult=-1,ro=null,reserva=null,viva=true;const t0=performance.now();
  const medir=()=>{const p=cv.parentElement;if(!p||!p.clientWidth||!p.clientHeight)return false;const w=p.clientWidth,h=p.clientHeight,d=Math.min(devicePixelRatio||1,2);if(w===W&&h===H&&d===dpr)return true;W=w;H=h;dpr=d;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ult=-1;return true};
  const quadro=n=>{if(!img.complete||!img.naturalWidth)return;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    const e=Math.max(W,H)/256,vh=H/e,vw=W/e,sx=(256-vw)/2,sy=(256-vh)*.3;ctx.drawImage(img,(n%8)*256+sx,((n/8)|0)*256+sy,vw,vh,0,0,W,H)};
  const laco=agora=>{if(!corre)return;requestAnimationFrame(laco);if(document.hidden||!medir())return;const n=Math.floor((agora-t0)/MS)%FR;if(n!==ult){ult=n;quadro(n)}};
  img.onload=()=>{if(!viva)return;if(medir())quadro(0);if(!reduz.matches){corre=true;requestAnimationFrame(laco)}};
  img.onerror=()=>{if(viva)reserva=reserva_(cv)||(()=>{})};
  img.src=src;
  ro=new ResizeObserver(()=>{if(!reserva&&medir())quadro(Math.max(ult,0))});ro.observe(cv.parentElement);
  return()=>{viva=false;corre=false;ro.disconnect();reserva&&reserva()};
}

/* ---------- cena: feira (toldo, frutas e legumes, etiquetas de preço) ---------- */
function cenaFeira(cv){
  const ctx=cv.getContext('2d');let W=0,H=0,dpr=1,bg=null,tags=[],corre=false,ultimo=0,t0=performance.now();
  function monta(){bg=document.createElement('canvas');bg.width=W*dpr;bg.height=H*dpr;const g=bg.getContext('2d');g.scale(dpr,dpr);const R=mulberry(9);
    const f=g.createLinearGradient(0,0,0,H);f.addColorStop(0,'#fbe2b3');f.addColorStop(.55,'#f3bd7e');f.addColorStop(1,'#8a5a3e');g.fillStyle=f;g.fillRect(0,0,W,H);
    const n=Math.max(6,Math.round(W/46)),w=W/n;for(let i=0;i<n;i++){g.fillStyle=i%2?'#fff7ea':'#d9494a';g.beginPath();g.moveTo(i*w,0);g.lineTo((i+1)*w,0);g.lineTo((i+1)*w,H*.16);g.arc((i+.5)*w,H*.16,w/2,0,Math.PI);g.closePath();g.fill()}
    for(const y of[.66,.9]){g.fillStyle='#7a4a2f';g.fillRect(0,H*y,W,H*.05);g.fillStyle='#a3693f';g.fillRect(0,H*y,W,H*.014);g.fillStyle='#00000026';g.fillRect(0,H*y+H*.05,W,H*.02)}
    const tipos=[['#d8403a','#ff8a80'],['#f29a2e','#ffd28a'],['#f4d03f','#fff3a3'],['#6fae4a','#b5e08a'],['#e0533c','#ff9e8a'],['#8a3f8f','#d08ad6']];
    for(const[y,linhas]of[[.66,3],[.9,3]]){for(let l=linhas-1;l>=0;l--){const yy=H*y-l*H*.045-H*.02,r=Math.max(6,W*.018)*(1-l*.08);for(let x=-r;x<W+r;x+=r*1.55){const[c,h]=tipos[(R()*tipos.length)|0];g.fillStyle=c;g.beginPath();g.arc(x+(l%2)*r*.8,yy,r,0,6.283);g.fill();g.fillStyle=h;g.beginPath();g.arc(x+(l%2)*r*.8-r*.3,yy-r*.32,r*.28,0,6.283);g.fill()}}}
    const nt=Math.max(3,Math.round(W/150));tags=Array.from({length:nt},(_,i)=>({x:W*(.1+.8*(i+R()*.6)/nt),ph:R()*6.28,t:'R$ '+(1+(R()*9|0))+','+(['90','50','99','49','79'][(R()*5)|0])}))}
  function medir(){const p=cv.parentElement;if(!p||!p.clientWidth||!p.clientHeight)return false;const w=p.clientWidth,h=p.clientHeight,d=Math.min(devicePixelRatio||1,2);if(w===W&&h===H&&d===dpr)return true;W=w;H=h;dpr=d;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);monta();return true}
  function quadro(t){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.drawImage(bg,0,0,W,H);
    for(const g of tags){const a=Math.sin(t*1.6+g.ph)*.12,y=H*.2;ctx.save();ctx.translate(g.x,H*.16);ctx.rotate(a);ctx.strokeStyle='#6b4a32';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,y-H*.16+4);ctx.stroke();
      ctx.translate(0,y-H*.16+4);ctx.fillStyle='#fffdf6';ctx.strokeStyle='#b78a4f';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(-30,0,60,22,5);ctx.fill();ctx.stroke();ctx.fillStyle='#b3261e';ctx.font='800 13px Nunito,sans-serif';ctx.textAlign='center';ctx.fillText(g.t,0,16);ctx.restore()}}
  function laco(agora){if(!corre)return;requestAnimationFrame(laco);if(agora-ultimo<33)return;ultimo=agora;if(document.hidden||!medir())return;quadro((agora-t0)/1000)}
  const ro=new ResizeObserver(()=>{if(medir())quadro((performance.now()-t0)/1000)});ro.observe(cv.parentElement);
  if(medir()){quadro(0);if(!reduz.matches){corre=true;ultimo=performance.now();requestAnimationFrame(laco)}}
  return()=>{corre=false;ro.disconnect()};
}

/* ---------- tela de escolha ---------- */
/* ---------- cena: calendário com dias que se acendem (diárias) ---------- */
function cenaDiarias(cv){
  const ctx=cv.getContext('2d');let W=0,H=0,dpr=1,corre=false,ultimo=0,t0=performance.now();
  const COL=7,LIN=4;
  function medir(){const p=cv.parentElement;if(!p||!p.clientWidth||!p.clientHeight)return false;const w=p.clientWidth,h=p.clientHeight,d=Math.min(devicePixelRatio||1,2);if(w===W&&h===H&&d===dpr)return true;W=w;H=h;dpr=d;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);return true}
  function quadro(t){ctx.setTransform(dpr,0,0,dpr,0,0);
    const f=ctx.createLinearGradient(0,0,W,H);f.addColorStop(0,'#1f6f78');f.addColorStop(.55,'#2f9a8f');f.addColorStop(1,'#7fcfa0');ctx.fillStyle=f;ctx.fillRect(0,0,W,H);
    const mx=W*.1,top=H*.16,cw=(W-2*mx)/COL,ch=(H*.7)/LIN,n=COL*LIN,ativo=Math.floor(t*1.6)%n,troca=(ativo+9)%n;
    ctx.fillStyle='#ffffff22';ctx.beginPath();ctx.roundRect(mx-10,top-H*.1,W-2*mx+20,H*.88,18);ctx.fill();
    ctx.fillStyle='#d9494a';ctx.beginPath();ctx.roundRect(mx-10,top-H*.1,W-2*mx+20,H*.1,[18,18,0,0]);ctx.fill();
    for(let i=0;i<n;i++){const c=i%COL,l=(i/COL)|0,x=mx+c*cw+3,y=top+l*ch+3,w=cw-6,h=ch-6,k=i===ativo?1:i===troca?.65:0;
      ctx.fillStyle=k?`rgba(246,198,103,${.35+k*.65})`:'#ffffff30';ctx.beginPath();ctx.roundRect(x,y,w,h,7);ctx.fill();
      if(k){ctx.strokeStyle='#3a2038';ctx.lineWidth=2.2;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(x+w*.3,y+h*.52);ctx.lineTo(x+w*.45,y+h*.68);ctx.lineTo(x+w*.72,y+h*.32);ctx.stroke()}}
    }
  function laco(agora){if(!corre)return;requestAnimationFrame(laco);if(agora-ultimo<66)return;ultimo=agora;if(document.hidden||!medir())return;quadro((agora-t0)/1000)}
  const ro=new ResizeObserver(()=>{if(medir())quadro((performance.now()-t0)/1000)});ro.observe(cv.parentElement);
  if(medir()){quadro(0);if(!reduz.matches){corre=true;ultimo=performance.now();requestAnimationFrame(laco)}}
  return()=>{corre=false;ro.disconnect()}
}
const css=`#areas{position:fixed;inset:0;z-index:150;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:26px;padding:64px 24px 24px;overflow:auto;background:radial-gradient(900px 500px at 78% 0,#6a3d67 0,transparent 70%),linear-gradient(160deg,#4a2a48,#24132a 75%);color:#f2e4f3;font-family:Nunito,"Segoe UI",Roboto,Arial,sans-serif;animation:ar-in .4s both}
/* fundo: vídeo do mar ao pôr do sol cobrindo toda a tela (fica atrás de tudo; o degradê roxo acima fica só de reserva) */
#areas .ar-mar{position:fixed;inset:0;width:100%;height:100%;object-fit:cover;z-index:-1;pointer-events:none}#areas .ar-vel{position:fixed;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(180deg,#1c0e2e66,#1c0e2e1a 45%,#1c0e2e59)}
@keyframes ar-in{from{opacity:0}to{opacity:1}}#areas.sai{animation:ar-out .35s both}@keyframes ar-out{to{opacity:0;transform:scale(1.02)}}
#areas .ar-top{position:absolute;left:24px;right:24px;top:18px;display:flex;align-items:center;gap:12px;font-weight:700;font-size:14px;color:#cdb3cb}#areas .ar-top b{color:#fff;font-size:18px}#areas .ar-top .ar-sp{flex:1}
#areas .ar-top button{padding:6px 16px;border-radius:18px;border:1px solid #ffffff33;background:#ffffff14;color:#f2e4f3;font:inherit;font-weight:800;cursor:pointer;min-height:36px}
#areas h1{font:800 clamp(26px,4vw,40px)/1.1 Nunito,sans-serif;color:#fff;text-align:center;text-shadow:0 2px 16px #0009}#areas p.ar-s{color:#f0e0ef;margin-top:-14px;text-align:center;text-shadow:0 1px 8px #000a}
.ar-grid{display:flex;gap:26px;flex-wrap:wrap;justify-content:center}
.ar-card{position:relative;width:min(88vw,380px);height:clamp(210px,34vh,300px);border:0;border-radius:26px;overflow:hidden;padding:0;cursor:pointer;color:#fff;background:#2e1a2e;box-shadow:0 22px 50px -18px #000c,inset 0 0 0 1px #ffffff2e;transition:transform .25s,box-shadow .25s}
.ar-card:hover:not(.off),.ar-card:focus-visible{transform:translateY(-6px) scale(1.015);box-shadow:0 30px 60px -18px #000d,0 0 0 3px #f6c667}.ar-card:focus-visible{outline:none}
.ar-card .ar-bg{position:absolute;inset:0}.ar-card canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.ar-card .ar-sh{position:absolute;inset:0;background:radial-gradient(ellipse 70% 55% at 50% 50%,#1c0e1c8c,#1c0e1c33 70%,transparent)}
.ar-card .ar-nm{position:absolute;left:0;right:0;top:50%;transform:translateY(-58%);text-align:center;font:800 clamp(26px,2.8vw,40px)/1 Nunito,sans-serif;letter-spacing:.1em;text-shadow:0 3px 22px #000a,0 1px 3px #0008}
.ar-card small{position:absolute;left:0;right:0;top:50%;margin-top:34px;text-align:center;font:800 14px Nunito,sans-serif;letter-spacing:.2em;text-transform:uppercase;text-shadow:0 2px 10px #000a}
.ar-card.off{cursor:default}.ar-card .ar-b{position:absolute;right:14px;top:14px;padding:4px 12px;border-radius:14px;background:#f6c667;color:#3a2038;font:800 12px Nunito,sans-serif;letter-spacing:.08em;text-transform:uppercase}
#areas .ar-msg{min-height:22px;color:#f6c667;font-weight:700;text-align:center}`;
let ultimo={},aberta=null;
/* Áreas desativadas (ativa:false) não aparecem na escolha e ficam guardadas para quando forem religadas. */
const ativaId=id=>!!AREAS.find(a=>a.id===id&&a.ativa);
function escolher(o={}){
  ultimo={...ultimo,...o};
  try{if(ativaId(sessionStorage.getItem(KEY))&&!o.forcar)return Promise.resolve(sessionStorage.getItem(KEY))}catch{}
  if(aberta)return aberta;
  aberta=new Promise(res=>{
    if(!document.getElementById('ar-css')){const st=document.createElement('style');st.id='ar-css';st.textContent=css;document.head.append(st)}
    const el=document.createElement('div');el.id='areas';el.setAttribute('role','dialog');el.setAttribute('aria-label','Escolha a área de trabalho');
    el.innerHTML=`<video class="ar-mar" muted loop playsinline preload="auto" poster="img/fundo-mar.webp" aria-hidden="true" tabindex="-1"><source src="img/fundo-mar.mp4" type="video/mp4"></video><div class="ar-vel"></div><div class="ar-top"><b>Mapa de Dietas</b><span class="ar-sp"></span>${ultimo.email?`<span>${ultimo.email.replace(/[<>&"]/g,'')}</span>`:''}${ultimo.sair?'<button type="button" data-sair>Sair</button>':''}</div><h1>Escolha a área de trabalho</h1><p class="ar-s">Você pode trocar de área depois, pelo menu.</p><div class="ar-grid">${AREAS.filter(a=>a.ativa).map(a=>`<button type="button" class="ar-card${a.ativa?'':' off'}" data-id="${a.id}" ${a.ativa?'':'aria-disabled="true"'}><div class="ar-bg"><canvas aria-hidden="true"></canvas></div><div class="ar-sh"></div><span class="ar-nm">${a.nome}</span><small>${a.sub}</small>${a.ativa?'':'<span class="ar-b">Em breve</span>'}</button>`).join('')}</div><div class="ar-msg" role="status"></div>`;
    document.body.append(el);
    const mar=el.querySelector('.ar-mar');if(mar&&!reduz.matches){mar.muted=true;mar.play?.().catch(()=>{})}
    const stops=[];const cards=[...el.querySelectorAll('.ar-card')];
    cards.forEach(c=>{const cv=c.querySelector('canvas');stops.push(c.dataset.id==='upa'?cenaQuadros(cv,'img/campo.webp',c=>window.montaJardim?.(c)):c.dataset.id==='cmp'?cenaFeira(cv):c.dataset.id==='dia'?cenaDiarias(cv):cenaQuadros(cv,'img/cerejeiras.webp',cenaSakura))});
    const fecha=id=>{try{sessionStorage.setItem(KEY,id)}catch{}stops.forEach(f=>f&&f());el.classList.add('sai');setTimeout(()=>{el.remove();aberta=null;res(id)},330)};
    el.addEventListener('click',e=>{const c=e.target.closest('.ar-card');
      if(e.target.closest('[data-sair]')){ultimo.sair();return}
      if(!c)return;
      if(c.classList.contains('off')){el.querySelector('.ar-msg').textContent='A área da Maternidade está sendo preparada.';return}
      fecha(c.dataset.id)});
    cards[0].focus();
  });
  return aberta}
window.Areas={escolher,atual:()=>{try{const v=sessionStorage.getItem(KEY);return ativaId(v)?v:'upa'}catch{return'upa'}}};
})();
