/* Paisagem do menu lateral: montanhas com neblina e um campo de flores rosas ao vento.
   Tudo desenhado em canvas (sem imagens): o fundo é pintado uma vez, só as flores se mexem. */
(()=>{
const monta=cv=>{if(!cv)return null;
const ctx=cv.getContext('2d');
const reduz=matchMedia('(prefers-reduced-motion:reduce)');
const mulberry=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const lerp=(a,b,t)=>a+(b-a)*t;

/* --- sprites de flor (5 pétalas com degradê), um por variação de cor --- */
const CORES=[['#f6a3dc','#c2369f'],['#ee79c8','#a62a88'],['#f8b6e2','#d24fb1'],['#dd55b0','#8f2073'],['#f090d2','#b83c98']];
const sprites=CORES.map(([claro,escuro])=>{
  const S=96,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');g.translate(S/2,S/2);
  for(let i=0;i<5;i++){
    g.save();g.rotate(i*Math.PI*2/5-Math.PI/2);
    const gr=g.createRadialGradient(0,-8,2,0,-24,26);gr.addColorStop(0,escuro);gr.addColorStop(.55,claro);gr.addColorStop(1,claro);
    g.fillStyle=gr;g.beginPath();g.ellipse(0,-23,19,23,0,0,Math.PI*2);g.fill();
    g.strokeStyle='rgba(120,20,90,.28)';g.lineWidth=1.2;g.beginPath();g.moveTo(0,-8);g.lineTo(0,-36);g.stroke();
    g.restore();
  }
  g.fillStyle='#8c1d6d';g.beginPath();g.arc(0,0,6,0,Math.PI*2);g.fill();
  g.fillStyle='#f7dd86';for(let i=0;i<6;i++){const a=i*1.047;g.beginPath();g.arc(Math.cos(a)*4,Math.sin(a)*4,1.4,0,Math.PI*2);g.fill()}
  return c});

let W=0,H=0,dpr=1,bg=null,flores=[],t0=performance.now(),corre=false;

const cresta=(base,amp,sem,w)=>{const r=mulberry(sem),f=[r()*6,r()*6,r()*6],k=[1.1+r()*.6,2.3+r()*.8,4.7+r()];
  return x=>{const u=x/w;return base-amp*(.55*Math.sin(u*k[0]*3+f[0])+.3*Math.sin(u*k[1]*3+f[1])+.15*Math.sin(u*k[2]*3+f[2]))}};

function pinheiro(g,x,y,u,esc){
  g.fillStyle='#3b2a22';g.beginPath();g.moveTo(x-esc*.012*u,y);g.quadraticCurveTo(x,y-esc*.07*u,x+esc*.02*u,y-esc*.14*u);g.lineTo(x+esc*.034*u,y-esc*.14*u);g.quadraticCurveTo(x+esc*.012*u,y-esc*.06*u,x+esc*.014*u,y);g.fill();
  for(const[dx,dy,rx,ry,c]of[[-.04,-.15,.15,.032,'#4f7a3a'],[.07,-.12,.13,.028,'#5e8a40'],[.0,-.185,.12,.026,'#6b9a46']]){
    g.fillStyle=c;g.beginPath();g.ellipse(x+dx*u*esc,y+dy*u*esc,rx*u*esc,ry*u*esc,0,0,Math.PI*2);g.fill();
    g.fillStyle='rgba(255,236,170,.22)';g.beginPath();g.ellipse(x+dx*u*esc,y+(dy-.012)*u*esc,rx*u*esc*.85,ry*u*esc*.45,0,0,Math.PI*2);g.fill()}}

function montaFundo(){
  bg=document.createElement('canvas');bg.width=W*dpr;bg.height=H*dpr;const g=bg.getContext('2d');g.scale(dpr,dpr);
  const u=Math.max(Math.min(W,H*.9),H*.38);
  /* céu */
  const ceu=g.createLinearGradient(0,0,0,H*.5);ceu.addColorStop(0,'#e7a8cc');ceu.addColorStop(.55,'#d9b8e0');ceu.addColorStop(1,'#f4d3de');
  g.fillStyle=ceu;g.fillRect(0,0,W,H);
  const sol=(a)=>{const r=g.createRadialGradient(W*.52,H*.13,0,W*.52,H*.13,H*.5);r.addColorStop(0,`rgba(255,246,228,${a})`);r.addColorStop(.35,`rgba(255,226,215,${a*.5})`);r.addColorStop(1,'rgba(255,226,215,0)');g.fillStyle=r;g.fillRect(0,0,W,H)};
  sol(.95);
  /* montanhas em camadas, cada uma mais nítida e escura que a de trás, com névoa entre elas */
  const camadas=[[.27,.09,3,'#cdb7e0'],[.34,.11,8,'#b0a0d6'],[.41,.10,15,'#7c7ab6']];
  for(const[b,a,sem,cor]of camadas){
    const f=cresta(H*b,H*a,sem,W);g.fillStyle=cor;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=2)g.lineTo(x,f(x));g.lineTo(W,H);g.fill();
    const n=g.createLinearGradient(0,H*(b-a),0,H*(b+.12));n.addColorStop(0,'rgba(255,236,246,0)');n.addColorStop(.6,'rgba(255,236,246,.3)');n.addColorStop(1,'rgba(255,236,246,0)');
    g.fillStyle=n;g.fillRect(0,H*(b-a),W,H*(.12+a))}
  sol(.28);
  /* encosta de mata com pinheiros */
  const enc=cresta(H*.5,H*.05,22,W);
  const mata=g.createLinearGradient(0,H*.42,0,H*.62);mata.addColorStop(0,'#7da05a');mata.addColorStop(1,'#3f6d49');
  g.fillStyle=mata;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=2)g.lineTo(x,enc(x));g.lineTo(W,H);g.fill();
  const nm=g.createLinearGradient(0,H*.44,0,H*.56);nm.addColorStop(0,'rgba(255,236,246,.4)');nm.addColorStop(1,'rgba(255,236,246,0)');g.fillStyle=nm;g.fillRect(0,H*.44,W,H*.12);
  pinheiro(g,W*.2,enc(W*.2)+H*.025,u,.62);pinheiro(g,W*.68,enc(W*.68)+H*.02,u,.44);
  /* base verde do campo, sob as flores */
  const campo=g.createLinearGradient(0,H*.5,0,H);campo.addColorStop(0,'#4d7d4a');campo.addColorStop(1,'#1d4529');
  g.fillStyle=campo;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=2)g.lineTo(x,enc(x)+H*.07);g.lineTo(W,H);g.fill();
}

function geraFlores(){
  const u=Math.max(Math.min(W,H*.9),H*.38),topo=H*.56,r=mulberry(5);
  const n=Math.max(50,Math.min(420,Math.round(W*(H-topo)/240)));flores=[];
  for(let i=0;i<n;i++){const d=Math.pow(r(),.75);
    flores.push({x:r()*(W+30)-15,y:topo+d*(H-topo)+u*.02,s:u*(.045+.13*d),v:(r()*CORES.length)|0,rot:r()*6.28,f:r()*6.28,fol:r()<.5?'#2f6b3a':'#3f8a45',fol2:r()<.5?'#27582f':'#4b9a4f'})}
  flores.sort((a,b)=>a.y-b.y)}

function quadro(t){
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.drawImage(bg,0,0,W,H);
  const raj=.62+.38*Math.sin(t*.45+1);/* rajadas lentas: o vento aumenta e diminui */
  for(const f of flores){
    const onda=Math.sin(t*1.7-f.x*.034-f.y*.012)*.62+Math.sin(t*.8-f.x*.011)*.38;/* onda que corre da esquerda para a direita */
    const dx=onda*raj*f.s*.32,tilt=onda*raj*.35;
    ctx.fillStyle=f.fol;ctx.beginPath();ctx.ellipse(f.x+dx*.35-f.s*.25,f.y+f.s*.3,f.s*.42,f.s*.17,-.5+tilt*.3,0,6.28);ctx.fill();
    ctx.fillStyle=f.fol2;ctx.beginPath();ctx.ellipse(f.x+dx*.35+f.s*.28,f.y+f.s*.34,f.s*.4,f.s*.16,.5+tilt*.3,0,6.28);ctx.fill();
    ctx.save();ctx.translate(f.x+dx,f.y-f.s*.1);ctx.rotate(f.rot+tilt*1.2+Math.sin(t*2.2+f.f)*.05);
    ctx.drawImage(sprites[f.v],-f.s/2,-f.s/2,f.s,f.s);ctx.restore()}
}

function mede(){
  const p=cv.parentElement;if(!p||!p.clientWidth||!p.clientHeight)return false;
  const w=p.clientWidth,h=p.clientHeight,d=Math.min(window.devicePixelRatio||1,2);
  if(w===W&&h===H&&d===dpr)return true;
  W=w;H=h;dpr=d;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);montaFundo();geraFlores();return true}

let ultimo=0;
function laco(agora){
  if(!corre)return;requestAnimationFrame(laco);
  if(agora-ultimo<33)return;ultimo=agora;/* ~30 quadros/s bastam e poupam bateria */
  if(document.hidden||!mede())return;
  quadro((agora-t0)/1000)}
function inicia(){
  if(!mede())return;quadro(0);
  if(!reduz.matches&&!corre){corre=true;requestAnimationFrame(laco)}}
const ro=new ResizeObserver(()=>{if(mede())quadro((performance.now()-t0)/1000)});ro.observe(cv.parentElement);
reduz.addEventListener('change',()=>{corre=false;inicia()});
inicia();
return()=>{corre=false;ro.disconnect()}};
window.montaJardim=monta;{let on=true;try{on=JSON.parse(localStorage.getItem('mapa-aparencia')||'{}').menu!==false}catch{}if(on)monta(document.getElementById('jd'))}
})();
