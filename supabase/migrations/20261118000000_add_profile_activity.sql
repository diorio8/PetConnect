
-- Registra a última atividade de cada usuário.
alter table public.profiles
add column last_seen_at timestamptz not null default now();

-- Permite que o usuário registre a própria atividade.
create or replace function public.record_my_activity()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.profiles
  set last_seen_at = now()
  where id = (select auth.uid());
end;
$$;

-- Restringe a execução aos usuários autenticados.
revoke all on function public.record_my_activity()
from public, anon;

grant execute on function public.record_my_activity()
to authenticated;