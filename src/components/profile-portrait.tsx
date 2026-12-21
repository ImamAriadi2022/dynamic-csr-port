import { createClient } from "@/lib/supabase/server";

export async function ProfilePortrait({ imagePath, name }: { imagePath?: unknown; name: string }) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map(part => part[0] ?? "").join("").toUpperCase();
  let imageUrl = "";
  if (typeof imagePath === "string" && imagePath) {
    if (/^https:\/\//i.test(imagePath)) imageUrl = imagePath;
    else try {
      const client = await createClient();
      if (client) {
        const { data } = await client.storage.from("profile-assets").createSignedUrl(imagePath, 3600);
        imageUrl = data?.signedUrl ?? "";
      }
    } catch { imageUrl = ""; }
  }

  if (imageUrl) {
    return <div className="portrait" role="img" aria-label={`Foto profil ${name}`} style={{ backgroundImage: `url("${imageUrl}")` }} />;
  }

  return <div className="portrait portrait-placeholder" role="img" aria-label={`Placeholder foto profil ${name}`}>
    <span className="portrait-index">PROFILE / 01</span>
    <span className="portrait-monogram">{initials}</span>
    <span className="portrait-caption">Foto profil<br />{name}</span>
  </div>;
}
