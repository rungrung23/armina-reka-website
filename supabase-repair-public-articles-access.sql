-- Repair public read access for published Arminareka articles.
-- Safe to run repeatedly. Does not modify article rows.

grant select on table public.articles to anon, authenticated;

alter table public.articles enable row level security;

drop policy if exists "Public can read published articles" on public.articles;
drop policy if exists "Public read published articles" on public.articles;

create policy "Public can read published articles"
on public.articles
for select
to anon, authenticated
using (published = true);

notify pgrst, 'reload schema';

-- Verify that the three published rows exist.
select id, title, slug, published
from public.articles
where published = true
order by created_at desc;
