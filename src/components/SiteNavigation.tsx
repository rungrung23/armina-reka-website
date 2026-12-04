"use client";
import {useState} from "react";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";

export default function SiteNavigation(){
 const [open,setOpen]=useState(false);
 const links=[{label:"Home",href:"/"},{label:"Tentang Perusahaan",href:"/tentang"},{label:"Paket Umroh & Haji",href:"/#paket"},{label:"Artikel",href:"/artikel"},{label:"Galeri",href:"/galeri"},{label:"Kontak",href:"/#kontak"}];
 return <header className="container nav site-nav">
  <Link href="/" className="brand" onClick={()=>setOpen(false)}><BrandLogo className="brand-logo"/></Link>
  <nav className="navlinks desktop-nav" aria-label="Navigasi utama">{links.map(link=><Link key={link.label} href={link.href}>{link.label}</Link>)}</nav>
  <button className="mobile-menu-toggle" type="button" aria-label={open?"Tutup menu":"Buka menu"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>
   <span></span><span></span><span></span>
  </button>
  {open&&<nav className="mobile-menu" aria-label="Menu mobile">{links.map(link=><Link key={link.label} href={link.href} onClick={()=>setOpen(false)}>{link.label}</Link>)}</nav>}
 </header>;
}
