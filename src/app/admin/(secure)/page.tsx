import Link from "next/link";
import { getRows, modules } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const tables = ["profiles", "projects", "experiences", "certifications", "skills", "education"] as const;
  const counts = await Promise.all(tables.map(table => getRows(table, true)));

  return (
    <>
      <div className="eyebrow">Workspace</div>
      <h1 className="admin-title">Ringkasan</h1>
      <p className="muted">Kelola konten profesional dari satu tempat.</p>
      <div className="admin-grid">
        {tables.map((table, index) => (
          <Link className="stat" href={`/admin/${table}`} key={table}>
            <span className="muted">Total {modules[table].label}</span>
            <strong>{counts[index].length}</strong>
          </Link>
        ))}
      </div>
      <section className="section">
        <div className="section-head"><h2>Modul konten</h2></div>
        <div className="detail-list">
          {Object.entries(modules).map(([key, value]) => (
            <Link href={`/admin/${key}`} className="detail-box" key={key}>
              <div className="eyebrow">{value.label} ↗</div>
              <p className="muted">Kelola data dan publikasi.</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
