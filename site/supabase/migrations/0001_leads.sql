-- Сайт Axis Website: заявки на проект.
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'project' check (kind in ('project')),
  name text not null check (char_length(name) between 2 and 50),
  phone text not null check (char_length(phone) between 8 and 20),
  comment text check (char_length(comment) <= 500),
  payload jsonb,            -- ниша из списка на сайте
  created_at timestamptz not null default now()
);
-- Прямой доступ из браузера закрыт; пишет только сервер ключом service_role.
alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;
