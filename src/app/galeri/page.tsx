"use client";
import {useEffect,useState} from "react";
import SiteNavigation from "@/components/SiteNavigation";
import {supabase} from "@/lib/supabase";

type Media={id:string;title:string|null;caption:string|null;alt_text:string|null;image_url:string|null;media_type:string;video_id:string|null;video_url:string|null;thumbnail_url:string|null};
export default function GalleryPage(){
 const [items,setItems]=useState<Media[]>([]);
 const [loading,setLoading]=useState(true);
 useEffect(()=>{async function load(){if(!supabase){setLoading(false);return}const {data}=await supabase.from("gallery").select("id,title,caption,alt_text,image_url,media_type,video_id,video_url,thumbnail_url").eq("published",true).order("sort_order",{ascending:true}).order("created_at",{ascending:false});setItems((data||[]) as Media[]);setLoading(false)}void load()},[]);
 return <><SiteNavigation/><main className="section"><div className="container"><div className="eyebrow">Dokumentasi Perjalanan</div><h1>Galeri Arminareka</h1><p className="muted">Momen perjalanan ibadah dan kebersamaan jamaah Arminareka.</p>{loading?<div className="empty">Memuat galeri...</div>:items.length?<div className="article-grid gallery-grid">{items.map(item=><article className="article-card" key={item.id}>{item.media_type==="video"?(item.video_id?<div className="gallery-video"><iframe src={`https://www.youtube-nocookie.com/embed/${item.video_id}`} title={item.title||item.caption||"Video Arminareka"} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div>:item.video_url?<div className="gallery-video"><video src={item.video_url} controls playsInline preload="metadata"/></div>:null):item.image_url?<img src={item.image_url} alt={item.alt_text||item.caption||"Galeri Arminareka"}/>:null}<div className="article-body"><span className="article-category">{item.media_type==="video"?(item.video_id?"Video YouTube":"Video Arminareka"):"Dokumentasi"}</span><h3>{item.title||item.caption||"Momen Arminareka"}</h3>{item.media_type==="video"&&item.video_id&&item.video_url&&<a className="article-read" href={item.video_url} target="_blank" rel="noreferrer">Tonton di YouTube ↗</a>}</div></article>)}</div>:<div className="empty">Galeri perjalanan akan segera ditampilkan.</div>}</div></main></>;
}
