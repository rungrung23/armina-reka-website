-- Armina Reka: add three 2027 Haji & Umrah packages
-- Run once in Supabase SQL Editor.
-- Safely upgrade an existing packages table without deleting existing records.
alter table public.packages
  add column if not exists category text not null default 'Umrah',
  add column if not exists departure_date text,
  add column if not exists duration text,
  add column if not exists price text,
  add column if not exists airline text,
  add column if not exists description text,
  add column if not exists facilities text,
  add column if not exists hotel text,
  add column if not exists itinerary text,
  add column if not exists requirements text,
  add column if not exists poster_url text,
  add column if not exists published boolean not null default true,
  add column if not exists created_at timestamptz not null default now();

-- Upload each original poster through /admin after these records exist.
insert into public.packages
(name,slug,category,departure_date,duration,price,airline,description,facilities,hotel,itinerary,requirements,poster_url,published)
values
(
 'Haji Plus 2027','haji-plus-2027','Haji','2027','Sesuai jadwal Haji 2027','Mulai USD 17.000',null,
 'Program Haji Plus 2027 dengan empat pilihan tipe kamar. Harga mengikuti tipe kamar yang dipilih.',
 'Quad / sekamar 4 orang: USD 17.000. Triple / sekamar 3 orang: USD 18.000. Double / sekamar 2 orang: USD 18.750. Double Plus / sekamar 2 orang: USD 20.250.',
 'Quad, Triple, dan Double Plus: Hotel Makkah, Madinah & Mina. Double: Hotel Makkah & Madinah.',
 'Jadwal dan rincian perjalanan mengikuti ketentuan penyelenggaraan Haji 2027.',
 'Hubungi kantor Armina Reka untuk persyaratan, jadwal resmi, dan ketersediaan paket.',
 null,true
),
(
 'Umroh Maulid 2027','umroh-maulid-2027','Umrah','19 Agustus 2027','9 hari','Mulai Rp 36.500.000','Lion Air',
 'Program Umroh Maulid 2027, keberangkatan 19 Agustus 2027 menggunakan Lion Air dengan landing Jeddah. DP Rp 3.500.000.',
 'DP Rp 3.500.000. Booking seat Rp 15.000.000. Quad / sekamar 4 orang: Rp 36.500.000. Triple / sekamar 3 orang: Rp 37.500.000. Double / sekamar 2 orang: Rp 40.200.000.',
 'Madinah: Deyar Al Eiman / Golden Tulip. Makkah: Arayyana / Ajyad Makareem.',
 'Rincian itinerary harian dapat dikonfirmasi kepada tim Arminareka.',
 'Paspor asli, foto e-KTP dan foto KK, BPJS Kesehatan atau KIS, vaksin meningitis dan vaksin polio.',
 null,true
),
(
 'Umroh Perdana 2027','umroh-perdana-2027','Umrah','15 Maret 2027','9 hari','Mulai Rp 41.300.000','Garuda',
 'Program Umroh Perdana Arminareka 2027, keberangkatan 15 Maret 2027 selama 9 hari, menggunakan Garuda dengan landing Madinah.',
 'Paket Mina. Hotel bintang 4 dan bintang 5. Booking seat Rp 15.000.000 per jamaah. Quad / sekamar 4 orang: Rp 41.300.000. Triple / sekamar 3 orang: Rp 43.400.000. Double / sekamar 2 orang: Rp 47.800.000.',
 'Madinah: Badr Maqam / Taibah Front / Nozol Royal Inn / setaraf. Makkah: Safwa Orchid / Mekkah Tower / setaraf.',
 'Rincian itinerary harian dapat dikonfirmasi kepada tim Arminareka.',
 'Paspor asli, foto e-KTP dan foto KK, BPJS Kesehatan atau KIS, vaksin meningitis dan vaksin polio. Pelunasan masuk 5 minggu sebelum keberangkatan.',
 null,true
)
on conflict (slug) do update set
 name=excluded.name,category=excluded.category,departure_date=excluded.departure_date,
 duration=excluded.duration,price=excluded.price,airline=excluded.airline,
 description=excluded.description,facilities=excluded.facilities,hotel=excluded.hotel,
 itinerary=excluded.itinerary,requirements=excluded.requirements,published=true;
