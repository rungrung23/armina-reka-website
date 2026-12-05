-- Arminareka Gallery CMS v2
-- Run separately in each branch's own Supabase SQL Editor.
-- Safe/idempotent: preserves existing gallery rows and existing image URLs.

alter table public.gallery
  add column if not exists title text,
  add column if not exists media_type text not null default 'image',
  add column if not exists video_id text,
  add column if not exists video_url text,
  add column if not exists thumbnail_url text,
  add column if not exists sort_order integer not null default 0;

-- Existing gallery rows are photos unless explicitly changed later.
update public.gallery
set media_type = 'image'
where media_type is null or media_type = '';

-- Video records do not store binary files in the database.
-- Permit image_url to be NULL for video rows while retaining existing photo URLs.
alter table public.gallery
  alter column image_url drop not null;

alter table public.gallery
  add column if not exists updated_at timestamptz not null default now();

alter table public.site_settings
  add column if not exists profile_image_url text,
  add column if not exists profile_image_alt text;

-- Restrict media_type to the two supported media classes.
alter table public.gallery
  drop constraint if exists gallery_media_type_check;
alter table public.gallery
  add constraint gallery_media_type_check
  check (media_type in ('image','video'));

create index if not exists gallery_published_sort_idx
  on public.gallery (published, sort_order, created_at desc);

create index if not exists gallery_media_type_published_idx
  on public.gallery (media_type, published, created_at desc);

-- Existing RLS policies from the original CMS migration remain in force:
-- public may SELECT published media; authenticated admins manage records.
notify pgrst, 'reload schema';

-- Verification
select column_name, data_type, is_nullable
from information_schema.columns
where table_schema='public'
  and table_name='gallery'
order by ordinal_position;

select column_name, data_type
from information_schema.columns
where table_schema='public'
  and table_name='site_settings'
  and column_name in ('profile_image_url','profile_image_alt')
order by column_name;
