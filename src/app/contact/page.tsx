import type { Metadata } from "next";
import { getRows } from "@/lib/data";
import { Header, Footer } from "@/components/site";

export const metadata: Metadata = { title: "Contact", description: "Hubungi Imam Ariadi untuk percakapan profesional." };

export default async function Contact() {
  const [profiles, social] = await Promise.all([getRows("profiles"), getRows("social_links")]);
  const profile = profiles[0];

  return (
    <>
      <Header />
      <main className="shell">
        <div className="page-intro">
          <div className="eyebrow">06 / Contact</div>
          <h1 className="page-title">Mari terhubung.</h1>
          <p className="hero-copy">Terbuka untuk percakapan dan peluang profesional yang relevan.</p>
        </div>
        <section className="page-body detail-list">
          <div className="detail-box">
            <div className="eyebrow">Email</div>
            {profile?.email
              ? <a className="text-link" href={`mailto:${String(profile.email)}`}>{String(profile.email)}</a>
              : <p className="muted">Email belum tersedia.</p>}
          </div>
          <div className="detail-box">
            <div className="eyebrow">WhatsApp</div>
            {profile?.phone
              ? <a className="text-link" href={`https://wa.me/${String(profile.phone).replace(/\D/g, "")}`}>{String(profile.phone)}</a>
              : <p className="muted">Nomor kontak belum tersedia.</p>}
          </div>
          <div className="detail-box">
            <div className="eyebrow">Lokasi</div>
            {profile?.location ? <p>{String(profile.location)}</p> : <p className="muted">Lokasi belum tersedia.</p>}
          </div>
          <div className="detail-box">
            <div className="eyebrow">Professional links</div>
            {social.length ? social.map(item => (
              <p key={String(item.id)}>
                <a className="text-link" href={String(item.url)} target="_blank" rel="noreferrer">{String(item.platform)} ↗</a>
              </p>
            )) : <p className="muted">Tautan profesional belum ditambahkan.</p>}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
