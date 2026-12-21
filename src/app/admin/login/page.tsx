import { login } from "@/lib/actions";
import Link from "next/link";

export const metadata = { title: "Admin login" };

const errors: Record<string, string> = {
  config: "Konfigurasi Supabase belum tersedia. Siapkan env lokal terlebih dahulu.",
  credentials: "Email atau password salah.",
  unauthorized: "Akun ini belum diberi izin administrator.",
};

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;

  return (
    <main className="login-card">
      <Link className="eyebrow" href="/">← Kembali ke situs</Link>
      <h1>Admin access</h1>
      <p className="muted">Masuk untuk mengelola konten portofolio.</p>
      {error && <div className="notice error" role="alert">{errors[error] ?? "Login gagal."}</div>}
      <form action={login}>
        <div className="field">
          <label htmlFor="email">Email admin *</label>
          <input id="email" name="email" type="email" autoComplete="username" required />
        </div>
        <div className="field">
          <label htmlFor="password">Password *</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required />
        </div>
        <button className="button full">Masuk</button>
      </form>
    </main>
  );
}
