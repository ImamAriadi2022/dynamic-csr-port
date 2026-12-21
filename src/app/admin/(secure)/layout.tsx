import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/lib/actions";

const navigation = [
  ["Ringkasan", "/admin"],
  ["Profil", "/admin/profiles"],
  ["Pengalaman", "/admin/experiences"],
  ["Proyek", "/admin/projects"],
  ["Sertifikasi", "/admin/certifications"],
  ["Pendidikan", "/admin/education"],
  ["Keahlian", "/admin/skills"],
  ["Tautan sosial", "/admin/social_links"],
  ["Kontak & pengaturan", "/admin/site_settings"],
];

export default async function SecureLayout({ children }: { children: React.ReactNode }) {
  const client = await createClient();
  if (!client) redirect("/admin/login?error=config");
  const { data: { user } } = await client.auth.getUser();
  if (!user || user.email?.toLowerCase() !== process.env.ADMIN_EMAIL?.toLowerCase()) redirect("/admin/login");
  const { data } = await client.from("admin_users").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!data) redirect("/admin/login?error=unauthorized");

  return (
    <div className="admin-layout">
      <aside className="admin-side">
        <Link className="brand" href="/">Imam Ariadi <span className="brand-slash">/</span></Link>
        <nav aria-label="Navigasi admin">
          {navigation.map(([name, href]) => <Link href={href} key={href}>{name}</Link>)}
        </nav>
        <form action={logout} className="admin-logout">
          <button className="button secondary small">Keluar</button>
        </form>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
