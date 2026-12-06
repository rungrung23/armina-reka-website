import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

async function authorize(request: NextRequest) {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) throw new Error("Sesi admin tidak ditemukan. Silakan login ulang.");
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Konfigurasi Supabase server belum lengkap.");
  const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await client.auth.getUser(token);
  if (error || !data.user) throw new Error("Sesi admin tidak valid. Silakan login ulang.");
}

async function getYoutubeAccessToken() {
  const clientId = process.env.YOUTUBE_CLIENT_ID;
  const clientSecret = process.env.YOUTUBE_CLIENT_SECRET;
  const refreshToken = process.env.YOUTUBE_REFRESH_TOKEN;
  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error("Integrasi YouTube belum dikonfigurasi. Tambahkan YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET, dan YOUTUBE_REFRESH_TOKEN di Vercel.");
  }
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: clientId, client_secret: clientSecret, refresh_token: refreshToken, grant_type: "refresh_token" })
  });
  const data = await response.json();
  if (!response.ok || !data.access_token) throw new Error(data.error_description || data.error || "Gagal menghubungkan akun YouTube.");
  return data.access_token as string;
}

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
    await authorize(request);
    const body = await request.json();
    const title = String(body.title || "").trim();
    const description = String(body.description || "").trim();
    const mimeType = String(body.mimeType || "");
    const size = Number(body.size);
    const privacyStatus = ["public", "unlisted", "private"].includes(body.privacyStatus) ? body.privacyStatus : "unlisted";
    if (!title) return NextResponse.json({ error: "Judul video wajib diisi." }, { status: 400 });
    if (!mimeType.startsWith("video/") || !Number.isFinite(size) || size <= 0) return NextResponse.json({ error: "File video tidak valid." }, { status: 400 });
    const accessToken = await getYoutubeAccessToken();
    const response = await fetch("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status&notifySubscribers=false", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Type": mimeType,
        "X-Upload-Content-Length": String(size)
      },
      body: JSON.stringify({
        snippet: { title, description, categoryId: "19" },
        status: { privacyStatus, selfDeclaredMadeForKids: false }
      })
    });
    const uploadUrl = response.headers.get("location");
    if (!response.ok || !uploadUrl) {
      const detail = await response.text();
      return NextResponse.json({ error: youtubeErrorMessage(detail) }, { status: response.status === 400 ? 400 : 502 });
    }
    return NextResponse.json({ uploadUrl });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Gagal memulai upload YouTube." }, { status: 500 });
  }
}
