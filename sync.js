/* Sincronização com Supabase: login por e-mail/senha + estado único em public.mapa_estado.
   Sem configuração (ou sem rede) o app segue funcionando só com localStorage. */
(()=>{
const cfg=window.SUPABASE_CONFIG||{};
const ok=cfg.url&&cfg.anonKey&&!/SEU-PROJETO|SUA-ANON/.test(cfg.url+cfg.anonKey)&&window.supabase;
let ROW='principal';const CLIENT=Math.random().toString(36).slice(2);
const N={ativo:!!ok,salvar(){},iniciar(){}};
window.Nuvem=N;
if(!ok){console.info('Supabase não configurado: modo local.');return}
const sb=window.supabase.createClient(cfg.url,cfg.anonKey);
let getS,setS,tm,ultimo=0,badge;
const $=s=>document.querySelector(s);
const estado=(t,c)=>{if(!badge){badge=document.createElement('div');badge.style.cssText='position:fixed;right:10px;bottom:10px;z-index:50;font:700 12px Nunito,sans-serif;padding:4px 10px;border-radius:12px;background:#fff;border:1px solid #d2a7c8;color:#2e1a2e';document.body.appendChild(badge)}badge.textContent=t;badge.style.color=c||'#2e1a2e'};
const login=()=>new Promise(res=>{
  const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:100;background:#f8f1f8;display:grid;place-items:center;font-family:Nunito,sans-serif';
  d.innerHTML='<form style="background:#fff;border:1px solid #dcc3d8;border-radius:18px;padding:24px;width:min(360px,92vw);display:grid;gap:10px"><h2 style="margin:0;color:#7d4a78">Mapa de Dietas UPA</h2><label>E-mail<input name="e" type="email" required autocomplete="username" style="width:100%;min-height:42px;padding:7px 10px;border:1px solid #a56b9f;border-radius:12px"></label><label>Senha<input name="p" type="password" required autocomplete="current-password" style="width:100%;min-height:42px;padding:7px 10px;border:1px solid #a56b9f;border-radius:12px"></label><button style="min-height:42px;border-radius:22px;border:0;background:#7d4a78;color:#fff;font-weight:700;cursor:pointer">Entrar</button><p id="le" style="margin:0;color:#a61b1b;min-height:1.2em"></p></form>';
  document.body.appendChild(d);
  d.querySelector('form').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);
    const le=d.querySelector('#le'),bt=d.querySelector('button');bt.disabled=true;le.textContent='Entrando…';le.style.color='#6b5069';
    let error;try{({error}=await sb.auth.signInWithPassword({email:f.get('e'),password:f.get('p')}))}catch(x){error=x}
    bt.disabled=false;le.style.color='#a61b1b';
    if(!error){d.remove();return res()}
    const cred=error.code==='invalid_credentials'||error.status===400;
    le.textContent=cred?'E-mail ou senha incorretos.':'Não foi possível falar com o servidor (Supabase). Sua senha pode estar certa. Tente de novo em alguns minutos.'}});
const PEND='mapa-dietas-pendente';
const pend=(v)=>{try{v?localStorage.setItem(PEND,'1'):localStorage.removeItem(PEND)}catch{}};
const temPend=()=>{try{return !!localStorage.getItem(PEND)}catch{return false}};
let espera=0,rt=null,canal=false;
const retentar=fn=>{clearTimeout(rt);espera=Math.min((espera||2000)*2,60000);rt=setTimeout(fn,espera)};
let visto='',adiado=null,poll=null;
const enviar=async()=>{ultimo=Date.now();const ts=new Date().toISOString();
  const{error}=await sb.from('mapa_estado').upsert({id:ROW,data:getS(),updated_at:ts,client:CLIENT});
  if(error){console.error(error);estado('Sem conexão: tentando de novo…','#a61b1b');retentar(enviar);return false}
  visto=ts;pend(false);espera=0;estado('Salvo na nuvem ✓');return true};
N.salvar=()=>{pend(true);estado('Salvando…');clearTimeout(tm);tm=setTimeout(enviar,600)};
/* tempo real: realtime + conferência periódica (cobre quedas do canal e abas em segundo plano) */
const ocupado=()=>!!$('#dlg')?.open||temPend()||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||'');
const aplicar=r=>{if(!r||!r.data||r.client===CLIENT||(r.updated_at&&Date.parse(r.updated_at)<=Date.parse(visto||0)))return;
  if(ocupado()){adiado=r;return}
  adiado=null;visto=r.updated_at||visto;setS(r.data);estado('Atualizado por outro usuário ✓')};
const checar=async()=>{if(!getS||document.hidden&&!adiado)return;
  if(adiado&&!ocupado()){aplicar(adiado);return}
  const{data:h,error}=await sb.from('mapa_estado').select('updated_at,client').eq('id',ROW).maybeSingle();
  if(error||!h||h.client===CLIENT||Date.parse(h.updated_at)<=Date.parse(visto||0))return;
  const{data:r}=await sb.from('mapa_estado').select('data,updated_at,client').eq('id',ROW).maybeSingle();aplicar(r)};
const ouvir=()=>{if(canal)return;canal=true;
  sb.channel('mapa').on('postgres_changes',{event:'*',schema:'public',table:'mapa_estado'},p=>{const r=p.new;if(r&&r.id===ROW)aplicar(r)})
    .subscribe(st=>{if(st==='SUBSCRIBED')checar()});
  clearInterval(poll);poll=setInterval(checar,4000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)checar()});addEventListener('focus',checar);
  $('#dlg')?.addEventListener('close',()=>{if(adiado)setTimeout(checar,50)})};
const conectar=async()=>{clearTimeout(rt);
  const{data,error}=await sb.from('mapa_estado').select('data,updated_at,client').eq('id',ROW).maybeSingle();
  if(error){console.error(error);
    if(error.status===401||error.status===403||/JWT/i.test(error.message||'')){await sb.auth.signOut();await login();return conectar()}
    estado('Nuvem indisponível: tentando de novo…','#a61b1b');return retentar(conectar)}
  espera=0;
  if(temPend()||!data?.data){if(!await enviar())return}else{visto=data.updated_at||'';setS(data.data)}
  estado('Conectado ✓');ouvir()};
N.iniciar=async(get,set)=>{getS=get;setS=set;
  let{data:{session}}=await sb.auth.getSession();if(!session)await login();
  ({data:{session}}=await sb.auth.getSession());
  await window.Areas?.escolher({email:session?.user?.email,sair:async()=>{await sb.auth.signOut();try{sessionStorage.removeItem('mapa-area')}catch{}location.reload()}});
  {const ar=window.Areas?.atual?.()||'upa';if(ar!==(window.__AREA||'upa')){location.reload();return}ROW=ar==='mat'?'maternidade':ar==='cmp'?'compras':ar==='dia'?'diarias':'principal'}
  addEventListener('online',()=>{espera=0;temPend()?enviar():conectar().then(checar)});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&temPend())enviar()});
  await conectar()};
})();
