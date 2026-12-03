import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import {articles} from "@/lib/articles";
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}));}
export async function generateMetadata({params}:{params:{slug:string}}){const a=articles.find(x=>x.slug===params.slug);return {title:a? a.title+" | Armina Reka":"Artikel | Armina Reka",description:a?.excerpt||"Artikel Armina Reka"};}
export default function ArticleDetail({params}:{params:{slug:string}}){const a=articles.find(x=>x.slug===params.slug);if(!a)return <main className="container section"><h1>Artikel tidak ditemukan</h1><Link href="/artikel">Kembali ke artikel</Link></main>;return <>
<div className="topbar"><div className="container">Haji & Umrah · Duren Sawit, Jakarta Timur</div></div>
<header className="container nav"><Link href="/" className="brand"><BrandLogo className="brand-logo"/></Link><nav className="navlinks"><Link href="/">Home</Link><Link href="/tentang">Tentang Perusahaan</Link><Link href="/#paket">Paket Umroh & Haji</Link><Link href="/artikel">Artikel</Link></nav></header>
<section className="section"><article className="container article-detail"><Link className="article-back" href="/artikel">← Semua Artikel</Link><div className="article-category">{a.category}</div><h1>{a.title}</h1><p className="article-lead">{a.excerpt}</p><img className="article-cover" src={a.image} alt={a.alt}/>{a.body.map(([heading,body])=><section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}<p className="muted">Informasi dalam artikel ini disusun berdasarkan materi presentasi Arminareka yang diberikan. Detail persyaratan dan fasilitas dapat berubah mengikuti program serta ketentuan yang berlaku. Silakan konfirmasi kepada tim Armina Reka.</p><a className="btn gold" href="https://wa.me/62821051970?text=Saya%20mau%20konsultasi%20Umroh%20%26%20Haji" target="_blank" rel="noopener noreferrer">Konsultasi melalui WhatsApp</a></article></section>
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
</footer></>}
