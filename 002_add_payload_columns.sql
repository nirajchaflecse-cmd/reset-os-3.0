-- RESET OS 3.0 data compatibility migration
-- Run once in Supabase SQL Editor after the initial seven-table setup.
alter table public.trading_journal add column if not exists payload jsonb not null default '{}'::jsonb;
alter table public.workout_logs add column if not exists payload jsonb not null default '{}'::jsonb;
alter table public.business_leads add column if not exists payload jsonb not null default '{}'::jsonb;
alter table public.transactions add column if not exists payload jsonb not null default '{}'::jsonb;
alter table public.weekly_reviews add column if not exists payload jsonb not null default '{}'::jsonb;
alter table public.daily_logs add column if not exists payload jsonb not null default '{}'::jsonb;
