"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {supabase,TravelPackage} from "@/lib/supabase";
import BrandLogo from "@/components/BrandLogo";

export default function Home(){
 const [items,setItems]=useState<TravelPackage[]>([]);
 const [loading,setLoading]=useState(true);
 useEffect(()=>{async function run(){if(!supabase){setLoading(false);return}const {data}=await supabase.from("packages").select("*").eq("published",true).order("created_at",{ascending:false});setItems((data||[]) as TravelPackage[]);setLoading(false)}run()},[]);
 return <>
  <div className="topbar"><div className="container">Haji & Umrah · Duren Sawit, Jakarta Timur</div></div>
  <header className="container nav">
   <Link href="/" className="brand"><BrandLogo className="brand-logo"/></Link>
   <nav className="navlinks">
    <a href="#home">Home</a>
    <Link href="/tentang">Tentang Perusahaan</Link>
    <a href="#paket">Paket Umroh & Haji</a>
    <a href="#artikel">Artikel</a>
    <a href="#kontak">Kontak</a>
   </nav>
  </header>
  <section className="hero" id="home"><div className="container">
   <div className="eyebrow">Perjalanan Ibadah yang Terencana</div>
   <h1>Menjemput panggilan suci dengan tenang dan nyaman.</h1>
   <p>Temukan pilihan paket Haji dan Umrah bersama Armina Reka Duren Sawit. Informasi perjalanan yang jelas untuk membantu persiapan ibadah Anda.</p>
   <a className="btn gold" href="#paket">Lihat Paket Perjalanan</a>
  </div></section>
  <section className="section soft" id="tentang"><div className="container about-preview">
   <div className="eyebrow">Tentang Perusahaan</div><h2>Lebih dari 36 tahun mendampingi perjalanan menuju Baitullah.</h2>
   <p className="muted">Arminareka Perdana merupakan Penyelenggara Perjalanan Ibadah Umrah (PPIU) dan Penyelenggara Ibadah Haji Khusus (PIHK). Berbekal pengalaman sejak 1990, perusahaan menghadirkan pendampingan ibadah dengan layanan profesional, amanah, dan terpercaya.</p>
   <div className="about-highlights"><div><strong>36+ tahun</strong><span>pengalaman sejak 1990</span></div><div><strong>127.000+</strong><span>jamaah telah memilih Arminareka</span></div><div><strong>PPIU & PIHK</strong><span>izin yang dicantumkan dalam profil perusahaan</span></div></div>
   <Link className="btn outline" href="/tentang">Selengkapnya tentang perusahaan</Link>
  </div></section>
  <section className="section" id="paket"><div className="container">
   <div className="eyebrow">Pilihan Perjalanan</div><h2>Paket Umroh & Haji</h2>
   {loading?<div className="empty">Memuat paket...</div>:items.length?<div className="cards">{items.map(p=><article className="package" key={p.id}>
    <div className="poster">{p.poster_url?<img src={p.poster_url} alt={p.name}/>:<b>{p.name}</b>}</div>
    <div className="packagebody"><div className="eyebrow">{p.category}</div><h3>{p.name}</h3><div className="meta">{p.departure_date} · {p.duration}</div><div className="price">{p.price||"Hubungi kami"}</div><Link className="btn outline" href={"/paket/"+p.slug}>Detail Paket</Link></div>
   </article>)}</div>:<div className="empty">Paket perjalanan terbaru akan segera ditampilkan. Hubungi tim kami untuk informasi.</div>}
  </div></section>
  <section className="section soft" id="artikel"><div className="container">
   <div className="eyebrow">Wawasan & Informasi</div><h2>Artikel & Panduan Umroh</h2>
   <p className="muted">Informasi untuk membantu Anda mempersiapkan perjalanan ibadah dengan lebih baik.</p>
   <div className="article-grid">
    <article className="article-card"><Link href="/artikel/persiapan-umroh-dokumen-dan-perlengkapan"><img src="https://images.unsplash.com/photo-1693590614566-1d3ea9ef32f7?auto=format&fit=crop&w=1200&q=80" alt="Suasana Masjidil Haram di Makkah"/><div className="article-body"><span className="article-category">Persiapan Umroh</span><h3>Persiapan Umroh: Dokumen dan Perlengkapan yang Perlu Diperhatikan</h3><p className="muted">Kenali dokumen perjalanan dan perlengkapan dasar agar persiapan menuju Tanah Suci lebih tertata.</p><span className="article-read">Baca artikel →</span></div></Link></article>
    <article className="article-card"><Link href="/artikel/mengenal-fasilitas-dan-layanan-umroh"><img src="https://images.unsplash.com/photo-1605976528013-638e49b6599f?auto=format&fit=crop&w=1200&q=80" alt="Masjid Nabawi di Madinah"/><div className="article-body"><span className="article-category">Layanan</span><h3>Mengenal Fasilitas dan Layanan dalam Perjalanan Umroh</h3><p className="muted">Kenali layanan akomodasi, konsumsi, transportasi dan bimbingan perjalanan.</p><span className="article-read">Baca artikel →</span></div></Link></article>
    <article className="article-card"><Link href="/artikel/tahapan-pendaftaran-umroh"><img src="https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?auto=format&fit=crop&w=1200&q=80" alt="Jamaah di Masjidil Haram"/><div className="article-body"><span className="article-category">Pendaftaran</span><h3>5 Tahapan Pendaftaran Umroh hingga Waktu Keberangkatan</h3><p className="muted">Pahami alur pendaftaran sampai persiapan keberangkatan.</p><span className="article-read">Baca artikel →</span></div></Link></article>
   </div>
   <div className="article-more"><Link className="btn outline" href="/artikel">Lihat Semua Artikel</Link></div>
  </div></section>
  <section className="section" id="kontak"><div className="container">
   <div className="eyebrow">Hubungi Kami</div><h2>Siapkan perjalanan ibadah Anda.</h2>
   <p className="muted">Kunjungi kantor Armina Reka Duren Sawit untuk informasi paket, jadwal keberangkatan, dan konsultasi perjalanan.</p>
   <p className="muted"><b>Alamat kantor:</b> Jl. Delima 3 Blok 9 RT 15/03 No. 187, Duren Sawit, Jakarta Timur.</p>
  </div></section>
  <a className="whatsapp-float" href="https://wa.me/62821051970?text=Saya%20mau%20konsultasi%20Umroh%20%26%20Haji" target="_blank" rel="noopener noreferrer" aria-label="Konsultasi Umroh dan Haji melalui WhatsApp">
   <span className="whatsapp-icon" aria-hidden="true">✆</span>
   <span><b>Konsultasi WA</b><small>Chat kami di sini</small></span>
  </a>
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