import type { Metadata } from "next";
import { getRows } from "@/lib/data";
import { Header, Footer, Empty } from "@/components/site";

export const metadata: Metadata = { title: "Certifications", description: "Sertifikasi dan pelatihan Imam Ariadi." };

export default async function Certifications() {
  const items = await getRows("certifications");

  return (
    <>
      <Header />
      <main className="shell">
        <div className="page-intro">
          <div className="eyebrow">04 / Credentials</div>
          <h1 className="page-title">Sertifikasi &<br />pelatihan.</h1>
        </div>
        <div className="page-body">
          {items.length ? items.map(item => (
            <article className="entry" key={String(item.id)}>
              <span className="muted">{String(item.issue_date ?? "").slice(0, 4)}</span>
              <div>
                <h2 className="entry-title">{String(item.name)}</h2>
                <p className="muted">
                  {String(item.issuer)}{item.credential_id ? ` · ID ${String(item.credential_id)}` : ""}
                </p>
                {Boolean(item.credential_url) && (
                  <a className="text-link" href={String(item.credential_url)} target="_blank" rel="noreferrer">
                    Lihat credential ↗
                  </a>
                )}
              </div>
            </article>
          )) : <Empty>Belum ada sertifikasi atau pelatihan terverifikasi.</Empty>}
        </div>
      </main>
      <Footer />
    </>
  );
}
