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

-- Seed tiga artikel awal Armina Reka ke Supabase.
-- Aman dijalankan berulang kali: slug yang sudah ada tidak akan diduplikasi.
insert into public.articles
  (title, slug, category, excerpt, content, image_url, published)
values
(
  'Persiapan Umroh: Dokumen dan Perlengkapan yang Perlu Diperhatikan',
  'persiapan-umroh-dokumen-dan-perlengkapan',
  'Persiapan Umroh',
  'Kenali dokumen perjalanan dan perlengkapan dasar agar persiapan menuju Tanah Suci lebih tertata.',
  'Persiapkan dokumen perjalanan
Dalam materi Arminareka, calon jamaah diingatkan untuk melengkapi paspor dan dokumen pendukung sebelum keberangkatan. Simpan dokumen penting dengan rapi agar mudah ditemukan saat proses perjalanan.

Perhatikan perlengkapan pribadi
Materi perusahaan juga memperlihatkan perlengkapan Umroh untuk jamaah laki-laki dan perempuan, seperti koper, tas kabin, pakaian ibadah, sajadah, buku doa, dan tas selempang.

Ikuti arahan tim perjalanan
Persyaratan dapat berbeda sesuai program dan ketentuan yang berlaku. Pastikan daftar dokumen, vaksinasi, dan perlengkapan yang diperlukan dikonfirmasi kepada tim Armina Reka sebelum keberangkatan.',
  'https://images.unsplash.com/photo-1693590614566-1d3ea9ef32f7?auto=format&fit=crop&w=1200&q=80',
  true
),
(
  'Mengenal Fasilitas dan Layanan dalam Perjalanan Umroh',
  'mengenal-fasilitas-dan-layanan-umroh',
  'Layanan',
  'Mulai dari akomodasi, konsumsi, transportasi hingga bimbingan manasik, kenali layanan yang dijelaskan dalam katalog Arminareka.',
  'Akomodasi dan konsumsi
Katalog Arminareka menjelaskan pilihan akomodasi di Makkah dan Madinah serta konsumsi tiga kali sehari. Jenis hotel dan detail fasilitas mengikuti paket yang dipilih.

Transportasi dan pendampingan
Materi perusahaan menyebut penggunaan maskapai pilihan, bus ber-AC di Arab Saudi, tour leader, serta muthawif atau pembimbing ibadah untuk mendampingi jamaah.

Layanan pendukung
Layanan yang dicantumkan juga meliputi pengurusan visa, handling bandara, city tour, bimbingan manasik, perlengkapan Umroh, dan air Zamzam sesuai ketentuan program. Mintalah rincian tertulis untuk paket yang diminati.',
  'https://images.unsplash.com/photo-1605976528013-638e49b6599f?auto=format&fit=crop&w=1200&q=80',
  true
),
(
  '5 Tahapan Pendaftaran Umroh hingga Waktu Keberangkatan',
  'tahapan-pendaftaran-umroh',
  'Pendaftaran',
  'Pahami alur pendaftaran, booking seat, pemberkasan dokumen, pelunasan, dan briefing sebelum berangkat.',
  '1. Pendaftaran
Calon jamaah melakukan pendaftaran dan mengisi formulir sesuai arahan penyelenggara. Pastikan data diri ditulis dengan benar.

2. Booking seat
Tahap berikutnya adalah pembayaran booking seat sesuai program yang dipilih dan ketentuan yang berlaku.

3. Pemberkasan dokumen
Lengkapi paspor dan dokumen pendukung lainnya. Tim administrasi akan membantu proses pemeriksaan dokumen.

4. Pelunasan
Pelunasan dilakukan mengikuti batas waktu dan ketentuan paket. Minta jadwal pembayaran tertulis agar mudah dipantau.

5. Manasik dan keberangkatan
Sebelum berangkat, jamaah mengikuti manasik dan briefing perjalanan, kemudian menjalani proses keberangkatan sesuai jadwal yang telah ditetapkan.',
  'https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?auto=format&fit=crop&w=1200&q=80',
  true
)
on conflict (slug) do nothing;

notify pgrst, 'reload schema';
