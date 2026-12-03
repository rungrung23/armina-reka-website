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
-- Repair articles table when it was created by an older schema.
-- CREATE TABLE IF NOT EXISTS does not add columns to an existing table.
alter table public.articles
  add column if not exists category text not null default 'Panduan Umroh',
  add column if not exists excerpt text not null default '',
  add column if not exists content text not null default '',
  add column if not exists image_url text,
  add column if not exists published boolean not null default false,
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists updated_at timestamptz not null default now();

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
-- Backfill columns when site_settings already existed before this CMS migration.
-- CREATE TABLE IF NOT EXISTS does not add missing columns to an existing table.
alter table public.site_settings
 add column if not exists company_name text not null default 'Armina Reka',
 add column if not exists tagline text not null default 'Sahabat perjalanan ibadah Anda',
 add column if not exists about_short text not null default '',
 add column if not exists about_full text not null default '',
 add column if not exists address text not null default 'Jl. Delima 3 Blok 9 RT 15/03 No. 187, Duren Sawit, Jakarta Timur',
 add column if not exists whatsapp text not null default '08211051970',
 add column if not exists facebook text not null default '',
 add column if not exists instagram text not null default '',
 add column if not exists tiktok text not null default '',
 add column if not exists updated_at timestamptz not null default now();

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

-- Seed the three starter articles already featured on the public site.
insert into public.articles (title,slug,category,excerpt,content,image_url,published) values
('Persiapan Umroh: Dokumen dan Perlengkapan yang Perlu Diperhatikan','persiapan-umroh-dokumen-dan-perlengkapan','Persiapan Umroh','Kenali dokumen perjalanan dan perlengkapan dasar agar persiapan menuju Tanah Suci lebih tertata.','Persiapkan dokumen perjalanan\nLengkapi paspor dan dokumen pendukung sebelum keberangkatan. Simpan dokumen penting dengan rapi agar mudah ditemukan saat proses perjalanan.\n\nPerhatikan perlengkapan pribadi\nSiapkan koper, tas kabin, pakaian ibadah, sajadah, buku doa, dan tas selempang sesuai kebutuhan.\n\nIkuti arahan tim perjalanan\nPastikan daftar dokumen, vaksinasi, dan perlengkapan yang diperlukan dikonfirmasi kepada tim Armina Reka sebelum keberangkatan.','https://images.unsplash.com/photo-1693590614566-1d3ea9ef32f7?auto=format&fit=crop&w=1200&q=80',true),
('Mengenal Fasilitas dan Layanan dalam Perjalanan Umroh','mengenal-fasilitas-dan-layanan-umroh','Layanan','Mulai dari akomodasi, konsumsi, transportasi hingga bimbingan manasik, kenali layanan perjalanan.','Akomodasi dan konsumsi\nPilihan akomodasi di Makkah dan Madinah serta konsumsi mengikuti program yang dipilih.\n\nTransportasi dan pendampingan\nProgram dapat mencakup maskapai pilihan, bus ber-AC di Arab Saudi, tour leader, serta muthawif atau pembimbing ibadah.\n\nLayanan pendukung\nLayanan dapat meliputi pengurusan visa, handling bandara, city tour, bimbingan manasik, perlengkapan Umroh, dan air Zamzam sesuai ketentuan program. Mintalah rincian tertulis untuk paket yang diminati.','https://images.unsplash.com/photo-1605976528013-638e49b6599f?auto=format&fit=crop&w=1200&q=80',true),
('5 Tahapan Pendaftaran Umroh hingga Waktu Keberangkatan','tahapan-pendaftaran-umroh','Pendaftaran','Pahami alur pendaftaran, booking seat, pemberkasan dokumen, pelunasan, dan briefing sebelum berangkat.','1. Pendaftaran\nCalon jamaah melakukan pendaftaran dan mengisi formulir sesuai arahan penyelenggara.\n\n2. Booking seat\nPembayaran booking seat dilakukan sesuai program dan ketentuan yang berlaku.\n\n3. Pemberkasan dokumen\nLengkapi paspor dan dokumen pendukung lainnya.\n\n4. Pelunasan\nPelunasan dilakukan mengikuti batas waktu dan ketentuan paket.\n\n5. Manasik dan keberangkatan\nSebelum berangkat, jamaah mengikuti manasik dan briefing perjalanan sesuai jadwal.','https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?auto=format&fit=crop&w=1200&q=80',true)
on conflict (slug) do nothing;
