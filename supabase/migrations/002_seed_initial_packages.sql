-- Armina Reka: initial package catalogue seed
-- Run this once in Supabase SQL Editor after applying 001_initial_schema.sql.
insert into public.packages
(name,slug,category,departure_date,duration,price,airline,description,facilities,hotel,itinerary,requirements,poster_url,published)
values
(
 'Haji Plus 2027','haji-plus-2027','Haji','2027','Sesuai jadwal Haji 2027','Mulai USD 17.000','',
 'Program Haji Plus 2027 dengan pilihan kamar Quad, Triple, Double, dan Double Plus. Harga mengikuti tipe kamar dan fasilitas hotel.',
 'Pilihan kamar: Quad (4 orang), Triple (3 orang), Double (2 orang), dan Double Plus. Hotel Makkah, Madinah, dan Mina tersedia sesuai tipe paket.',
 'Hotel Makkah, Madinah & Mina (sesuai tipe paket)',
 'Informasi jadwal dan rincian perjalanan dapat dikonfirmasi kepada tim Arminareka.',
 'Persyaratan dan ketentuan mengikuti ketentuan resmi penyelenggaraan Haji.',
 null,true
),
(
 'Umroh Maulid 2027','umroh-maulid-2027','Umrah','19 Agustus 2027','9 hari','Mulai Rp 36.500.000','Lion Air',
 'Program Umroh Maulid 2027. Keberangkatan 19 Agustus 2027 menggunakan Lion Air dengan kedatangan di Jeddah. DP Rp 3.500.000 termasuk dalam estimasi harga paket pada poster.',
 'Booking seat Rp 15.000.000. Pilihan kamar Quad Rp 36.500.000, Triple Rp 37.500.000, dan Double Rp 40.200.000. Harga pada poster disebut estimasi Paket Muzdalifah termasuk DP Rp 3,5 juta.',
 'Madinah: Deyar Al Eiman / Golden Tulip. Makkah: Arayyana / Ajyad Makareem.',
 'Rincian itinerary harian dapat diminta kepada tim Arminareka.',
 'Paspor asli, foto E-KTP dan foto KK, BPJS Kesehatan atau KIS, vaksin meningitis dan vaksin polio.',
 null,true
),
(
 'Umroh Perdana 2027','umroh-perdana-2027','Umrah','15 Maret 2027','9 hari','Mulai Rp 41.300.000','Garuda',
 'Program Umroh Perdana Arminareka 2027. Keberangkatan 15 Maret 2027, 9 hari, menggunakan Garuda dan landing Madinah.',
 'Paket Mina, pilihan hotel bintang 4 dan bintang 5. Booking seat Rp 15.000.000 per jamaah. Harga kamar Quad Rp 41.300.000, Triple Rp 43.400.000, dan Double Rp 47.800.000.',
 'Madinah: Badr Maqam / Taibah Front / Nozol Royal Inn / Setaraf. Makkah: Safwa Orchid / Mekkah Tower / Setaraf.',
 'Rincian itinerary harian dapat diminta kepada tim Arminareka.',
 'Paspor asli, foto E-KTP dan foto KK, BPJS Kesehatan atau KIS, vaksin meningitis dan vaksin polio. Pelunasan masuk 5 minggu sebelum keberangkatan.',
 null,true
)
on conflict (slug) do update set
 name=excluded.name,category=excluded.category,departure_date=excluded.departure_date,
 duration=excluded.duration,price=excluded.price,airline=excluded.airline,
 description=excluded.description,facilities=excluded.facilities,hotel=excluded.hotel,
 itinerary=excluded.itinerary,requirements=excluded.requirements,published=true;
