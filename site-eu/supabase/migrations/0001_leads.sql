-- Axis Website (EU): project inquiries.
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'project' check (kind in ('project')),
  name text not null check (char_length(name) between 2 and 50),
  email text not null check (char_length(email) between 5 and 254),
  phone text check (phone is null or char_length(phone) between 7 and 20),
  comment text check (char_length(comment) <= 500),
  payload jsonb,            -- niche from the list on the site
  created_at timestamptz not null default now()
);
-- No direct browser access; only the server writes with the service_role key.
alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;
