-- Rode no SQL Editor do Supabase.
create table if not exists public.mapa_estado (
  id         text primary key,
  data       jsonb not null,
  client     text,
  updated_at timestamptz not null default now()
);

alter table public.mapa_estado enable row level security;

-- Dados de pacientes: somente usuários autenticados (crie os usuários em Authentication > Users
-- e DESLIGUE "Allow new users to sign up" em Authentication > Sign In / Providers).
create policy "autenticados leem"      on public.mapa_estado for select to authenticated using (true);
create policy "autenticados inserem"   on public.mapa_estado for insert to authenticated with check (true);
create policy "autenticados atualizam" on public.mapa_estado for update to authenticated using (true) with check (true);

-- Sem estes GRANTs o Supabase responde 403 mesmo com as policies acima (o app mostra "Sem conexão: tentando de novo…")
grant usage on schema public to authenticated;
grant select, insert, update on public.mapa_estado to authenticated;

alter publication supabase_realtime add table public.mapa_estado;

-- ============================================================
-- Cópia de segurança automática (aplicada em produção)
-- Guarda a versão anterior de cada área a cada atualização, no máximo
-- uma a cada 5 minutos, ou na hora se o conteúdo encolher mais de 20%
-- (possível perda). Mantém 45 dias. Sem policies: só o painel lê.
-- Para recuperar: select * from mapa_estado_copia where area='maternidade' order by salvo_em desc;
-- ============================================================
create table if not exists public.mapa_estado_copia (
  n bigint generated always as identity primary key,
  area text not null,
  data jsonb not null,
  client text,
  updated_at timestamptz,
  salvo_em timestamptz not null default now()
);
create index if not exists mapa_estado_copia_area_idx on public.mapa_estado_copia (area, salvo_em desc);
alter table public.mapa_estado_copia enable row level security;

create or replace function public.mapa_estado_guarda_copia()
returns trigger language plpgsql security definer set search_path = public as $$
declare ultima timestamptz;
begin
  select max(salvo_em) into ultima from public.mapa_estado_copia where area = old.id;
  if ultima is null or ultima < now() - interval '5 minutes'
     or length(old.data::text) > length(new.data::text) * 1.2 then
    insert into public.mapa_estado_copia(area, data, client, updated_at) values (old.id, old.data, old.client, old.updated_at);
    delete from public.mapa_estado_copia where salvo_em < now() - interval '45 days';
  end if;
  return new;
end $$;
revoke execute on function public.mapa_estado_guarda_copia() from public, anon, authenticated;

drop trigger if exists mapa_estado_copia_trg on public.mapa_estado;
create trigger mapa_estado_copia_trg before update on public.mapa_estado
for each row execute function public.mapa_estado_guarda_copia();
