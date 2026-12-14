"use client";

import Link from "next/link";

export default function PrivacyPolicyPage() {
  return <main style={{maxWidth:860,margin:"0 auto",padding:"48px 24px 80px",lineHeight:1.75,color:"#24352c"}}>
    <p style={{color:"#9a7b42",fontWeight:700,letterSpacing:".08em"}}>ARMINAREKA DUREN SAWIT</p>
    <h1 style={{fontSize:36,lineHeight:1.2}}>Kebijakan Privasi</h1>
    <p><b>Terakhir diperbarui: 14 Desember 2026</b></p>
    <p>Kebijakan Privasi ini menjelaskan bagaimana situs Arminareka Duren Sawit ("Situs") menangani informasi ketika Anda mengunjungi situs, menghubungi tim kami, atau ketika administrator yang berwenang menggunakan fitur pengelolaan galeri video YouTube.</p>

    <h2>1. Pengelola Situs dan Kontak</h2>
    <p>Situs ini dikelola untuk memberikan informasi paket dan layanan perjalanan ibadah Umrah dan Haji Arminareka Duren Sawit. Untuk pertanyaan mengenai privasi atau permintaan terkait informasi pribadi, hubungi kami melalui WhatsApp di <a href="https://wa.me/62821051970" target="_blank" rel="noreferrer">https://wa.me/62821051970</a> atau kunjungi kantor di Jl. Delima 3 Blok 9 RT 15/03 No. 187, Duren Sawit, Jakarta Timur.</p>

    <h2>2. Informasi yang Kami Tangani</h2>
    <ul>
      <li><b>Informasi yang Anda berikan secara langsung:</b> informasi yang Anda sampaikan ketika menghubungi kami melalui WhatsApp atau saluran komunikasi lain. Mohon hanya mengirimkan data yang diperlukan untuk pertanyaan atau layanan Anda.</li>
      <li><b>Informasi teknis:</b> browser, perangkat, alamat IP, dan data penggunaan dasar yang mungkin diproses oleh penyedia hosting atau keamanan untuk mengoperasikan dan melindungi Situs.</li>
      <li><b>Konten situs:</b> informasi paket, artikel, foto, dan video yang dikelola administrator untuk ditampilkan kepada pengunjung.</li>
      <li><b>Data akun administrator:</b> administrator yang masuk ke dashboard dapat diautentikasi melalui layanan Supabase. Data sesi digunakan untuk mengamankan akses dashboard.</li>
    </ul>

    <h2>3. Penggunaan YouTube API</h2>
    <p>Fitur galeri video memungkinkan administrator yang telah diberi wewenang mengunggah video ke channel YouTube Arminareka melalui YouTube Data API. Fitur ini meminta izin Google yang diperlukan untuk mengunggah video dan memeriksa channel YouTube yang terhubung.</p>
    <ul>
      <li>Akses Google digunakan untuk fungsi pengelolaan video oleh administrator, bukan untuk pengunjung umum.</li>
      <li>Situs dapat memproses token akses dan refresh token OAuth untuk menjaga koneksi yang telah diotorisasi. Token disimpan sebagai rahasia pada konfigurasi server dan tidak ditampilkan kepada pengunjung.</li>
      <li>Situs menyimpan informasi video yang diperlukan untuk menampilkan galeri, seperti judul, ID video, URL, dan thumbnail.</li>
      <li>Video ditayangkan melalui pemutar/embed YouTube. Saat Anda memutar video, YouTube dapat menerima informasi teknis sesuai kebijakan privasi dan ketentuan YouTube.</li>
      <li>Penggunaan dan transfer informasi yang diterima dari Google API oleh Situs mematuhi Google API Services User Data Policy, termasuk persyaratan Limited Use. Kami tidak menggunakan data Google API untuk iklan, menjualnya, atau menggunakannya untuk tujuan yang tidak terkait dengan fungsi yang Anda izinkan.</li>
    </ul>
    <p>Anda dapat meninjau atau mencabut akses aplikasi melalui pengaturan keamanan Akun Google: <a href="https://myaccount.google.com/permissions" target="_blank" rel="noreferrer">Google Account Permissions</a>. Pencabutan akses dapat menghentikan fitur upload video sampai administrator menghubungkan kembali akun.</p>

    <h2>4. Tujuan Penggunaan Informasi</h2>
    <p>Informasi digunakan untuk menyediakan informasi paket Umrah dan Haji, menanggapi pertanyaan, mengelola dan menampilkan konten galeri, menjaga keamanan dan kinerja Situs, serta memenuhi kewajiban hukum yang berlaku.</p>

    <h2>5. Penyedia Layanan dan Pembagian Informasi</h2>
    <p>Kami menggunakan penyedia layanan teknologi yang diperlukan untuk menjalankan Situs, termasuk hosting, basis data/autentikasi Supabase, dan layanan YouTube/Google untuk fitur video. Informasi hanya dibagikan sejauh diperlukan untuk menyediakan fungsi tersebut, berdasarkan instruksi atau izin yang relevan, atau jika diwajibkan oleh hukum. Kami tidak menjual informasi pribadi pengunjung.</p>

    <h2>6. Penyimpanan dan Keamanan</h2>
    <p>Kami menerapkan langkah pengamanan yang wajar, termasuk pembatasan akses dashboard dan penyimpanan kredensial integrasi sebagai rahasia server. Tidak ada sistem elektronik yang dapat dijamin aman sepenuhnya. Informasi disimpan selama diperlukan untuk tujuan yang dijelaskan dalam kebijakan ini atau sesuai kewajiban hukum.</p>

    <h2>7. Hak dan Pilihan Anda</h2>
    <p>Anda dapat menghubungi kami untuk meminta informasi mengenai data pribadi yang Anda berikan, memperbaiki informasi yang tidak akurat, atau menyampaikan permintaan penghapusan sepanjang dapat dipenuhi berdasarkan hukum dan kewajiban yang berlaku. Anda juga dapat mengatur izin Google melalui halaman izin Akun Google sebagaimana dijelaskan di atas.</p>

    <h2>8. Tautan dan Layanan Pihak Ketiga</h2>
    <p>Situs dapat memuat tautan atau pemutar dari WhatsApp, Google, dan YouTube. Layanan tersebut memiliki kebijakan privasi masing-masing. Kami menyarankan Anda membaca kebijakan penyedia terkait sebelum menggunakan layanan mereka.</p>

    <h2>9. Privasi Anak</h2>
    <p>Situs ini ditujukan untuk masyarakat umum dan bukan dirancang khusus untuk mengumpulkan informasi pribadi anak. Jika Anda meyakini seorang anak telah memberikan informasi pribadi kepada kami, silakan hubungi kami melalui kontak di atas.</p>

    <h2>10. Perubahan Kebijakan</h2>
    <p>Kami dapat memperbarui kebijakan ini ketika fitur, layanan, atau ketentuan hukum berubah. Versi terbaru akan dipublikasikan pada halaman ini beserta tanggal pembaruannya.</p>

    <p style={{marginTop:40}}><Link href="/">← Kembali ke Beranda</Link></p>
  </main>;
}
