import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const auth = request.headers.get("authorization");
  if (!cronSecret || auth !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    return NextResponse.json({ error: "Supabase server configuration is missing" }, { status: 500 });
  }

  const supabase = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const cutoff = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString();
  const { data: expired, error: selectError } = await supabase
    .from("gallery")
    .select("id,video_url")
    .not("deleted_at", "is", null)
    .lte("deleted_at", cutoff)
    .eq("media_type", "video");

  if (selectError) {
    return NextResponse.json({ error: selectError.message }, { status: 500 });
  }

  let deleted = 0;
  const failures: string[] = [];
  for (const item of expired || []) {
    try {
      const publicMarker = "/storage/v1/object/public/armina-media/";
      const signedMarker = "/storage/v1/object/sign/armina-media/";
      const value = String(item.video_url || "");
      const marker = value.includes(publicMarker) ? publicMarker : value.includes(signedMarker) ? signedMarker : null;
      if (!marker) throw new Error("URL video tidak dikenali; file tidak dihapus otomatis.");
      const objectPath = decodeURIComponent(value.split(marker)[1].split("?")[0]);
      const { error: storageError } = await supabase.storage.from("armina-media").remove([objectPath]);
      if (storageError) throw storageError;
      const { error: rowError } = await supabase.from("gallery").delete().eq("id", item.id);
      if (rowError) throw rowError;
      deleted++;
    } catch (error) {
      failures.push(`${item.id}: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  }

  return NextResponse.json({ ok: failures.length === 0, deleted, failed: failures.length, failures });
}
