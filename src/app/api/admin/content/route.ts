import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession, isValidSameOrigin } from "@/lib/admin-auth";
import {
  readPortfolioBundle,
  writePortfolioBundle,
  type CaseStudiesMap,
  type PortfolioStateData,
} from "@/lib/content-store";
import { safeContactUrl, safeExternalUrl } from "@/lib/security";

function isSafeImagePath(src: string): boolean {
  if (!src) return false;
  if (src.startsWith("/images/") || src.startsWith("/api/media/") || src.startsWith("/videos/")) {
    return !src.includes("..") && !src.includes("\\");
  }
  return Boolean(safeExternalUrl(src));
}

function validateBundle(
  portfolio: PortfolioStateData,
  caseStudies: CaseStudiesMap
): string | null {
  if (!portfolio || typeof portfolio !== "object") {
    return "Data portofolio tidak valid.";
  }
  if (!portfolio.profile?.name?.trim()) {
    return "Nama profil wajib diisi.";
  }
  if (!Array.isArray(portfolio.education) || !Array.isArray(portfolio.software)) {
    return "Struktur pendidikan atau software tidak valid.";
  }
  if (!Array.isArray(portfolio.projects) || !Array.isArray(portfolio.certificates)) {
    return "Struktur proyek atau sertifikat tidak valid.";
  }
  if (!Array.isArray(portfolio.contacts)) {
    return "Struktur kontak tidak valid.";
  }

  for (const project of portfolio.projects) {
    if (!project.id?.trim() || !project.title?.trim()) {
      return "Setiap proyek wajib memiliki ID dan judul.";
    }
    if (project.url && !safeExternalUrl(project.url)) {
      return `Tautan GitHub proyek "${project.title}" harus berupa URL HTTPS yang valid.`;
    }
    if (project.liveUrl && !safeExternalUrl(project.liveUrl)) {
      return `Tautan deploy proyek "${project.title}" harus berupa URL HTTPS yang valid.`;
    }
    if (project.image?.src && !isSafeImagePath(project.image.src)) {
      return `Path gambar proyek "${project.title}" tidak diizinkan.`;
    }
  }

  for (const cert of portfolio.certificates) {
    if (!cert.id?.trim() || !cert.title?.id?.trim()) {
      return "Setiap sertifikat wajib memiliki ID dan judul.";
    }
    if (cert.image?.src && !isSafeImagePath(cert.image.src)) {
      return `Path gambar sertifikat "${cert.title.id}" tidak diizinkan.`;
    }
  }

  for (const contact of portfolio.contacts) {
    if (contact.url && !safeContactUrl(contact.url)) {
      return `Tautan kontak "${contact.label}" harus berupa HTTPS atau mailto yang valid.`;
    }
  }

  if (!caseStudies || typeof caseStudies !== "object") {
    return "Data studi kasus tidak valid.";
  }

  return null;
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Tidak terautentikasi." }, { status: 401 });
  }

  const bundle = await readPortfolioBundle({ fresh: true });
  return NextResponse.json(bundle, {
    headers: { "Cache-Control": "no-store, private" },
  });
}

export async function PUT(request: Request) {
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

  let body: { portfolio?: PortfolioStateData; caseStudies?: CaseStudiesMap };
  try {
    body = (await request.json()) as {
      portfolio?: PortfolioStateData;
      caseStudies?: CaseStudiesMap;
    };
  } catch {
    return NextResponse.json({ error: "Body JSON tidak valid." }, { status: 400 });
  }

  if (!body.portfolio || !body.caseStudies) {
    return NextResponse.json(
      { error: "Payload portfolio dan caseStudies wajib dikirim." },
      { status: 400 }
    );
  }

  const validationError = validateBundle(body.portfolio, body.caseStudies);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  try {
    const saved = await writePortfolioBundle(body.portfolio, body.caseStudies);
    revalidatePath("/");
    return NextResponse.json({
      ok: true,
      updatedAt: saved.updatedAt,
      storageMode: saved.storageMode,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Gagal menyimpan perubahan.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
