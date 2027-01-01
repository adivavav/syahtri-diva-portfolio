import { NextResponse } from "next/server";
import { getAdminSession, isValidSameOrigin } from "@/lib/admin-auth";
import { saveMediaAsset } from "@/lib/content-store";

const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB

// Sniff real image magic bytes (never trust client-supplied MIME or extension alone)
function detectImageMime(buf: Buffer): "image/png" | "image/jpeg" | "image/webp" | null {
  if (buf.length < 12) return null;

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return "image/png";
  }

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "image/jpeg";
  }

  // WebP: RIFF....WEBP
  if (
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x45 &&
    buf[10] === 0x42 &&
    buf[11] === 0x50
  ) {
    return "image/webp";
  }

  return null;
}

export async function POST(request: Request) {
  if (!isValidSameOrigin(request)) {
    return NextResponse.json(
      { error: "Permintaan lintas domain tidak diizinkan." },
      { status: 403 }
    );
  }

  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Tidak terautentikasi." }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Format unggahan tidak valid." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "File gambar tidak ditemukan." },
      { status: 400 }
    );
  }

  if (file.size === 0 || file.size > MAX_IMAGE_BYTES) {
    return NextResponse.json(
      { error: "Ukuran gambar maksimal 4 MB." },
      { status: 413 }
    );
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const detectedMime = detectImageMime(buffer);
  if (!detectedMime) {
    return NextResponse.json(
      { error: "Hanya file gambar PNG, JPEG, atau WebP asli yang diizinkan." },
      { status: 415 }
    );
  }

  try {
    const saved = await saveMediaAsset(detectedMime, buffer);
    return NextResponse.json({
      id: saved.id,
      url: saved.url,
      mimeType: detectedMime,
      byteSize: saved.byteSize,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Gagal menyimpan gambar.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
