import type { Metadata } from "next";
import { getRows } from "@/lib/data";
import { Header, Footer, Empty } from "@/components/site";

export const metadata: Metadata = { title: "Skills", description: "Kompetensi profesional Imam Ariadi." };

export default async function Skills() {
  const items = await getRows("skills");
  const groups = Object.groupBy(items, item => String(item.category || "Lainnya"));

  return (
    <>
      <Header />
      <main className="shell">
        <div className="page-intro">
          <div className="eyebrow">05 / Capabilities</div>
          <h1 className="page-title">Kompetensi.</h1>
          <p className="hero-copy">Keahlian yang ditampilkan berdasarkan informasi terverifikasi, tanpa skor persentase.</p>
        </div>
        <div className="page-body">
          {items.length ? Object.entries(groups).map(([group, rows]) => (
            <div className="skill-group" key={group}>
              <h2 className="entry-title">{group}</h2>
              <div className="skill-list">
                {rows?.map(item => (
                  <span className="pill" key={String(item.id)} title={String(item.description ?? "")}>
                    {String(item.name)}
                  </span>
                ))}
              </div>
            </div>
          )) : <Empty>Belum ada kompetensi terverifikasi yang ditambahkan.</Empty>}
        </div>
      </main>
      <Footer />
    </>
  );
}
