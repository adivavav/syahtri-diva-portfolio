"use client";

import { useRef, useState } from "react";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (newUrl: string) => void;
  helperText?: string;
}

export default function ImageUploadField({
  label,
  value,
  onChange,
  helperText,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileSelect(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) {
        setError(json.error || "Gagal mengunggah gambar.");
        return;
      }
      onChange(json.url);
    } catch {
      setError("Koneksi terputus saat mengunggah gambar.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-[#333333]">
        {label}
      </label>

      <div className="flex flex-col gap-3 rounded-xl border border-black/10 bg-[#FFFDF5] p-3 sm:flex-row sm:items-center">
        <div className="h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-black/10 bg-[#D0D9F5]/40">
          {value ? (
            <img
              src={value}
              alt={label}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[11px] font-medium text-[#4E586B]">
              Belum ada img
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileSelect}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex min-h-[40px] items-center rounded-lg bg-[#364C84] px-3.5 text-xs font-semibold text-[#FFFDF5] transition-colors hover:bg-[#283A68] disabled:opacity-60"
            >
              {uploading ? "Mengunggah..." : "Unggah Gambar (PNG/JPG/WebP)"}
            </button>
            {value ? (
              <button
                type="button"
                onClick={() => onChange("")}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-black/12 bg-white px-3 text-xs font-semibold text-[#4E586B] hover:text-[#333333]"
              >
                Hapus
              </button>
            ) : null}
          </div>

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/... atau /api/media/..."
            className="w-full rounded-lg border border-black/12 bg-white px-3 py-2 text-xs text-[#333333] focus:border-[#364C84] focus:outline-none"
          />

          {helperText ? (
            <p className="text-[11px] text-[#4E586B]">{helperText}</p>
          ) : null}
          {error ? (
            <p role="alert" className="text-[11px] font-semibold text-[#B91C1C]">
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
