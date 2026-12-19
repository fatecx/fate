-- Additive setup for existing FATE projects. The service role alone accesses credentials.
create table if not exists public.passkeys (
  cred_id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  public_key text not null,
  counter bigint not null default 0,
  transports text,
  created_at timestamptz not null default now()
);
create table if not exists public.passkey_challenges (
  id text primary key,
  expires_at timestamptz not null default (now() + interval '5 minutes')
);
create index if not exists passkey_challenges_expiry on public.passkey_challenges(expires_at);
alter table public.passkeys enable row level security;
alter table public.passkey_challenges enable row level security;
revoke all on public.passkeys, public.passkey_challenges from public, anon, authenticated;
grant select, insert, update, delete on public.passkeys, public.passkey_challenges to service_role;
