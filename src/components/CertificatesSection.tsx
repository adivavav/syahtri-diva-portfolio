"use client";

import { useEffect, useRef, useState } from "react";
import type { CertificateItem, Lang } from "@/data/portfolio";
import SelectionHeading from "./SelectionHeading";

interface CertificatesSectionProps {
  certificates: CertificateItem[];
  lang: Lang;
  mobileGridMode?: boolean;
}

export default function CertificatesSection({
  certificates,
  lang,
  mobileGridMode = false,
}: CertificatesSectionProps) {
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const en = lang === "en";

  useEffect(() => {
    if (activeCert) {
      closeBtnRef.current?.focus();
    }
  }, [activeCert]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && activeCert) {
        setActiveCert(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCert]);

  if (!certificates.length) {
    return null;
  }

  // Group certificates reverse-chronologically by year
  const groupedByYear = Array.from(
    certificates.reduce((acc, cert) => {
      const list = acc.get(cert.year) ?? [];
      list.push(cert);
      acc.set(cert.year, list);
      return acc;
    }, new Map<string, CertificateItem[]>())
  ).sort(([yearA], [yearB]) => Number(yearB) - Number(yearA));

  const uniqueIssuers = new Set(certificates.map((c) => c.issuer)).size;
  const years = groupedByYear.map(([y]) => Number(y));
  const yearRange =
    years.length > 1
      ? `${Math.min(...years)} - ${Math.max(...years)}`
      : `${years[0] ?? ""}`;

  return (
    <section
      id="sertifikat"
      aria-labelledby="certificates-heading"
      className="mx-auto mt-20 w-full scroll-mt-24 sm:mt-24"
    >
      {/* Editorial Section Heading (centered) + Summary Stats Bar */}
      <div className="flex flex-col items-center gap-5">
        <SelectionHeading
          id="certificates-heading"
          align="center"
          cursorCorner="bottom-right"
        >
          {en ? "Certificates" : "Sertifikat"}
        </SelectionHeading>

        <div className="flex w-full flex-col justify-between gap-2 pb-1 sm:flex-row sm:items-baseline">
          <p className="text-sm text-[#4E586B]">
            <strong className="font-bold text-[#333333]">
              {certificates.length}
            </strong>{" "}
            {en ? "credentials" : "sertifikat"}
            <span className="mx-2 text-black/25">·</span>
            <strong className="font-bold text-[#333333]">
              {uniqueIssuers}
            </strong>{" "}
            {en ? "issuers" : "penerbit"}
            <span className="mx-2 text-black/25">·</span>
            <strong className="font-bold text-[#333333]">{yearRange}</strong>
          </p>

          <p className="text-xs font-medium text-[#4E586B]">
            {en
              ? "Competency certifications & training, grouped by year."
              : "Sertifikasi kompetensi dan pelatihan, disusun per tahun."}
          </p>
        </div>
      </div>

      {/* Dedicated 2-Column Image Card Grid ONLY when opened directly from Mobile Navbar Menu */}
      {mobileGridMode ? (
        <div
          data-mobile-cert-grid="true"
          className="mt-5 grid grid-cols-2 gap-3"
        >
          {certificates.map((cert) => (
            <article
              key={cert.id}
              className="glass-card flex flex-col justify-between overflow-hidden rounded-2xl p-2.5"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="block w-full overflow-hidden rounded-xl border border-black/8 bg-[#D0D9F5]"
                  aria-label={
                    en
                      ? `Open ${cert.title.en}`
                      : `Buka ${cert.title.id}`
                  }
                >
                  <img
                    src={cert.image.src}
                    width={cert.image.width}
                    height={cert.image.height}
                    loading="lazy"
                    alt={cert.image.alt[lang]}
                    className="h-[104px] w-full object-cover object-top"
                  />
                </button>
                <div className="mt-2.5 px-0.5">
                  <span className="inline-block rounded-md bg-[#D0D9F5] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#364C84]">
                    {cert.year}
                  </span>
                  <h4 className="mt-1.5 text-[12px] font-bold leading-snug text-[#333333]">
                    {cert.title[lang]}
                  </h4>
                  <p className="mt-0.5 text-[10.5px] font-semibold leading-tight text-[#364C84]">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveCert(cert)}
                className="mt-2.5 inline-flex min-h-[38px] w-full items-center justify-center rounded-xl bg-[#333333] px-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#364C84]"
              >
                <span>{en ? "View" : "Lihat"}</span>
              </button>
            </article>
          ))}
        </div>
      ) : (
      /* Year-Grouped Asymmetric Editorial Timeline (compact 2-column grid on mobile) */
      <div className="mt-4 sm:mt-5">
        {groupedByYear.map(([year, items]) => (
          <div
            key={year}
            className="grid grid-cols-[52px_minmax(0,1fr)] items-start gap-2.5 border-t border-black/12 py-3 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-5 sm:py-5 md:grid-cols-[190px_minmax(0,1fr)] md:gap-8 md:py-7"
          >
            {/* Left column: compact year heading */}
            <div>
              <h3 className="text-base font-extrabold tracking-tight text-[#333333] sm:text-2xl md:text-3xl">
                {year}
              </h3>
              <p className="mt-0.5 text-[10px] font-medium text-[#4E586B] sm:mt-1 sm:text-xs">
                {items.length}{" "}
                {en
                  ? items.length === 1
                    ? "cert"
                    : "certs"
                  : "sertif"}
              </p>
            </div>

            {/* Right column: compact credential rows on mobile, full editorial on sm+ */}
            <div className="divide-y divide-black/10">
              {items.map((cert) => (
                <article
                  key={cert.id}
                  className="flex flex-row items-center justify-between gap-2 py-1 first:pt-0 last:pb-0 sm:items-start sm:gap-6"
                >
                  <div className="min-w-0">
                    <h4 className="text-[13px] font-bold leading-snug text-[#333333] sm:text-[17px]">
                      {cert.title[lang]}
                    </h4>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#364C84] sm:mt-1 sm:text-sm">
                      {cert.issuer}
                    </p>
                    <p className="mt-1 hidden text-xs font-medium text-[#4E586B] sm:block">
                      {en ? `Issued ${cert.year}` : `Diterbitkan ${cert.year}`}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="inline-flex min-h-[44px] w-fit shrink-0 items-center rounded-[10px] px-2.5 text-xs font-semibold text-[#364C84] transition-colors hover:bg-[#D0D9F5] hover:text-[#1D2D82] active:bg-[#D5DDF5] sm:px-3 sm:text-sm"
                  >
                    <span className="sm:hidden">{en ? "View" : "Lihat"}</span>
                    <span className="hidden sm:inline">
                      {en ? "View credential" : "Lihat sertifikat"}
                    </span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        ))}
        <div className="border-t border-black/12" aria-hidden="true" />
      </div>
      )}

      {/* Accessible Certificate Lightbox Dialog */}
      {activeCert ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setActiveCert(null);
            }
          }}
        >
          <div className="max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-[22px] bg-white p-5 shadow-xl sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#364C84]">
                  {activeCert.year} · {activeCert.issuer}
                </p>
                <h3
                  id="certificate-lightbox-title"
                  className="mt-0.5 text-lg font-bold text-[#333333] sm:text-xl"
                >
                  {activeCert.title[lang]}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label={
                  en
                    ? "Close certificate preview"
                    : "Tutup pratinjau sertifikat"
                }
                className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[10px] border border-black/15 text-[#333333] hover:bg-[#F3F5FA]"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-black/10 bg-[#F3F5FA]">
              <img
                src={activeCert.image.src}
                width={activeCert.image.width}
                height={activeCert.image.height}
                alt={activeCert.image.alt[lang]}
                className="mx-auto max-h-[70dvh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
