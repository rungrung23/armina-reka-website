import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual, randomBytes } from "crypto";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

const allowedOrigins = [
  "https://arminarekadurensawitjakarta.com",
  "https://arminarekacibitungbekasi.com"
];

export async function GET(request: NextRequest) {
  try {
    const origin = request.nextUrl.origin;
    if (!allowedOrigins.includes(origin)) {
      return NextResponse.json({ error: "OAuth hanya dapat dimulai dari domain resmi Arminareka." }, { status: 403 });
    }

    const bearer = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
    if (!bearer) return NextResponse.json({ error: "Silakan login ke Admin terlebih dahulu." }, { status: 401 });

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!supabaseUrl || !anonKey) return NextResponse.json({ error: "Konfigurasi Supabase belum lengkap." }, { status: 500 });
    const supabase = createClient(supabaseUrl, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await supabase.auth.getUser(bearer);
    if (error || !data.user) return NextResponse.json({ error: "Sesi Admin tidak valid. Login ulang." }, { status: 401 });

    const clientId = process.env.YOUTUBE_CLIENT_ID;
    const clientSecret = process.env.YOUTUBE_CLIENT_SECRET;
    if (!clientId || !clientSecret) return NextResponse.json({ error: "Tambahkan YOUTUBE_CLIENT_ID dan YOUTUBE_CLIENT_SECRET di Vercel terlebih dahulu." }, { status: 503 });

    const callback = origin + "/api/youtube/oauth/callback";
    const payload = Buffer.from(JSON.stringify({ origin, createdAt: Date.now(), nonce: randomBytes(16).toString("hex") })).toString("base64url");
    const signature = createHmac("sha256", clientSecret).update(payload).digest("base64url");
    const state = payload + "." + signature;
    const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
    authUrl.search = new URLSearchParams({
      client_id: clientId,
      redirect_uri: callback,
      response_type: "code",
      scope: "https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly",
      access_type: "offline",
      prompt: "consent",
      include_granted_scopes: "true",
      state
    }).toString();

    return NextResponse.json({ url: authUrl.toString() });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Tidak dapat memulai koneksi YouTube." }, { status: 500 });
  }
}
