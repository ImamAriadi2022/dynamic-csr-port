import Link from "next/link";
import { getRows, type Row } from "@/lib/data";
import { SiteNavigation } from "@/components/site-navigation";

export async function Header() {
  const profiles = await getRows("profiles");
  const profile = profiles[0];
  return (
    <header className="site-header shell">
      <Link className="brand" href="/">
        {String(profile?.full_name ?? "Imam Ariadi")}<span className="brand-slash"> /</span>
      </Link>
      <SiteNavigation hasCv={Boolean(profile?.cv_file)} />
    </header>
  );
}

export async function Footer() {
  const [social, profiles, education] = await Promise.all([getRows("social_links"), getRows("profiles"), getRows("education")]);
  const name = String(profiles[0]?.full_name ?? "Imam Ariadi");
  const study = education[0];
  return (
    <footer className="footer shell">
      <span>© {new Date().getFullYear()} {name}</span>
      <span>{study ? `${String(study.institution)} · ${String(study.major)}` : ""}</span>
      <span className="footer-social">
        {social.filter(item => item.is_published).map(item => (
          <a key={String(item.id)} href={String(item.url)} target="_blank" rel="noreferrer">{String(item.platform)} ↗</a>
        ))}
      </span>
    </footer>
  );
}

export function Empty({ children = "Informasi akan ditambahkan melalui pengelolaan portofolio." }: { children?: string }) {
  return <div className="empty">{children}</div>;
}

export function DateLabel({ row }: { row: Row }) {
  const format = (value: unknown) => typeof value === "string"
    ? new Intl.DateTimeFormat("id-ID", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value.slice(0, 10)}T12:00:00Z`))
    : "";
  return <span className="muted">{format(row.start_date)}{row.end_date ? ` — ${format(row.end_date)}` : row.is_current ? " — Sekarang" : ""}</span>;
}
