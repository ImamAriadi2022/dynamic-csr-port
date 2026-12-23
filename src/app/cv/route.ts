import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getSiteUrl } from "@/lib/site-url";

export async function GET() {
  const client = await createClient();
  const fallback = new URL("/contact", getSiteUrl());
  if (!client) return NextResponse.redirect(fallback);

  const { data, error } = await client
    .from("profiles")
    .select("cv_file")
    .eq("is_published", true)
    .limit(1)
    .maybeSingle();

  if (error || !data?.cv_file) return NextResponse.redirect(fallback);

  if (data.cv_file.startsWith("https://")) {
    try {
      return NextResponse.redirect(new URL(data.cv_file));
    } catch {
      return NextResponse.redirect(fallback);
    }
  }

  const { data: signed, error: signError } = await client.storage
    .from("cv-documents")
    .createSignedUrl(data.cv_file, 60, { download: "Dian-Fatonah-CV.pdf" });

  if (signError || !signed?.signedUrl) return NextResponse.redirect(fallback);
  return NextResponse.redirect(signed.signedUrl);
}
