-- LANGKAH 1: Perbaiki struktur tabel articles saja.
-- Jalankan file ini SENDIRI terlebih dahulu di Supabase SQL Editor.
-- Tidak menghapus atau mengubah isi artikel yang sudah ada.

alter table public.articles
  add column if not exists category text default 'Panduan Umroh',
  add column if not exists excerpt text default '',
  add column if not exists image_url text,
  add column if not exists published boolean default false,
  add column if not exists created_at timestamptz default now(),
  add column if not exists updated_at timestamptz default now();

-- Pastikan PostgREST membaca ulang struktur tabel.
notify pgrst, 'reload schema';

-- Tampilkan kolom tabel setelah perbaikan.
select column_name, data_type
from information_schema.columns
where table_schema = 'public'
  and table_name = 'articles'
order by ordinal_position;
