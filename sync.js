/* Sincronização com Supabase: login por e-mail/senha + estado único em public.mapa_estado.
   Sem configuração (ou sem rede) o app segue funcionando só com localStorage. */
(()=>{
const cfg=window.SUPABASE_CONFIG||{};
const ok=cfg.url&&cfg.anonKey&&!/SEU-PROJETO|SUA-ANON/.test(cfg.url+cfg.anonKey)&&window.supabase;
const ROW='principal',CLIENT=Math.random().toString(36).slice(2);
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
    const{error}=await sb.auth.signInWithPassword({email:f.get('e'),password:f.get('p')});
    if(error)d.querySelector('#le').textContent='E-mail ou senha incorretos.';else{d.remove();res()}}});
const enviar=async()=>{ultimo=Date.now();
  const{error}=await sb.from('mapa_estado').upsert({id:ROW,data:getS(),updated_at:new Date().toISOString(),client:CLIENT});
  error?(console.error(error),estado('Erro ao salvar na nuvem','#a61b1b')):estado('Salvo na nuvem ✓')};
N.salvar=()=>{estado('Salvando…');clearTimeout(tm);tm=setTimeout(enviar,600)};
N.iniciar=async(get,set)=>{getS=get;setS=set;
  const{data:{session}}=await sb.auth.getSession();if(!session)await login();
  const{data,error}=await sb.from('mapa_estado').select('data').eq('id',ROW).maybeSingle();
  if(error){console.error(error);return estado('Nuvem indisponível: modo local','#a61b1b')}
  if(data?.data)set(data.data);else await enviar();
  estado('Conectado ✓');
  sb.channel('mapa').on('postgres_changes',{event:'*',schema:'public',table:'mapa_estado'},p=>{
    const r=p.new;if(!r||r.client===CLIENT||!r.data)return;
    if($('#dlg')?.open)return;set(r.data);estado('Atualizado por outro usuário')}).subscribe()};
})();
