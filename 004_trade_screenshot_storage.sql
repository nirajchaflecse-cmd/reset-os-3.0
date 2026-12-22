-- RESET OS 3.0 private trade screenshot storage.
-- Run once in Supabase SQL Editor. The bucket is private; files are scoped to auth.uid().
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('trade-screenshots','trade-screenshots',false,8388608,array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update set public=false, file_size_limit=8388608, allowed_mime_types=array['image/jpeg','image/png','image/webp','image/gif'];

drop policy if exists "RESET OS users read own trade screenshots" on storage.objects;
create policy "RESET OS users read own trade screenshots"
on storage.objects for select to authenticated
using (bucket_id='trade-screenshots' and (storage.foldername(name))[1]=auth.uid()::text);

drop policy if exists "RESET OS users upload own trade screenshots" on storage.objects;
create policy "RESET OS users upload own trade screenshots"
on storage.objects for insert to authenticated
with check (bucket_id='trade-screenshots' and (storage.foldername(name))[1]=auth.uid()::text);

drop policy if exists "RESET OS users delete own trade screenshots" on storage.objects;
create policy "RESET OS users delete own trade screenshots"
on storage.objects for delete to authenticated
using (bucket_id='trade-screenshots' and (storage.foldername(name))[1]=auth.uid()::text);