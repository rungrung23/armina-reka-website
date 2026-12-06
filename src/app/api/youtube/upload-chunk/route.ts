import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

function youtubeErrorMessage(raw: string) {
  try {
    const parsed = JSON.parse(raw);
    const apiError = parsed.error || parsed;
    const reason = apiError.errors?.[0]?.reason || apiError.reason;
    if (reason === "uploadLimitExceeded") {
      return "Batas upload harian channel YouTube sudah tercapai. Ini batas dari YouTube, bukan error website atau kuota Google Cloud. Coba upload kembali setelah 24 jam. Jika sering terjadi, verifikasi channel di YouTube Studio.";
    }
    return apiError.errors?.[0]?.message || apiError.message || raw;
  } catch {
    return raw;
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
    if (!token) return NextResponse.json({ error: "Sesi admin tidak ditemukan." }, { status: 401 });
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return NextResponse.json({ error: "Konfigurasi Supabase belum lengkap." }, { status: 500 });
    const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data.user) return NextResponse.json({ error: "Sesi admin tidak valid." }, { status: 401 });

    const uploadUrl = request.headers.get("x-youtube-upload-url") || "";
    let parsed: URL;
    try { parsed = new URL(uploadUrl); } catch { return NextResponse.json({ error: "Sesi upload YouTube tidak valid." }, { status: 400 }); }
    if (!["www.googleapis.com", "youtube.googleapis.com"].includes(parsed.hostname) || !parsed.pathname.startsWith("/upload/youtube/v3/videos")) {
      return NextResponse.json({ error: "Alamat upload YouTube tidak diizinkan." }, { status: 400 });
    }
    const contentRange = request.headers.get("content-range");
    const contentType = request.headers.get("content-type") || "application/octet-stream";
    if (!contentRange || !contentType.startsWith("video/")) return NextResponse.json({ error: "Header upload tidak lengkap." }, { status: 400 });
    const bytes = await request.arrayBuffer();
    if (!bytes.byteLength || bytes.byteLength > 4 * 1024 * 1024) return NextResponse.json({ error: "Ukuran potongan harus 1–4 MB." }, { status: 413 });

    const clientId = process.env.YOUTUBE_CLIENT_ID;
    const clientSecret = process.env.YOUTUBE_CLIENT_SECRET;
    const refreshToken = process.env.YOUTUBE_REFRESH_TOKEN;
    if (!clientId || !clientSecret || !refreshToken) return NextResponse.json({ error: "Integrasi YouTube belum dikonfigurasi di Vercel." }, { status: 503 });
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ client_id: clientId, client_secret: clientSecret, refresh_token: refreshToken, grant_type: "refresh_token" })
    });
    const tokenData = await tokenResponse.json();
    if (!tokenResponse.ok || !tokenData.access_token) return NextResponse.json({ error: tokenData.error_description || "Gagal memperbarui token YouTube." }, { status: 502 });

    const response = await fetch(uploadUrl, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
        "Content-Type": contentType,
        "Content-Range": contentRange
      },
      body: bytes
    });
    const responseText = await response.text();
    let video: any = null;
    if (response.status === 200 || response.status === 201) {
      try { video = JSON.parse(responseText); } catch { return NextResponse.json({ error: "YouTube mengembalikan respons yang tidak dapat dibaca." }, { status: 502 }); }
      return NextResponse.json({ done: true, video });
    }
    if (response.status === 308) return NextResponse.json({ done: false });
    return NextResponse.json({ error: youtubeErrorMessage(responseText) }, { status: response.status === 400 ? 400 : 502 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Upload video gagal." }, { status: 500 });
  }
}
