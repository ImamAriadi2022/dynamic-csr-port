import Link from "next/link";
import { getRows, type Row } from "@/lib/data";

const links = [["Home","/"],["About","/about"],["Experience","/experience"],["Projects","/projects"],["Certifications","/certifications"],["Contact","/contact"]];
export async function Header() {
  const [profiles] = await Promise.all([getRows("profiles")]);
  const p = profiles[0];
  return <header className="site-header shell"><Link className="brand" href="/">{String(p?.full_name ?? "Imam Ariadi")}<span style={{color:"#a36138"}}> /</span></Link><nav className="nav">{links.map(([name,href])=><Link href={href} key={href}>{name}</Link>)}{Boolean(p?.cv_file) && <a className="cv" href="/cv">Download CV</a>}</nav><details className="mobile-menu"><summary>Menu</summary><nav className="mobile-links">{links.map(([name,href])=><Link href={href} key={href}>{name}</Link>)}{Boolean(p?.cv_file)&&<Link href="/cv">Download CV</Link>}</nav></details></header>;
}
export async function Footer(){const social=await getRows("social_links");return <footer className="footer shell"><span>© {new Date().getFullYear()} Imam Ariadi</span><span>Universitas Lampung · Teknik Informatika</span><span>{social.filter(x=>x.is_published).map(x=><a key={String(x.id)} href={String(x.url)} target="_blank" rel="noreferrer" style={{marginLeft:12}}>{String(x.platform)}</a>)}</span></footer>}
export function SiteFrame({children}:{children:React.ReactNode}){return <>{children}</>}
export function Empty({children="Informasi akan ditambahkan melalui pengelolaan portofolio."}:{children?:string}){return <div className="empty">{children}</div>}
export function DateLabel({row}:{row:Row}){const d=row.start_date;const year=(x:unknown)=>typeof x==="string"?x.slice(0,4):"";return <span className="muted">{year(d)||""}{d&&row.end_date?` — ${year(row.end_date)}`:row.is_current?" — Sekarang":""}</span>}
