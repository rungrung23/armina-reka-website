import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    const bearer = request.headers.get("authorization")?.replace(/^Bearer\\s+/i, "");
    if (!bearer) return NextResponse.json({ connected: false, error: "Sesi Admin tidak ditemukan." }, { status: 401 });

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!supabaseUrl || !anonKey) return NextResponse.json({ connected: false, error: "Konfigurasi Supabase belum lengkap." }, { status: 500 });

    const supabase = createClient(supabaseUrl, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await supabase.auth.getUser(bearer);
    if (error || !data.user) return NextResponse.json({ connected: false, error: "Sesi Admin tidak valid. Login ulang." }, { status: 401 });

    const clientId = process.env.YOUTUBE_CLIENT_ID;
    const clientSecret = process.env.YOUTUBE_CLIENT_SECRET;
    const refreshToken = process.env.YOUTUBE_REFRESH_TOKEN;
    if (!clientId || !clientSecret || !refreshToken) {
      return NextResponse.json({ connected: false, error: "Environment variable YouTube belum lengkap di Vercel." });
    }

    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ client_id: clientId, client_secret: clientSecret, refresh_token: refreshToken, grant_type: "refresh_token" }),
      cache: "no-store"
    });
    const tokenData = await tokenResponse.json();
    if (!tokenResponse.ok || !tokenData.access_token) {
      return NextResponse.json({ connected: false, error: tokenData.error_description || tokenData.error || "Google menolak refresh token." });
    }

    const channelResponse = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true", {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
      cache: "no-store"
    });
    const channelData = await channelResponse.json();
    if (!channelResponse.ok) {
      return NextResponse.json({ connected: false, error: channelData.error?.message || "Gagal memeriksa channel YouTube." });
    }
    const channel = channelData.items?.[0];
    if (!channel) return NextResponse.json({ connected: false, error: "Akun Google terotorisasi, tetapi channel YouTube tidak ditemukan." });

    return NextResponse.json({ connected: true, channelTitle: channel.snippet?.title || "Channel YouTube Arminareka" }, { headers: { "Cache-Control": "no-store" } });
  } catch (error: any) {
    return NextResponse.json({ connected: false, error: error.message || "Gagal memeriksa koneksi YouTube." }, { status: 500 });
  }
}
