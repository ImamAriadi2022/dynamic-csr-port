import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getRows } from "@/lib/data";
import { Header, Footer, Empty, DateLabel } from "@/components/site";
import { ProfilePortrait } from "@/components/profile-portrait";

export const revalidate = 0;

export default async function Home() {
  const [profiles, experiences, projects, education, certifications, skills, settings] = await Promise.all([
    getRows("profiles"), getRows("experiences"), getRows("projects"), getRows("education"),
    getRows("certifications"), getRows("skills"), getRows("site_settings"),
  ]);
  const profile = profiles[0];
  const featuredProjects = projects.filter(project => project.is_featured).slice(0, 3);
  const rawInterests = settings.find(setting => setting.setting_key === "career_interests")?.setting_value;
  const interests = Array.isArray(rawInterests) ? rawInterests.filter((item): item is string => typeof item === "string") : [];
  const firstEducation = education[0];

  return <>
    <Header />
    <main className="shell">
      <section className="hero">
        <div className="hero-copy-column">
          <div className="eyebrow">{String(profile?.professional_title ?? "")}</div>
          <h1>{String(profile?.full_name ?? "Imam Ariadi")}<br /><span>— karier.</span></h1>
          <p className="hero-copy">{String(profile?.headline ?? "")}</p>
          <div className="actions">
            <Link className="button" href="/about">Kenali profil saya <ArrowUpRight size={15} /></Link>
            {Boolean(profile?.cv_file) && <a className="button secondary" href="/cv">Download CV</a>}
          </div>
        </div>
        <div className="hero-side">
          <ProfilePortrait imagePath={profile?.profile_image} name={String(profile?.full_name ?? "Imam Ariadi")} />
          <aside className="hero-aside" aria-label="Ringkasan profesional">
            <div><div className="meta-label">Pendidikan</div><div className="meta-value">{firstEducation ? `${String(firstEducation.degree)} · ${String(firstEducation.major)}, ${String(firstEducation.institution)}` : ""}</div></div>
            <div><div className="meta-label">Status</div><div className="meta-value">{String(profile?.availability_status ?? "")}</div></div>
            <div><div className="meta-label">Lokasi</div><div className="meta-value">{String(profile?.location ?? "")}</div></div>
            <div><div className="meta-label">Minat</div><div className="meta-value">{interests.join(" · ")}</div></div>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="section-head"><h2>Tentang</h2><span className="section-number">01 / PROFILE</span></div>
        <div className="split"><div className="eyebrow">Ringkasan profesional</div><p className="lead">{String(profile?.biography ?? "")}</p></div>
      </section>

      <section className="section">
        <div className="section-head"><h2>Perjalanan</h2><Link className="text-link" href="/experience">Lihat pengalaman ↗</Link></div>
        {experiences.length ? experiences.map(experience => <article className="entry" key={String(experience.id)}>
          <DateLabel row={experience} />
          <div><h3 className="entry-title">{String(experience.position)}</h3><div className="muted">{String(experience.organization)}{experience.location ? ` · ${String(experience.location)}` : ""}</div><p className="muted">{String(experience.description ?? "")}</p></div>
        </article>) : <Empty>Belum ada pengalaman kerja yang dipublikasikan.</Empty>}
      </section>

      <section className="section">
        <div className="section-head"><h2>Selected work</h2><Link className="text-link" href="/projects">Semua proyek ↗</Link></div>
        {featuredProjects.length ? <div className="grid-projects">{featuredProjects.map((project, index) => <Link className="project" data-featured={index === 0 ? "true" : "false"} key={String(project.id)} href={`/projects/${String(project.slug)}`}>
          <span className="project-index">{String(index + 1).padStart(2, "0")}</span><h3>{String(project.title)}</h3><p className="muted">{String(project.description ?? "")}</p><span className="eyebrow">{String(project.category ?? "")}{project.role ? ` · ${String(project.role)}` : ""}</span>
        </Link>)}</div> : <Empty>Belum ada proyek unggulan yang dipublikasikan.</Empty>}
      </section>

      <section className="section">
        <div className="section-head"><h2>Pendidikan</h2><span className="section-number">02 / EDUCATION</span></div>
        {education.length ? education.map(item => <article className="entry" key={String(item.id)}><span className="muted">{item.is_graduated ? "Lulus" : ""}</span><div><h3 className="entry-title">{String(item.degree)} {String(item.major)}</h3><p className="muted">{String(item.institution)}{item.description ? ` · ${String(item.description)}` : ""}</p></div></article>) : <Empty>Pendidikan belum ditambahkan.</Empty>}
      </section>

      <section className="section">
        <div className="section-head"><h2>Credentials &amp; skills</h2></div>
        <div className="split credentials-grid">
          <div><div className="eyebrow eyebrow-spaced">Sertifikasi</div>{certifications.length ? certifications.map(item => <p key={String(item.id)}>{String(item.name)} <span className="muted">· {String(item.issuer)}</span></p>) : <Empty>Sertifikasi belum ditambahkan.</Empty>}</div>
          <div><div className="eyebrow eyebrow-spaced">Kompetensi</div>{skills.length ? <div className="skill-list">{skills.map(item => <span className="pill" key={String(item.id)}>{String(item.name)}</span>)}</div> : <Empty>Kompetensi terverifikasi belum ditambahkan.</Empty>}</div>
        </div>
      </section>

      <section className="section">
        <div className="section-head"><h2>Mari terhubung.</h2><span className="section-number">03 / CONTACT</span></div>
        <div className="split contact-split"><p className="lead">Terbuka untuk percakapan dan peluang profesional yang relevan.</p><div><Link className="button" href="/contact">Hubungi saya <ArrowUpRight size={15} /></Link></div></div>
      </section>
    </main>
    <Footer />
  </>;
}
