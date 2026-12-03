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
   <div className="eyebrow">Wawasan & Informasi</div><h2>Artikel</h2>
   <p className="muted">Temukan informasi, panduan persiapan, dan wawasan seputar perjalanan ibadah Umroh dan Haji.</p>
   <div className="empty">Artikel terbaru akan segera hadir.</div>
  </div></section>
  <section className="section" id="kontak"><div className="container">
   <div className="eyebrow">Hubungi Kami</div><h2>Siapkan perjalanan ibadah Anda.</h2>
   <p className="muted">Kunjungi kantor Armina Reka Duren Sawit untuk informasi paket, jadwal keberangkatan, dan konsultasi perjalanan.\nJl. Delima 3 Blok 9 RT 15/03 No. 187.</p>
   <p className="muted">Alamat kantor: Jl. Delima 3 Blok 9 RT 15/03 No. 187.</p>
  </div></section>
  <a className="whatsapp-float" href="https://wa.me/62821051970?text=Saya%20mau%20konsultasi%20Umroh%20%26%20Haji" target="_blank" rel="noopener noreferrer" aria-label="Konsultasi Umroh dan Haji melalui WhatsApp">
   <span className="whatsapp-icon" aria-hidden="true">✆</span>
   <span><b>Konsultasi WA</b><small>Chat kami di sini</small></span>
  </a>
  <footer className="footer"><div className="container">© {new Date().getFullYear()} Armina Reka · Duren Sawit, Jakarta Timur</div></footer>
 </>;
}