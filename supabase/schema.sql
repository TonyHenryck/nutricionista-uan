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

alter publication supabase_realtime add table public.mapa_estado;
