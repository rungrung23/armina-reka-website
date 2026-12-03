create extension if not exists pgcrypto;
create table if not exists public.packages (
 id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique,
 category text not null default 'Umrah', departure_date text, duration text, price text, airline text,
 description text, facilities text, hotel text, itinerary text, requirements text, poster_url text,
 published boolean not null default true, created_at timestamptz not null default now()
);
alter table public.packages enable row level security;
drop policy if exists "Public read published packages" on public.packages;
create policy "Public read published packages" on public.packages for select using (published = true);
drop policy if exists "Authenticated manage packages" on public.packages;
create policy "Authenticated manage packages" on public.packages for all to authenticated using (true) with check (true);
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('armina-media','armina-media',true,5242880,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true;
drop policy if exists "Public view Armina media" on storage.objects;
create policy "Public view Armina media" on storage.objects for select using (bucket_id = 'armina-media');
drop policy if exists "Authenticated upload Armina media" on storage.objects;
create policy "Authenticated upload Armina media" on storage.objects for insert to authenticated with check (bucket_id = 'armina-media');
drop policy if exists "Authenticated update Armina media" on storage.objects;
create policy "Authenticated update Armina media" on storage.objects for update to authenticated using (bucket_id = 'armina-media') with check (bucket_id = 'armina-media');
drop policy if exists "Authenticated delete Armina media" on storage.objects;
create policy "Authenticated delete Armina media" on storage.objects for delete to authenticated using (bucket_id = 'armina-media');