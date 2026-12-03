-- Armina Reka CMS: run this once in Supabase SQL Editor.
-- Existing packages table is preserved; this migration adds CMS content tables and storage policies.
create table if not exists public.articles (
 id uuid primary key default gen_random_uuid(),
 title text not null,
 slug text not null unique,
 category text not null default 'Panduan Umroh',
 excerpt text not null default '',
 content text not null default '',
 image_url text,
 published boolean not null default false,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table if not exists public.site_settings (
 id integer primary key default 1 check (id=1),
 company_name text not null default 'Armina Reka',
 tagline text not null default 'Sahabat perjalanan ibadah Anda',
 about_short text not null default '',
 about_full text not null default '',
 address text not null default 'Jl. Delima 3 Blok 9 RT 15/03 No. 187, Duren Sawit, Jakarta Timur',
 whatsapp text not null default '08211051970',
 facebook text not null default '',
 instagram text not null default '',
 tiktok text not null default '',
 updated_at timestamptz not null default now()
);
insert into public.site_settings (id) values (1) on conflict (id) do nothing;
create table if not exists public.gallery (
 id uuid primary key default gen_random_uuid(),
 image_url text not null,
 caption text,
 alt_text text,
 published boolean not null default true,
 created_at timestamptz not null default now()
);
alter table public.articles enable row level security;
alter table public.site_settings enable row level security;
alter table public.gallery enable row level security;
drop policy if exists "Public can read published articles" on public.articles;
create policy "Public can read published articles" on public.articles for select using (published = true);
drop policy if exists "Authenticated admins manage articles" on public.articles;
create policy "Authenticated admins manage articles" on public.articles for all to authenticated using (true) with check (true);
drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings" on public.site_settings for select using (true);
drop policy if exists "Authenticated admins manage site settings" on public.site_settings;
create policy "Authenticated admins manage site settings" on public.site_settings for all to authenticated using (true) with check (true);
drop policy if exists "Public can read published gallery" on public.gallery;
create policy "Public can read published gallery" on public.gallery for select using (published = true);
drop policy if exists "Authenticated admins manage gallery" on public.gallery;
create policy "Authenticated admins manage gallery" on public.gallery for all to authenticated using (true) with check (true);
insert into storage.buckets (id,name,public) values ('armina-media','armina-media',true) on conflict (id) do update set public=true;
drop policy if exists "Public can view Armina media" on storage.objects;
create policy "Public can view Armina media" on storage.objects for select using (bucket_id='armina-media');
drop policy if exists "Authenticated admins upload Armina media" on storage.objects;
create policy "Authenticated admins upload Armina media" on storage.objects for insert to authenticated with check (bucket_id='armina-media');
drop policy if exists "Authenticated admins update Armina media" on storage.objects;
create policy "Authenticated admins update Armina media" on storage.objects for update to authenticated using (bucket_id='armina-media') with check (bucket_id='armina-media');
drop policy if exists "Authenticated admins delete Armina media" on storage.objects;
create policy "Authenticated admins delete Armina media" on storage.objects for delete to authenticated using (bucket_id='armina-media');
