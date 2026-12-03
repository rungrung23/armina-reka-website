import type { Metadata } from "next";
import TentangClient from "./TentangClient";

export const metadata: Metadata = {
 title: "Tentang Perusahaan | Armina Reka Duren Sawit",
 description: "Kenali Arminareka Perdana, pengalaman, legalitas, layanan, dan pendampingan perjalanan ibadah Umrah dan Haji."
};

export default function TentangPage() {
 return <TentangClient />;
}
