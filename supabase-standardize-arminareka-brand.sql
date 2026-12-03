-- Standardize the brand spelling in existing CMS content.
-- Safe to run more than once; does not change slugs or URLs.
do $$
begin
  if to_regclass('public.site_settings') is not null then
    update public.site_settings
    set company_name = replace(replace(replace(company_name, 'Armina Reka', 'Arminareka'), 'ARMINA REKA', 'ARMINAREKA'), 'armina reka', 'arminareka'),
        tagline = replace(replace(replace(tagline, 'Armina Reka', 'Arminareka'), 'ARMINA REKA', 'ARMINAREKA'), 'armina reka', 'arminareka'),
        about_short = replace(replace(replace(about_short, 'Armina Reka', 'Arminareka'), 'ARMINA REKA', 'ARMINAREKA'), 'armina reka', 'arminareka'),
        about_full = replace(replace(replace(about_full, 'Armina Reka', 'Arminareka'), 'ARMINA REKA', 'ARMINAREKA'), 'armina reka', 'arminareka');
  end if;
  if to_regclass('public.articles') is not null then
    update public.articles
    set title = replace(replace(replace(title, 'Armina Reka', 'Arminareka'), 'ARMINA REKA', 'ARMINAREKA'), 'armina reka', 'arminareka'),
        excerpt = replace(replace(replace(excerpt, 'Armina Reka', 'Arminareka'), 'ARMINA REKA', 'ARMINAREKA'), 'armina reka', 'arminareka'),
        content = replace(replace(replace(content, 'Armina Reka', 'Arminareka'), 'ARMINA REKA', 'ARMINAREKA'), 'armina reka', 'arminareka');
  end if;
  if to_regclass('public.packages') is not null then
    update public.packages
    set name = replace(replace(replace(name, 'Armina Reka', 'Arminareka'), 'ARMINA REKA', 'ARMINAREKA'), 'armina reka', 'arminareka'),
        description = replace(replace(replace(description, 'Armina Reka', 'Arminareka'), 'ARMINA REKA', 'ARMINAREKA'), 'armina reka', 'arminareka'),
        facilities = replace(replace(replace(facilities, 'Armina Reka', 'Arminareka'), 'ARMINA REKA', 'ARMINAREKA'), 'armina reka', 'arminareka'),
        hotel = replace(replace(replace(hotel, 'Armina Reka', 'Arminareka'), 'ARMINA REKA', 'ARMINAREKA'), 'armina reka', 'arminareka'),
        itinerary = replace(replace(replace(itinerary, 'Armina Reka', 'Arminareka'), 'ARMINA REKA', 'ARMINAREKA'), 'armina reka', 'arminareka'),
        requirements = replace(replace(replace(requirements, 'Armina Reka', 'Arminareka'), 'ARMINA REKA', 'ARMINAREKA'), 'armina reka', 'arminareka');
  end if;
  if to_regclass('public.gallery') is not null then
    update public.gallery
    set caption = replace(replace(replace(caption, 'Armina Reka', 'Arminareka'), 'ARMINA REKA', 'ARMINAREKA'), 'armina reka', 'arminareka'),
        alt_text = replace(replace(replace(alt_text, 'Armina Reka', 'Arminareka'), 'ARMINA REKA', 'ARMINAREKA'), 'armina reka', 'arminareka');
  end if;
end $$;

notify pgrst, 'reload schema';
