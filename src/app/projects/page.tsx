import type { Metadata } from "next";
import { getRows } from "@/lib/data";
import { Header, Footer } from "@/components/site";
import { ProjectBrowser } from "@/components/project-browser";

export const metadata: Metadata = { title: "Projects", description: "Proyek profesional Imam Ariadi." };

export default async function Projects() {
  const items = await getRows("projects");

  return (
    <>
      <Header />
      <main className="shell">
        <div className="page-intro">
          <div className="eyebrow">03 / Projects</div>
          <h1 className="page-title">Selected work.</h1>
          <p className="hero-copy">Pilihan proyek dan hasil kerja yang akan diperbarui melalui dashboard portofolio.</p>
        </div>
        <div className="page-body"><ProjectBrowser items={items} /></div>
      </main>
      <Footer />
    </>
  );
}
