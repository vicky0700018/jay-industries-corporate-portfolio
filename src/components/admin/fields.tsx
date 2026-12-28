import { useRef, useState } from "react";

import { Icon } from "@/components/site/icons";
import { SmartImage, useToast } from "@/components/site/ui";

export type FieldDef = {
  key: string;
  label: string;
  type: "text" | "textarea" | "select" | "image" | "list";
  options?: string[];
  required?: boolean;
  help?: string;
  /** image only: keep transparency and use a small size (logos, icons) */
  small?: boolean;
};

/** Shrinks an uploaded picture so it fits in browser storage, and returns it as a data URL. */
export function compressImage(file: File, small: boolean): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) return reject(new Error("Please choose an image file."));
    if (file.size > 12 * 1024 * 1024) return reject(new Error("This image is too large. Please choose one under 12 MB."));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("The image could not be read."));
    reader.onload = () => {
      const raw = String(reader.result);
      if (file.type === "image/svg+xml") return file.size < 150_000 ? resolve(raw) : reject(new Error("SVG file is too large."));
      const img = new Image();
      img.onerror = () => reject(new Error("The image could not be opened."));
      img.onload = () => {
        const max = small ? 256 : 1280;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("The image could not be processed."));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(small ? canvas.toDataURL("image/png") : canvas.toDataURL("image/jpeg", 0.72));
      };
      img.src = raw;
    };
    reader.readAsDataURL(file);
  });
}

export function ImageField({ id, value, onChange, small = false }: { id: string; value: string; onChange: (v: string) => void; small?: boolean }) {
  const toast = useToast();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const uploaded = value.startsWith("data:");
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <SmartImage src={value} alt="Current image preview" className={`shrink-0 rounded-lg border border-border bg-light ${small ? "size-16 object-contain" : "h-24 w-36"}`} />
      <div className="min-w-0 flex-1 space-y-2">
        <input
          id={id}
          className="field"
          placeholder="/assets/your-image.jpg"
          value={uploaded ? "" : value}
          onChange={(e) => onChange(e.target.value)}
          disabled={uploaded}
          aria-label="Image path"
        />
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={input}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              setBusy(true);
              try {
                onChange(await compressImage(file, small));
              } catch (err) {
                toast("error", err instanceof Error ? err.message : "Upload failed.");
              } finally {
                setBusy(false);
              }
            }}
          />
          <button type="button" className="btn btn-outline px-3 py-2 text-xs" disabled={busy} onClick={() => input.current?.click()}>
            <Icon name="upload" className="size-4" /> {busy ? "Processing…" : "Upload image"}
          </button>
          {uploaded ? (
            <button type="button" className="btn btn-outline px-3 py-2 text-xs" onClick={() => onChange("")}>
              Remove upload
            </button>
          ) : null}
          <span className="text-xs text-muted-foreground">{uploaded ? "Uploaded image (stored in this browser)" : "Uploads are resized and stored in this browser only."}</span>
        </div>
      </div>
    </div>
  );
}

export function FieldInput({ def, value, onChange, idPrefix }: { def: FieldDef; value: string; onChange: (v: string) => void; idPrefix: string }) {
  const id = `${idPrefix}-${def.key}`;
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {def.label}
        {def.required ? " *" : ""}
      </label>
      {def.type === "image" ? (
        <ImageField id={id} value={value} onChange={onChange} small={def.small ?? false} />
      ) : def.type === "textarea" || def.type === "list" ? (
        <textarea id={id} className="field" rows={def.type === "list" ? 3 : 4} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : def.type === "select" ? (
        <select id={id} className="field" value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">Select…</option>
          {(value && !(def.options ?? []).includes(value) ? [value, ...(def.options ?? [])] : (def.options ?? [])).map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input id={id} className="field" value={value} onChange={(e) => onChange(e.target.value)} />
      )}
      {def.type === "list" ? <p className="mt-1 text-xs text-muted-foreground">One item per line.</p> : null}
      {def.help ? <p className="mt-1 text-xs text-muted-foreground">{def.help}</p> : null}
    </div>
  );
}

export const STORAGE_FULL = "This browser's storage is full. Use a smaller image or remove an uploaded image, then try again.";
