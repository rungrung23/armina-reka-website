import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";

export const runtime = "nodejs";

function page(title: string, message: string, refreshToken?: string, error = false) {
  const token = refreshToken || "";
  const safeToken = token.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const content = refreshToken
    ? `<p>Google telah memberikan refresh token. Salin token ini dan simpan langsung sebagai environment variable <b>YOUTUBE_REFRESH_TOKEN</b> di Vercel untuk kedua project Arminareka.</p><textarea id="token" readonly>${safeToken}</textarea><button onclick="navigator.clipboard.writeText(document.getElementById('token').value).then(()=>this.textContent='Tersalin')">Salin refresh token</button><p class="warning">Rahasia: jangan kirim token ini lewat chat, email, atau screenshot. Setelah disimpan di Vercel, tutup halaman ini.</p>`
    : `<p>${message}</p>`;
  const html = `<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>body{font:16px system-ui;background:#f5f7f5;color:#183328;display:grid;place-items:center;min-height:100vh;margin:0;padding:24px}.card{background:white;max-width:680px;width:100%;padding:32px;border-radius:18px;box-shadow:0 8px 32px #163b2418}h1{font-size:24px}textarea{width:100%;height:120px;box-sizing:border-box;padding:12px;border:1px solid #ccd7d0;border-radius:8px;overflow-wrap:anywhere}button{margin-top:12px;background:#17633e;color:white;border:0;padding:12px 18px;border-radius:8px;cursor:pointer}.warning{color:#a13d25;font-size:14px;margin-top:18px}</style><main class="card"><h1>${title}</h1>${content}</main></html>`;
  return new NextResponse(html, { status: error ? 400 : 200, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store, max-age=0", "Referrer-Policy": "no-referrer", "X-Content-Type-Options": "nosniff" } });
}

export async function GET(request: NextRequest) {
  try {
    const params = request.nextUrl.searchParams;
    const code = params.get("code");
    const state = params.get("state");
    const googleError = params.get("error");
    if (googleError) return page("Koneksi YouTube dibatalkan", "Google mengembalikan: " + googleError, undefined, true);
    if (!code || !state) return page("Koneksi YouTube gagal", "Kode otorisasi atau state tidak ditemukan.", undefined, true);

    const clientId = process.env.YOUTUBE_CLIENT_ID;
    const clientSecret = process.env.YOUTUBE_CLIENT_SECRET;
    if (!clientId || !clientSecret) return page("Konfigurasi belum lengkap", "YOUTUBE_CLIENT_ID dan YOUTUBE_CLIENT_SECRET belum dipasang di Vercel.", undefined, true);

    const [payload, signature] = state.split(".");
    if (!payload || !signature) return page("State tidak valid", "Silakan mulai koneksi ulang dari Admin.", undefined, true);
    const expected = createHmac("sha256", clientSecret).update(payload).digest("base64url");
    const actualBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expected);
    if (actualBuffer.length !== expectedBuffer.length || !timingSafeEqual(actualBuffer, expectedBuffer)) {
      return page("Validasi keamanan gagal", "State OAuth tidak cocok. Mulai koneksi ulang dari Admin.", undefined, true);
    }

    const stateData = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    const age = Date.now() - Number(stateData.createdAt);
    if (!Number.isFinite(age) || age < 0 || age > 10 * 60 * 1000 || stateData.origin !== request.nextUrl.origin) {
      return page("Sesi OAuth kedaluwarsa", "Mulai koneksi ulang dari Admin pada domain yang sama.", undefined, true);
    }

    const redirectUri = stateData.origin + "/api/youtube/oauth/callback";
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ code, client_id: clientId, client_secret: clientSecret, redirect_uri: redirectUri, grant_type: "authorization_code" })
    });
    const tokenData = await tokenResponse.json();
    if (!tokenResponse.ok) return page("Gagal mengambil token", tokenData.error_description || tokenData.error || "Google OAuth gagal.", undefined, true);
    if (!tokenData.refresh_token) return page("Refresh token tidak tersedia", "Google tidak mengembalikan refresh token. Cabut akses aplikasi di akun Google lalu ulangi koneksi dengan persetujuan baru.", undefined, true);

    return page("YouTube berhasil terhubung", "Simpan refresh token dengan aman.", tokenData.refresh_token);
  } catch (error: any) {
    return page("Koneksi YouTube gagal", error.message || "Terjadi kesalahan saat memproses OAuth.", undefined, true);
  }
}
