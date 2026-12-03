import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"Arminareka Duren Sawit | Haji & Umrah",description:"Informasi paket perjalanan Haji dan Umrah Arminareka Duren Sawit."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="id"><body>{children}</body></html>}