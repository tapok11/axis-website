-- Демка 2 Axis Website: заявки с калькулятора и формы.
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'question' check (kind in ('question', 'calculator')),
  name text not null check (char_length(name) between 2 and 50),
  phone text not null check (char_length(phone) between 8 and 20),
  comment text check (char_length(comment) <= 500),
  payload jsonb,            -- расчёт, пересчитанный сервером по прайсу
  created_at timestamptz not null default now()
);
-- Прямой доступ из браузера закрыт; пишет только сервер ключом service_role.
alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;
