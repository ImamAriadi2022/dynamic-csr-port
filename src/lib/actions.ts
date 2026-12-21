"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { modules, type Module } from "@/lib/data";

export async function login(form: FormData) {
  const client = await createClient();
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  if (!client) redirect("/admin/login?error=config");
  if (!email || email !== process.env.ADMIN_EMAIL?.toLowerCase()) redirect("/admin/login?error=credentials");
  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error) redirect("/admin/login?error=credentials");
  const { data: { user } } = await client.auth.getUser();
  const { data: permitted } = await client.from("admin_users").select("user_id").eq("user_id", user?.id ?? "").maybeSingle();
  if (!permitted) { await client.auth.signOut(); redirect("/admin/login?error=unauthorized"); }
  redirect("/admin");
}

export async function logout() {
  const client = await createClient();
  await client?.auth.signOut();
  redirect("/admin/login");
}

export async function saveRecord(form: FormData) {
  const client = await createClient();
  if (!client) return { error: "Konfigurasi Supabase belum tersedia." };
  const table = String(form.get("table")) as Module;
  if (!(table in modules)) return { error: "Modul tidak dikenal." };
  const { data: { user } } = await client.auth.getUser();
  if (!user || user.email?.toLowerCase() !== process.env.ADMIN_EMAIL?.toLowerCase()) return { error: "Sesi admin tidak valid." };
  const { data: permitted } = await client.from("admin_users").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!permitted) return { error: "Akun ini tidak memiliki akses admin." };
  const id = String(form.get("id") ?? "");
  const payload: Record<string, unknown> = {};
  for (const field of modules[table].fields) {
    const value = form.get(field);
    if (value === null) continue;
    if (["is_published","is_current","is_featured","is_graduated"].includes(field)) payload[field] = value === "on";
    else if (["display_order","start_year","end_year"].includes(field)) payload[field] = value === "" ? null : Number(value);
    else if (["responsibilities","achievements","technologies","gallery"].includes(field)) payload[field] = String(value).split("\n").map(v => v.trim()).filter(Boolean);
    else if (field === "setting_value") { try { payload[field] = JSON.parse(String(value)); } catch { return { error: "Nilai pengaturan harus berupa JSON yang valid." }; } }
    else payload[field] = value === "" ? null : value;
  }
  if (table === "projects" && !payload.slug && payload.title) payload.slug = String(payload.title).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
  const query = id ? client.from(table).update(payload).eq("id", id) : client.from(table).insert(payload);
  const { error } = await query;
  if (error) return { error: "Data gagal disimpan. Periksa field, URL, tanggal, dan pastikan slug proyek belum digunakan." };
  revalidatePath("/", "layout");
  revalidatePath("/admin");
  return { success: "Data berhasil disimpan." };
}

export async function deleteRecord(form: FormData) {
  const client = await createClient();
  const table = String(form.get("table")) as Module;
  const id = String(form.get("id"));
  if (!client || !(table in modules) || !id) return { error: "Permintaan tidak valid." };
  const { data: { user } } = await client.auth.getUser();
  if (!user || user.email?.toLowerCase() !== process.env.ADMIN_EMAIL?.toLowerCase()) return { error: "Sesi admin tidak valid." };
  const { error } = await client.from(table).delete().eq("id", id);
  if (error) return { error: "Data gagal dihapus. Coba kembali atau hubungi administrator." };
  revalidatePath("/", "layout");
  revalidatePath("/admin");
  return { success: "Data berhasil dihapus." };
}
