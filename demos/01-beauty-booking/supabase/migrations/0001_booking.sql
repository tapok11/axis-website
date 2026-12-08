-- Демка 1 Axis Website: записи и заявки.
-- Запуск: Supabase → SQL Editor → вставить и выполнить.

create extension if not exists btree_gist;

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  master_id text not null,
  service_id text not null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  name text not null check (char_length(name) between 2 and 50),
  phone text not null check (char_length(phone) between 8 and 20),
  status text not null default 'new' check (status in ('new', 'confirmed', 'cancelled')),
  created_at timestamptz not null default now(),
  check (ends_at > starts_at),
  -- Главная защита от двойной записи: у одного мастера записи не пересекаются
  constraint bookings_no_overlap exclude using gist (
    master_id with =,
    tstzrange(starts_at, ends_at) with &&
  ) where (status <> 'cancelled')
);

create index if not exists bookings_master_time on public.bookings (master_id, starts_at);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'question',
  name text not null check (char_length(name) between 2 and 50),
  phone text not null check (char_length(phone) between 8 and 20),
  comment text check (char_length(comment) <= 500),
  payload jsonb,
  created_at timestamptz not null default now()
);

-- RLS: прямой доступ из браузера (anon / authenticated) закрыт полностью.
-- Сайт пишет и читает только с сервера ключом service_role.
alter table public.bookings enable row level security;
alter table public.leads enable row level security;
revoke all on public.bookings from anon, authenticated;
revoke all on public.leads from anon, authenticated;
