/* Pétalas de cerejeira levadas pelo vento no cabeçalho. Desenhado em canvas, sem imagens. */
(()=>{
const cv=document.getElementById('sk');if(!cv)return;
try{if(JSON.parse(localStorage.getItem('mapa-aparencia')||'{}').cab===false)return}catch{}
/* Na Maternidade o cabeçalho tem o gatinho (gato.js) no lugar das pétalas. */
try{if(sessionStorage.getItem('mapa-area')==='mat'&&window.montaGato){window.montaGato(cv);return}}catch{}
const ctx=cv.getContext('2d');
const reduz=matchMedia('(prefers-reduced-motion:reduce)');
const rnd=(a,b)=>a+Math.random()*(b-a);

/* sprites: pétala com ponta recortada e degradê da base (mais rosa) para a ponta (mais clara) */
const CORES=[['#ffe3ee','#f2749f'],['#fff0f6','#ff8fb8'],['#ffffff','#f59ab9'],['#ffc9dc','#e8588a']];
const sprites=CORES.map(([ponta,base])=>{
  const S=72,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');g.translate(S/2,S/2);
  const gr=g.createLinearGradient(0,22,0,-22);gr.addColorStop(0,base);gr.addColorStop(1,ponta);
  g.shadowColor='rgba(120,30,80,.35)';g.shadowBlur=3;g.shadowOffsetY=1;g.fillStyle=gr;g.beginPath();g.moveTo(0,22);
  g.bezierCurveTo(-20,10,-24,-12,-9,-22);g.quadraticCurveTo(-3,-24,0,-15);
  g.quadraticCurveTo(3,-24,9,-22);g.bezierCurveTo(24,-12,20,10,0,22);g.fill();
  g.shadowColor='transparent';g.strokeStyle='rgba(190,60,110,.4)';g.lineWidth=1.4;g.beginPath();g.moveTo(0,20);g.quadraticCurveTo(1,4,0,-12);g.stroke();
  return c});

let W=0,H=0,dpr=1,ps=[],corre=false,ultimo=0,t0=performance.now();

/* a pétala chega embaixo e fica deitada sobre a borda por alguns segundos */
const pousa=p=>{p.pousado=true;p.t=0;p.y=H-p.s*.2-rnd(0,5);p.rv*=.5};
const nova=(ini)=>{
  const p={s:rnd(16,32),v:(Math.random()*CORES.length)|0,rot:rnd(0,6.28),rv:rnd(-1.4,1.4),fl:rnd(0,6.28),fv:rnd(1.2,3),
    ph:rnd(0,6.28),fq:rnd(.6,1.4),am:rnd(6,16),cai:rnd(12,26),pe:rnd(.7,1.25),a0:rnd(.7,1),fade:1,sy:1,flat:rnd(.3,.5),pousado:false,t:0,dur:rnd(4,9)};
  if(ini){p.x=rnd(0,W);p.y=rnd(-10,H);if(Math.random()<.15){pousa(p);p.t=rnd(0,p.dur*.6);p.sy=p.flat}}
  else if(Math.random()<.6){p.x=rnd(-20,W*.8);p.y=-20}
  else{p.x=-25;p.y=rnd(-10,H*.7)}
  return p};

function ajusta(){
  const p=cv.parentElement;if(!p||!p.clientWidth||!p.clientHeight)return false;
  const w=p.clientWidth,h=p.clientHeight,d=Math.min(window.devicePixelRatio||1,2);
  if(w===W&&h===H&&d===dpr)return true;
  W=w;H=h;dpr=d;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  const n=Math.max(8,Math.min(30,Math.round(W/60)));ps=Array.from({length:n},()=>nova(true));return true}

function desenha(t,dt){
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  const vento=34+26*Math.sin(t*.4)+14*Math.sin(t*1.3+2);/* px/s para a direita, com rajadas */
  for(const p of ps){
    if(dt){
      if(!p.pousado){
        p.x+=(vento*p.pe+Math.cos(t*p.fq+p.ph)*p.am*.8)*dt;
        p.y+=(p.cai+Math.sin(t*p.fq*1.7+p.ph)*p.am*.6)*dt;
        p.rot+=p.rv*dt;p.fl+=p.fv*dt;p.sy=Math.max(.25,Math.abs(Math.cos(p.fl)));/* a pétala vira no ar */
        if(p.y>=H-p.s*.2)pousa(p);
        else if(p.x>W+30)Object.assign(p,nova(false))}
      else{
        p.t+=dt;p.rv*=Math.max(0,1-dt*4);p.rot+=p.rv*dt;p.sy+=(p.flat-p.sy)*Math.min(1,dt*6);
        p.x+=Math.max(0,vento-30)*.05*dt;/* uma rajada forte ainda arrasta a pétala um pouco */
        if(p.t>p.dur){p.fade-=dt/2;if(p.fade<=0)Object.assign(p,nova(false))}}}
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.scale(1,p.sy);
    ctx.globalAlpha=p.a0*p.fade;ctx.drawImage(sprites[p.v],-p.s/2,-p.s/2,p.s,p.s);ctx.restore()}
}

function laco(agora){
  if(!corre)return;requestAnimationFrame(laco);
  if(agora-ultimo<33)return;const dt=Math.min((agora-ultimo)/1000,.1);ultimo=agora;
  if(document.hidden||!ajusta())return;
  desenha((agora-t0)/1000,dt)}
function inicia(){
  if(!ajusta())return;desenha(0,0);
  if(!reduz.matches&&!corre){corre=true;ultimo=performance.now();requestAnimationFrame(laco)}}
new ResizeObserver(()=>{if(ajusta())desenha((performance.now()-t0)/1000,0)}).observe(cv.parentElement);
reduz.addEventListener('change',()=>{corre=false;inicia()});
inicia();
})();
