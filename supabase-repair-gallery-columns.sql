-- Perbaikan struktur tabel gallery untuk CMS Arminareka
-- Aman dijalankan berulang kali; tidak menghapus foto yang sudah tersimpan.

alter table public.gallery
  add column if not exists caption text,
  add column if not exists alt_text text,
  add column if not exists published boolean not null default true,
  add column if not exists created_at timestamptz not null default now();

-- Pastikan PostgREST/Supabase membaca ulang schema terbaru.
notify pgrst, 'reload schema';

-- Verifikasi kolom tabel gallery.
select column_name, data_type
from information_schema.columns
where table_schema = 'public'
  and table_name = 'gallery'
order by ordinal_position;
