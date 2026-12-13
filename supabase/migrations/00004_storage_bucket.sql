-- Optional: public marketing assets + private partner documents
-- Run after creating the project. Adjust policies as needed.

insert into storage.buckets (id, name, public)
values
  ('marketing-assets', 'marketing-assets', true),
  ('partner-documents', 'partner-documents', false)
on conflict (id) do nothing;

-- Public read for marketing assets
create policy "Public read marketing assets"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'marketing-assets');

create policy "Staff upload marketing assets"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'marketing-assets'
    and public.is_staff()
  );

-- Partner documents: staff only
create policy "Staff read partner documents"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'partner-documents'
    and public.is_staff()
  );

create policy "Staff upload partner documents"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'partner-documents'
    and public.is_staff()
  );
