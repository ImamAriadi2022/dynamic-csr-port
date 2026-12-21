"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [["Home", "/"], ["About", "/about"], ["Experience", "/experience"], ["Projects", "/projects"], ["Certifications", "/certifications"], ["Contact", "/contact"]];

export function SiteNavigation({ hasCv }: { hasCv: boolean }) {
  const pathname = usePathname();
  const isActive = (href: string) => href === "/projects" ? pathname.startsWith("/projects") : pathname === href;
  return <>
    <nav className="nav" aria-label="Navigasi utama">
      {links.map(([name, href]) => <Link href={href} key={href} aria-current={isActive(href) ? "page" : undefined}>{name}</Link>)}
      {hasCv && <Link className="cv" href="/cv">Download CV</Link>}
    </nav>
    <details className="mobile-menu">
      <summary>Menu <span aria-hidden="true">+</span></summary>
      <nav className="mobile-links" aria-label="Navigasi mobile">
        {links.map(([name, href]) => <Link href={href} key={href} aria-current={isActive(href) ? "page" : undefined}>{name}</Link>)}
        {hasCv && <Link href="/cv">Download CV</Link>}
      </nav>
    </details>
  </>;
}
