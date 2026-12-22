# RESET OS 3.0

Private, cloud-synced personal command centre.

## Stack
- Static HTML/CSS/JavaScript frontend
- Supabase Auth + PostgreSQL with Row Level Security
- Cloudflare Pages hosting

## Setup
1. Run `002_add_payload_columns.sql` in the Supabase SQL Editor.
2. Set `config.js` `publishableKey` to your Supabase publishable key (`sb_publishable_...`). Never use a secret/service-role key in the browser.
3. Deploy this repository to Cloudflare Pages with the repository root as the build output directory. No build command is required.
4. In Supabase Authentication URL Configuration, set the deployed Pages URL as Site URL and add it to Redirect URLs.

All private tables require authenticated users and enforce per-user RLS.
