-- Armina Reka: repair existing site_settings schema safely.
-- Run this in Supabase Dashboard > SQL Editor > New query.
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

insert into public.site_settings (id)
values (1)
on conflict (id) do nothing;

-- Ask PostgREST/Supabase API to refresh its schema cache.
notify pgrst, 'reload schema';
