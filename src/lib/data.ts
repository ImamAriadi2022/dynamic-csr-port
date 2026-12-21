import { createClient } from "@/lib/supabase/server";

export type Row = Record<string, unknown> & { id: string };
export const modules = {
  profiles: { label: "Profil", title: "Profil", fields: ["full_name","professional_title","headline","biography","location","email","phone","profile_image","cv_file","availability_status","is_published"] },
  experiences: { label: "Pengalaman", title: "Pengalaman", fields: ["position","organization","location","employment_type","start_date","end_date","is_current","description","responsibilities","achievements","display_order","is_published"] },
  projects: { label: "Proyek", title: "Proyek", fields: ["title","slug","description","category","role","technologies","thumbnail","gallery","project_url","github_url","start_date","end_date","is_featured","display_order","is_published"] },
  certifications: { label: "Sertifikasi", title: "Sertifikasi", fields: ["name","issuer","credential_id","credential_url","certificate_image","issue_date","expiration_date","display_order","is_published"] },
  education: { label: "Pendidikan", title: "Pendidikan", fields: ["institution","degree","major","start_year","end_year","description","is_graduated","display_order","is_published"] },
  skills: { label: "Keahlian", title: "Keahlian", fields: ["name","category","description","display_order","is_published"] },
  social_links: { label: "Tautan sosial", title: "Tautan sosial", fields: ["platform","url","display_order","is_published"] },
  site_settings: { label: "Kontak & pengaturan", title: "Kontak & pengaturan", fields: ["setting_key","setting_value"] },
} as const;
export type Module = keyof typeof modules;

export async function getRows(table: Module, admin = false): Promise<Row[]> {
  const client = await createClient();
  if (!client) return [];
  let query = client.from(table).select("*");
  if (!admin && table !== "site_settings") query = query.eq("is_published", true);
  if (table !== "profiles" && table !== "site_settings") query = query.order("display_order", { ascending: true });
  const { data, error } = await query.limit(table === "profiles" ? 1 : 100);
  if (error) return [];
  return (data ?? []) as Row[];
}
