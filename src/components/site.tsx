import Link from "next/link";
import { getRows, type Row } from "@/lib/data";
import { SiteNavigation } from "@/components/site-navigation";

export async function Header() {
  const profiles = await getRows("profiles");
  const p = profiles[0];
  return <header className="site-header shell"><Link className="brand" href="/">{String(p?.full_name ?? "Imam Ariadi")}<span style={{color:"var(--navy)"}}> /</span></Link><SiteNavigation hasCv={Boolean(p?.cv_file)}/></header>;
}
export async function Footer(){const social=await getRows("social_links");return <footer className="footer shell"><span>© {new Date().getFullYear()} Imam Ariadi</span><span>Universitas Lampung · Teknik Informatika</span><span className="footer-social">{social.filter(x=>x.is_published).map(x=><a key={String(x.id)} href={String(x.url)} target="_blank" rel="noreferrer">{String(x.platform)} ↗</a>)}</span></footer>}
export function SiteFrame({children}:{children:React.ReactNode}){return <>{children}</>}
export function Empty({children="Informasi akan ditambahkan melalui pengelolaan portofolio."}:{children?:string}){return <div className="empty">{children}</div>}
export function DateLabel({row}:{row:Row}){const d=row.start_date;const year=(x:unknown)=>typeof x==="string"?x.slice(0,4):"";return <span className="muted">{year(d)||""}{d&&row.end_date?` — ${year(row.end_date)}`:row.is_current?" — Sekarang":""}</span>}
