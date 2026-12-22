-- RESET OS 3.0 workspace sync. Safe to run more than once.
-- Keeps all seven existing module tables and their RLS policies intact.
alter table public.profiles
  add column if not exists workspace_data jsonb not null default '{}'::jsonb;

comment on column public.profiles.workspace_data is
  'RESET OS 3.0 private workspace snapshot. Access is controlled by profiles Row Level Security policies.';
