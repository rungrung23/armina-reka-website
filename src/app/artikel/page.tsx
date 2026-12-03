import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import {articles} from "@/lib/articles";
export const metadata={title:"Artikel & Panduan Umroh dan Haji | Armina Reka",description:"Kumpulan artikel dan panduan perjalanan Umroh dan Haji dari Armina Reka."};
export default function ArtikelPage(){return <>
<div className="topbar"><div className="container">Haji & Umrah · Duren Sawit, Jakarta Timur</div></div>
<header className="container nav"><Link href="/" className="brand"><BrandLogo className="brand-logo"/></Link><nav className="navlinks"><Link href="/">Home</Link><Link href="/tentang">Tentang Perusahaan</Link><Link href="/#paket">Paket Umroh & Haji</Link><Link href="/#kontak">Kontak</Link></nav></header>
<section className="about-hero"><div className="container"><div className="eyebrow">Wawasan & Informasi</div><h1>Artikel & Panduan Umroh dan Haji</h1><p>Informasi untuk menemani persiapan perjalanan ibadah Anda.</p></div></section>
<section className="section"><div className="container"><div className="article-grid">{articles.map(a=><article className="article-card" key={a.slug}><Link href={"/artikel/"+a.slug}><img src={a.image} alt={a.alt}/><div className="article-body"><span className="article-category">{a.category}</span><h3>{a.title}</h3><p className="muted">{a.excerpt}</p><span className="article-read">Baca artikel →</span></div></Link></article>)}</div></div></section>
<a className="whatsapp-float" href="https://wa.me/62821051970?text=Saya%20mau%20konsultasi%20Umroh%20%26%20Haji" target="_blank" rel="noopener noreferrer" aria-label="Konsultasi Umroh dan Haji melalui WhatsApp"><span className="whatsapp-icon" aria-hidden="true">✆</span><span><b>Konsultasi WA</b><small>Chat kami di sini</small></span></a>
<footer className="footer"><div className="container">© {new Date().getFullYear()} Armina Reka · Duren Sawit, Jakarta Timur</div></footer></>}
