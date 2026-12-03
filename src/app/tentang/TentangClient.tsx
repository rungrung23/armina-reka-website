"use client";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import {useEffect,useState} from "react";
import {supabase} from "@/lib/supabase";

export default function TentangClient(){
 const [settings,setSettings]=useState<any>(null);
 const [ownerProfile,setOwnerProfile]=useState<{image_url:string;alt_text?:string|null}|null>(null);
 useEffect(()=>{async function load(){if(!supabase)return;const [{data},{data:ownerPhoto}]=await Promise.all([supabase.from("site_settings").select("*").eq("id",1).maybeSingle(),supabase.from("gallery").select("image_url,alt_text").eq("published",true).eq("caption","Pemilik Kemitraan Arminareka Duren Sawit").order("created_at",{ascending:false}).limit(1).maybeSingle()]);if(data)setSettings(data);if(ownerPhoto)setOwnerProfile(ownerPhoto)}void load()},[]);
 return <>
  <div className="topbar"><div className="container">Haji & Umrah · Duren Sawit, Jakarta Timur</div></div>
  <header className="container nav">
   <Link href="/" className="brand"><BrandLogo className="brand-logo"/></Link>
   <nav className="navlinks"><Link href="/">Home</Link><Link href="/#paket">Paket Umroh & Haji</Link><Link href="/#artikel">Artikel</Link><Link href="/#kontak">Kontak</Link></nav>
  </header>
  <section className="about-hero"><div className="container">
   <div className="eyebrow">Tentang Kami</div>
   <h1>Setiap langkah menuju Baitullah adalah perjalanan yang dipilih Allah.</h1>
   <p>Wujudkan impian suci menuju Baitullah bersama Arminareka Perdana.</p>
  </div></section>
  <section className="section"><div className="container about-content">
   <div><div className="eyebrow">Profil Perusahaan</div><h2>{settings?.company_name||"Arminareka Perdana"}</h2></div>
   <div><p className="muted">{settings?.about_full||settings?.about_short||"Arminareka Perdana merupakan Penyelenggara Perjalanan Ibadah Umrah (PPIU) dan Penyelenggara Ibadah Haji Khusus (PIHK) yang telah mendampingi jamaah Indonesia dengan pelayanan profesional, amanah, dan terpercaya."}</p>
   <p className="muted">Dalam presentasi perusahaan, Arminareka menyebut telah berpengalaman lebih dari 36 tahun, sejak tahun 1990.</p></div>
  </div></section>
  {ownerProfile&&<section className="section soft"><div className="container about-content owner-profile"><div><img src={ownerProfile.image_url} alt={ownerProfile.alt_text||"Pemilik Kemitraan Arminareka Duren Sawit"} style={{width:"100%",maxWidth:"360px",maxHeight:"520px",borderRadius:"16px",objectFit:"cover"}}/></div><div><div className="eyebrow">Kemitraan Duren Sawit</div><h2>Pemilik Kemitraan Arminareka Duren Sawit</h2><p className="muted">Mendampingi masyarakat Duren Sawit dalam mendapatkan informasi dan layanan perjalanan ibadah Umroh dan Haji bersama Arminareka.</p></div></div></section>}
  <section className="section soft"><div className="container">
   <div className="eyebrow">Arminareka dalam Angka</div><h2>Kepercayaan yang terus bertumbuh.</h2>
   <p className="muted">Angka berikut ditampilkan dalam presentasi perusahaan untuk periode 2022–2026.</p>
   <div className="about-stats"><div className="feature"><strong>127.000+</strong><b>Jamaah memilih Arminareka</b><p className="muted">Jumlah jamaah yang disebut telah memilih Arminareka.</p></div><div className="feature"><strong>121.000+</strong><b>Jamaah Umroh</b><p className="muted">Tercatat dalam presentasi untuk tahun 2022–2026.</p></div><div className="feature"><strong>6.987</strong><b>Jamaah Haji Khusus</b><p className="muted">Tercatat dalam presentasi untuk tahun 2022–2026.</p></div></div>
  </div></section>
  <section className="section"><div className="container">
   <div className="eyebrow">Mengapa Memilih Arminareka Perdana</div><h2>Pendampingan perjalanan ibadah.</h2>
   <div className="about-grid">
    <article className="feature"><b>Berizin resmi</b><p className="muted">Presentasi perusahaan mencantumkan izin PPIU Nomor U.511 Tahun 2021 dan PIHK Nomor 399 Tahun 2021.</p></article>
    <article className="feature"><b>Berpengalaman</b><p className="muted">Pengalaman melayani jamaah dari seluruh Indonesia sejak 1990.</p></article>
    <article className="feature"><b>Pendampingan profesional</b><p className="muted">Pendampingan pembimbing ibadah, tour leader, dan tim operasional berpengalaman.</p></article>
    <article className="feature"><b>Hotel pilihan</b><p className="muted">Pilihan hotel bintang 4 dan 5 di Makkah dan Madinah, sesuai program perjalanan.</p></article>
    <article className="feature"><b>Maskapai pilihan</b><p className="muted">Presentasi menyebut pilihan maskapai internasional, termasuk penerbangan langsung tanpa transit untuk program tertentu.</p></article>
    <article className="feature"><b>Kepastian keberangkatan</b><p className="muted">Sistem operasional dan pengaturan jadwal keberangkatan yang jelas.</p></article>
   </div>
  </div></section>
  <section className="section soft"><div className="container">
   <div className="eyebrow">Fasilitas & Pelayanan</div><h2>Persiapan perjalanan yang menyeluruh.</h2>
   <div className="about-grid">
    <article className="feature"><b>Visa Umroh resmi</b><p className="muted">Pengurusan visa Umroh sesuai ketentuan melalui sistem resmi.</p></article>
    <article className="feature"><b>Akomodasi Makkah & Madinah</b><p className="muted">Pilihan hotel sesuai program dan kebutuhan jamaah.</p></article>
    <article className="feature"><b>Konsumsi 3 kali sehari</b><p className="muted">Menu makanan Indonesia dan internasional dengan memperhatikan kualitas, kebersihan, dan kebutuhan jamaah.</p></article>
    <article className="feature"><b>Maskapai & transportasi</b><p className="muted">Maskapai pilihan dan transportasi bus ber-AC selama perjalanan di Arab Saudi.</p></article>
    <article className="feature"><b>Bimbingan manasik</b><p className="muted">Pembekalan teori dan praktik manasik sebelum keberangkatan.</p></article>
    <article className="feature"><b>Tour leader & muthawif</b><p className="muted">Pendampingan selama perjalanan dan pelaksanaan rangkaian ibadah.</p></article>
    <article className="feature"><b>Handling bandara & city tour</b><p className="muted">Bantuan proses check-in, bagasi, kepulangan, dan program city tour sesuai paket.</p></article>
    <article className="feature"><b>Air Zamzam</b><p className="muted">Presentasi menyebut fasilitas air Zamzam 5 liter sesuai ketentuan pemerintah Saudi sebagai bagian dari fasilitas perjalanan.</p></article>
   </div>
  </div></section>
  <section className="section"><div className="container">
   <div className="eyebrow">Proses Pendaftaran Umroh</div><h2>Langkah menuju keberangkatan.</h2>
   <ol className="about-steps">
    <li><b>Pendaftaran</b><p className="muted">Mengisi formulir dan melakukan setoran awal sesuai paket.</p></li>
    <li><b>Booking seat</b><p className="muted">Pembayaran booking seat untuk mengamankan jadwal keberangkatan.</p></li>
    <li><b>Pemberkasan dokumen</b><p className="muted">Melengkapi paspor dan dokumen pendukung lainnya.</p></li>
    <li><b>Pelunasan</b><p className="muted">Pelunasan mengikuti batas waktu dan ketentuan paket yang dipilih.</p></li>
    <li><b>Berangkat ke Tanah Suci</b><p className="muted">Mengikuti manasik dan briefing sebelum keberangkatan.</p></li>
   </ol>
  </div></section>
  <section className="section soft"><div className="container about-cta">
   <h2>Ingin mengetahui program Umroh dan Haji?</h2><p className="muted">Hubungi tim Armina Reka Duren Sawit untuk konsultasi informasi paket dan persiapan perjalanan.</p>
   <a className="btn gold" href={"https://wa.me/"+(settings?.whatsapp||"08211051970").replace(/\D/g,"")+"?text=Saya%20mau%20konsultasi%20Umroh%20%26%20Haji"} target="_blank" rel="noopener noreferrer">Konsultasi melalui WhatsApp</a>
   <p className="muted">Kantor: {settings?.address||"Jl. Delima 3 Blok 9 RT 15/03 No. 187, Duren Sawit, Jakarta Timur"}.</p>
   <Link href="/" className="btn outline">Kembali ke Beranda</Link>
  </div></section>
  <a className="whatsapp-float" href="https://wa.me/62821051970?text=Saya%20mau%20konsultasi%20Umroh%20%26%20Haji" target="_blank" rel="noopener noreferrer" aria-label="Konsultasi Umroh dan Haji melalui WhatsApp"><span className="whatsapp-icon" aria-hidden="true">✆</span><span><b>Konsultasi WA</b><small>Chat kami di sini</small></span></a>
  <footer className="site-footer">
 <div className="container footer-grid">
  <div className="footer-brand">
   <Link href="/" className="footer-logo"><BrandLogo className="footer-logo-img"/></Link>
   <p>Sahabat perjalanan ibadah Anda. Informasi dan konsultasi perjalanan Umroh & Haji bersama Armina Reka Duren Sawit.</p>
   <div className="footer-social" aria-label="Media sosial">
    <span className="social-icon" title="Facebook" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V10H7.7v3h2.7v8h3.1Z"/></svg></span>
    <span className="social-icon" title="Instagram" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.8" cy="6.7" r="1.2"/></svg></span>
    <span className="social-icon" title="TikTok" aria-label="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h3c.2 2 1.4 3.5 3.5 4v3.1a9 9 0 0 1-3.5-1.2v6.2a6 6 0 1 1-6-6c.5 0 1 .1 1.5.2v3.2a3 3 0 1 0 1.5 2.6V3Z"/></svg></span>
   </div>
  </div>
  <div className="footer-col"><h3>Jelajahi</h3><Link href="/">Home</Link><Link href="/tentang">Tentang Perusahaan</Link><Link href="/#paket">Paket Umroh & Haji</Link><Link href="/artikel">Artikel</Link><Link href="/#kontak">Kontak</Link></div>
  <div className="footer-col"><h3>Hubungi Kami</h3><p><b>Alamat kantor</b><br/>Jl. Delima 3 Blok 9 RT 15/03 No. 187, Duren Sawit, Jakarta Timur</p><a href="https://wa.me/62821051970?text=Saya%20mau%20konsultasi%20Umroh%20%26%20Haji" target="_blank" rel="noopener noreferrer">WhatsApp: 0821-1051-970</a><span className="footer-note">Konsultasi informasi paket dan jadwal perjalanan.</span></div>
 </div>
 <div className="container footer-bottom"><span>© {new Date().getFullYear()} Armina Reka. Hak cipta dilindungi.</span><span>Duren Sawit · Jakarta Timur</span></div>
</footer>
 </>;
}
