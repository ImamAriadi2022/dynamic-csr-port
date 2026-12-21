import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { getRows } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const profile = (await getRows("profiles"))[0];
  const name = String(profile?.full_name ?? "Dian Fatonah");
  const description = String(profile?.headline ?? "Portofolio profesional dan perjalanan karier.");
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    title: { default: `${name} â€” Professional Career Candidate`, template: `%s â€” ${name}` },
    description,
    openGraph: { title: `${name} â€” Professional Career Candidate`, description, type: "website" },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
