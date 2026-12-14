-- Arminareka: 3-day video trash
alter table public.gallery
  add column if not exists deleted_at timestamptz null,
  add column if not exists deleted_was_published boolean null;

create index if not exists gallery_deleted_at_idx
  on public.gallery (deleted_at)
  where deleted_at is not null;
