import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRows } from "@/lib/data";
import { Header, Footer } from "@/components/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = (await getRows("projects")).find(row => row.slug === slug);
  return {
    title: item ? String(item.title) : "Project not found",
    description: item ? String(item.description) : "Detail proyek.",
  };
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = (await getRows("projects")).find(row => row.slug === slug);
  if (!item) notFound();

  const details: Array<[string, string]> = [
    ["Peran", String(item.role ?? "")],
    ["Teknologi & kompetensi", Array.isArray(item.technologies) ? item.technologies.join(" · ") : ""],
    ["Periode", [item.start_date, item.end_date].filter(Boolean).map(String).join(" — ")],
  ];

  return (
    <>
      <Header />
      <main className="shell">
        <div className="page-intro">
          <div className="eyebrow">{String(item.category ?? "Project")}</div>
          <h1 className="page-title">{String(item.title)}</h1>
          <p className="hero-copy">{String(item.description ?? "")}</p>
        </div>
        <section className="page-body">
          <div className="detail-list">
            {details.map(([label, value]) => (
              <div className="detail-box" key={label}>
                <div className="eyebrow">{label}</div>
                <p>{value || "—"}</p>
              </div>
            ))}
          </div>
          <div className="actions">
            {Boolean(item.project_url) && (
              <a className="button" href={String(item.project_url)} target="_blank" rel="noreferrer">Buka proyek</a>
            )}
            {Boolean(item.github_url) && (
              <a className="button secondary" href={String(item.github_url)} target="_blank" rel="noreferrer">GitHub</a>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
