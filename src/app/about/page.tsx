import type { Metadata } from "next";
import { getRows } from "@/lib/data";
import { Header, Footer, Empty } from "@/components/site";

export const metadata: Metadata = { title: "About", description: "Profil profesional Imam Ariadi." };

export default async function About() {
  const [profiles, education, skills, settings] = await Promise.all([
    getRows("profiles"), getRows("education"), getRows("skills"), getRows("site_settings"),
  ]);
  const profile = profiles[0];
  const rawInterests = settings.find(setting => setting.setting_key === "career_interests")?.setting_value;
  const interests = Array.isArray(rawInterests) ? rawInterests.filter((item): item is string => typeof item === "string") : [];
  const groups = Object.groupBy(skills, skill => String(skill.category ?? "Other"));

  return (
    <>
      <Header />
      <main className="shell">
        <div className="page-intro">
          <div className="eyebrow">01 / About</div>
          <h1 className="page-title">Profil dengan<br />ruang untuk tumbuh.</h1>
          <p className="hero-copy">{String(profile?.biography ?? "")}</p>
        </div>
        <div className="page-body">
          <section className="section">
            <div className="split">
              <div className="eyebrow">Arah karier</div>
              <div>
                {interests.length ? (
                  <>
                    <p className="lead">Minat profesional</p>
                    <div className="interest-index">
                      {interests.map((interest, index) => (
                        <div className="interest-row" key={interest}>
                          <span className="muted">0{index + 1}</span>
                          <span>{interest}</span>
                        </div>
                      ))}
                    </div>
                  </>
                ) : <Empty>Minat karier belum ditambahkan.</Empty>}
              </div>
            </div>
          </section>
          <section className="section">
            <div className="section-head"><h2>Pendidikan</h2><span className="section-number">02 / EDUCATION</span></div>
            {education.length ? education.map(item => (
              <article className="entry" key={String(item.id)}>
                <span className="muted">{item.is_graduated ? "Lulus" : ""}</span>
                <div>
                  <h3 className="entry-title">{String(item.degree)} {String(item.major)}</h3>
                  <p className="muted">{String(item.institution)}</p>
                  {Boolean(item.description) && <p className="muted">{String(item.description)}</p>}
                </div>
              </article>
            )) : <Empty>Pendidikan belum ditambahkan.</Empty>}
          </section>
          <section className="section">
            <div className="section-head"><h2>Kompetensi</h2><span className="section-number">03 / CAPABILITIES</span></div>
            {skills.length ? Object.entries(groups).map(([category, items]) => (
              <div className="skill-group" key={category}>
                <h3 className="entry-title">{category}</h3>
                <div className="skill-list">
                  {items?.map(item => <span className="pill" key={String(item.id)}>{String(item.name)}</span>)}
                </div>
              </div>
            )) : <Empty>Kompetensi belum ditambahkan.</Empty>}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
