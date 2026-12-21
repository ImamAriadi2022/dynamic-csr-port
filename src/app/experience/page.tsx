import type { Metadata } from "next";
import { getRows } from "@/lib/data";
import { Header, Footer, Empty, DateLabel } from "@/components/site";

export const metadata: Metadata = { title: "Experience", description: "Riwayat profesional dan organisasi Imam Ariadi." };

export default async function Experience() {
  const items = await getRows("experiences");

  return (
    <>
      <Header />
      <main className="shell">
        <div className="page-intro">
          <div className="eyebrow">02 / Experience</div>
          <h1 className="page-title">Pengalaman,<br />dalam perjalanan.</h1>
          <p className="hero-copy">Riwayat pekerjaan, organisasi, dan kontribusi relevan yang telah diverifikasi.</p>
        </div>
        <div className="page-body">
          {items.length ? items.map(item => (
            <article className="entry" key={String(item.id)}>
              <DateLabel row={item} />
              <div>
                <h2 className="entry-title">{String(item.position)}</h2>
                <div className="muted">
                  {[item.organization, item.location, item.employment_type].filter(Boolean).map(String).join(" · ")}
                </div>
                <p className="muted">{String(item.description ?? "")}</p>
                {Array.isArray(item.responsibilities) && item.responsibilities.length > 0 && (
                  <ul className="muted">
                    {item.responsibilities.map((entry, index) => <li key={index}>{String(entry)}</li>)}
                  </ul>
                )}
              </div>
            </article>
          )) : <Empty>Belum ada pengalaman kerja atau organisasi yang ditambahkan.</Empty>}
        </div>
      </main>
      <Footer />
    </>
  );
}
