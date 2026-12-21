"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/browser";

const bucketFor = (name: string) => name === "profile_image" ? "profile-assets" : name === "cv_file" ? "cv-documents" : name === "certificate_image" ? "certification-assets" : "project-assets";

export function AssetField({ name, label, initial, multiple = false }: { name: string; label: string; initial: string; multiple?: boolean }) {
  const [value, setValue] = useState(initial);
  const [preview, setPreview] = useState(() => /^https:\/\//i.test(initial) ? initial : "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!initial) return;
    if (/^https:\/\//i.test(initial)) return;
    if (multiple) return;
    let active = true;
    try {
      void createClient().storage.from(bucketFor(name)).createSignedUrl(initial, 1800).then(({ data }) => {
        if (active && data?.signedUrl) setPreview(data.signedUrl);
      }).catch(() => undefined);
    } catch { /* The form remains usable when public Supabase configuration is absent. */ }
    return () => { active = false; };
  }, [initial, multiple, name]);

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setError("");
    const selected = Array.from(files);
    if (!multiple && selected.length > 1) { setError("Pilih satu file."); return; }
    if (selected.some(file => file.size > 10 * 1024 * 1024)) { setError("Ukuran maksimal file adalah 10 MB."); return; }
    if (selected.some(file => name === "cv_file" ? file.type !== "application/pdf" : !["image/jpeg", "image/png", "image/webp"].includes(file.type))) {
      setError(name === "cv_file" ? "CV harus berformat PDF." : "Gunakan gambar JPG, PNG, atau WebP.");
      return;
    }

    if (selected[0].type.startsWith("image/")) setPreview(URL.createObjectURL(selected[0]));
    setBusy(true);
    try {
      const client = createClient();
      const uploaded: string[] = [];
      for (const file of selected) {
        const ext = file.name.split(".").pop()?.toLowerCase() || "bin";
        const path = `${crypto.randomUUID()}.${ext}`;
        const { error: uploadError } = await client.storage.from(bucketFor(name)).upload(path, file, { upsert: false, contentType: file.type });
        if (uploadError) throw uploadError;
        uploaded.push(path);
      }
      setValue(multiple ? [value, ...uploaded].filter(Boolean).join("\n") : uploaded[0]);
    } catch {
      setError("Upload tidak berhasil. Pastikan sesi admin aktif dan jenis/ukuran file sesuai.");
    } finally {
      setBusy(false);
    }
  }

  function clear() { setValue(""); setPreview(""); setError(""); }

  return <div className="field asset-field">
    <label htmlFor={`${name}-upload`}>{label}</label>
    {preview && name !== "cv_file" && <Image className="asset-preview" src={preview} alt={`Preview ${label}`} width={180} height={220} unoptimized />}
    <input type="hidden" name={name} value={value} />
    <input id={`${name}-upload`} type="file" accept={name === "cv_file" ? "application/pdf" : "image/jpeg,image/png,image/webp"} multiple={multiple} disabled={busy} onChange={event => void upload(event.target.files)} />
    {busy && <span className="muted">Mengunggah…</span>}
    {error && <span role="alert" className="field-error">{error}</span>}
    {value && <div className="asset-current"><span className="muted">File tersimpan</span><button type="button" className="button secondary small" onClick={clear}>Lepas file</button></div>}
    <span className="muted asset-help">{name === "cv_file" ? "Gunakan PDF hingga 10 MB." : "Gunakan JPG, PNG, atau WebP hingga 10 MB."} Perubahan berlaku setelah disimpan.</span>
  </div>;
}
