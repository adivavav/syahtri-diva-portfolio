"use client";

import { useEffect, useRef, useState } from "react";
import type { ProjectCaseStudy } from "@/data/caseStudies";
import type { CompetencyTile, Lang, PortfolioData } from "@/data/portfolio";
import Bell3D from "./Bell3D";
import BrandMark from "./BrandMark";
import CertificatesSection from "./CertificatesSection";
import ContactFooter from "./ContactFooter";
import FormalLanyard from "./FormalLanyard";
import ProjectsSection from "./ProjectsSection";
import SelectionHeading from "./SelectionHeading";
import SoftwareCarousel from "./SoftwareCarousel";

interface PortfolioAppProps {
  data: PortfolioData;
  caseStudies?: Record<string, ProjectCaseStudy>;
}

function CompetencyIcon({ icon }: { icon: CompetencyTile["icon"] }) {
  switch (icon) {
    case "web":
      return (
        <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="2.5" y="3.5" width="15" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <line x1="2.5" y1="7.5" x2="17.5" y2="7.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7.5 11L5.8 12.5L7.5 14M12.5 11L14.2 12.5L12.5 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "design":
      return (
        <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="14" cy="6" r="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M3 16.5L8.5 11L14 16.5H3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "database":
      return (
        <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <ellipse cx="10" cy="5.2" rx="6.5" ry="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M3.5 5.2V14.8C3.5 16.2 6.4 17.3 10 17.3C13.6 17.3 16.5 16.2 16.5 14.8V5.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M3.5 10C3.5 11.4 6.4 12.5 10 12.5C13.6 12.5 16.5 11.4 16.5 10" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "data":
      return (
        <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M4 15.5V10.5M10 15.5V5.5M16 15.5V8.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
          <line x1="2.5" y1="16.5" x2="17.5" y2="16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "language":
      return (
        <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="10" cy="10" rx="3.2" ry="7" stroke="currentColor" strokeWidth="1.4" />
          <line x1="3.3" y1="10" x2="16.7" y2="10" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
  }
}

const tileStyleMap: Record<CompetencyTile["variant"], string> = {
  terracotta: "glass-tile glass-tile-terracotta",
  white: "glass-tile glass-tile-white",
  charcoal: "glass-tile glass-tile-charcoal",
  violet: "glass-tile glass-tile-violet",
  slate: "glass-tile glass-tile-slate",
};

const tileMutedMap: Record<CompetencyTile["variant"], string> = {
  terracotta: "text-[#FFFDF5]/90",
  white: "text-[#4E586B]",
  charcoal: "text-[#FFFDF5]/88",
  violet: "text-[#333333]/85",
  slate: "text-[#333333]/85",
};

export default function PortfolioApp({ data, caseStudies }: PortfolioAppProps) {
  const [lang, setLang] = useState<Lang>("id");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("tentang");
  const [mobileProjectsExpanded, setMobileProjectsExpanded] = useState(false);
  const [mobileOverlay, setMobileOverlay] = useState<
    null | "sertifikat" | "proyek"
  >(null);

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const en = lang === "en";

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onResize = () => {
      if (mq.matches) setMobileOverlay(null);
    };
    mq.addEventListener("change", onResize);
    return () => mq.removeEventListener("change", onResize);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = [
      "tentang",
      "pendidikan",
      "software",
      "sertifikat",
      "proyek",
      "kontak",
    ];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const navItems = [
    { id: "tentang", href: "#tentang", label: en ? "About" : "Tentang" },
    { id: "pendidikan", href: "#pendidikan", label: en ? "Education" : "Pendidikan" },
    { id: "software", href: "#software", label: "Software Skills" },
    { id: "sertifikat", href: "#sertifikat", label: en ? "Certificates" : "Sertifikat" },
    { id: "proyek", href: "#proyek", label: en ? "Projects" : "Proyek" },
    { id: "kontak", href: "#kontak", label: en ? "Contact" : "Kontak" },
  ];

  // SVG ring circumference for GPA progress arc (r = 42 in 108x108 viewBox)
  const ringRadius = 42;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const gpaDashOffset =
    ringCircumference * (1 - data.profile.gpa.percent / 100);

  const formattedGpa = en
    ? data.profile.gpa.value
    : data.profile.gpa.value.replace(".", ",");
  const formattedMax = en
    ? data.profile.gpa.max
    : data.profile.gpa.max.replace(".", ",");
  const cvHref = en
    ? "/cv/CV_ATS_Syahtri_Diva_EN.pdf"
    : "/cv/CV_ATS_Syahtri_Diva_ID.pdf";

  return (
    <div className="relative min-h-dvh">
      <div className="paper-grain" aria-hidden="true" />

      <a href="#konten-utama" className="skip-link">
        {en ? "Skip to main content" : "Loncat ke konten utama"}
      </a>

      <header
        data-scrolled={scrolled ? "true" : "false"}
        className={`pointer-events-none fixed inset-x-0 top-0 z-40 transition-all duration-200 md:pointer-events-auto ${
          scrolled
            ? "md:border-b md:border-white/85 md:bg-white/75 md:shadow-[0_8px_28px_-18px_rgba(24,27,32,0.22)] md:backdrop-blur-xl"
            : "md:border-b md:border-transparent md:bg-transparent"
        }`}
      >
        <div className="pointer-events-auto mx-3 mt-2 flex h-[56px] items-center justify-between gap-4 rounded-2xl border border-white/90 bg-white/86 px-3.5 shadow-[0_8px_24px_-14px_rgba(24,27,32,0.24)] backdrop-blur-xl sm:mx-4 md:mx-auto md:mt-0 md:h-[76px] md:max-w-[940px] md:rounded-none md:border-0 md:bg-transparent md:px-6 md:shadow-none md:backdrop-blur-none lg:px-8">
          {/* Minimalist symbolic SD brand mark */}
          <a
            href="#tentang"
            onClick={(event) => {
              if (mobileOverlay) {
                event.preventDefault();
                setMobileOverlay(null);
                setMenuOpen(false);
                window.scrollTo({ top: 0, behavior: "auto" });
              }
            }}
            className="group flex shrink-0 items-center"
            aria-label={data.profile.name}
          >
            <BrandMark name={data.profile.name} />
          </a>

          <nav
            aria-label={en ? "Primary navigation" : "Navigasi utama"}
            className="hidden items-center gap-0.5 md:flex lg:gap-1"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative inline-flex min-h-[44px] items-center px-2 text-[13px] transition-colors lg:px-3 lg:text-sm ${
                    isActive
                      ? "font-semibold text-[#364C84]"
                      : "font-medium text-[#333333] hover:text-[#364C84]"
                  }`}
                >
                  <span className="relative py-1">
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#364C84] transition-opacity ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Highlighted encircled CV pill + Segmented ID | EN pill switcher on tablet & desktop */}
          <div className="hidden shrink-0 items-center gap-2 md:inline-flex">
            <div className="inline-flex items-center rounded-full border border-[#364C84]/35 bg-[#FFFDF5]/90 p-1 shadow-xs">
              <a
                href={cvHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  en
                    ? "Open ATS Resume PDF (English)"
                    : "Buka CV ATS PDF (Bahasa Indonesia)"
                }
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#364C84] px-3.5 text-xs font-bold text-[#FFFDF5] transition-colors hover:bg-[#283A68]"
              >
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M4 2.5H9.5L12.5 5.5V13.5H4V2.5Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.5 2.5V5.5H12.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6 8.5H10.5M6 11H9"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                </svg>
                <span>CV</span>
              </a>
            </div>

            <div
              role="group"
              aria-label={en ? "Language switcher" : "Pilihan bahasa"}
              className="inline-flex items-center rounded-full border border-black/12 bg-white/80 p-1 shadow-xs"
            >
              <button
                type="button"
                aria-pressed={lang === "id"}
                onClick={() => setLang("id")}
                className={`min-h-[36px] min-w-[38px] rounded-full px-2.5 text-xs font-bold transition-colors ${
                  lang === "id"
                    ? "bg-[#333333] text-white"
                    : "text-[#4E586B] hover:text-[#333333]"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                aria-pressed={lang === "en"}
                onClick={() => setLang("en")}
                className={`min-h-[36px] min-w-[38px] rounded-full px-2.5 text-xs font-bold transition-colors ${
                  lang === "en"
                    ? "bg-[#333333] text-white"
                    : "text-[#4E586B] hover:text-[#333333]"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile right controls: highlighted encircled CV pill + Menu toggle (>= 44px tap targets) */}
          <div className="flex items-center gap-2 md:hidden">
            <div className="inline-flex items-center rounded-full border border-[#364C84]/35 bg-[#FFFDF5]/95 p-0.5 shadow-xs">
              <a
                href={cvHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  en
                    ? "Open ATS Resume PDF (English)"
                    : "Buka CV ATS PDF (Bahasa Indonesia)"
                }
                className="inline-flex min-h-[38px] items-center gap-1 rounded-full bg-[#364C84] px-3 text-xs font-bold text-[#FFFDF5] transition-colors hover:bg-[#283A68]"
              >
                <span>CV</span>
              </a>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                menuOpen
                  ? en
                    ? "Close navigation menu"
                    : "Tutup menu navigasi"
                  : en
                    ? "Open navigation menu"
                    : "Buka menu navigasi"
              }
              onClick={() => setMenuOpen((prev) => !prev)}
              className="glass-logo-tile inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 text-xs font-bold text-[#333333] transition-colors hover:border-[#364C84] hover:text-[#364C84]"
            >
              <span>{menuOpen ? (en ? "Close" : "Tutup") : "Menu"}</span>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                {menuOpen ? (
                  <path d="M4.5 4.5L15.5 15.5M15.5 4.5L4.5 15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                ) : (
                  <path d="M3 5.5H17M3 10H17M3 14.5H17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Floating rounded mobile card drawer (no white backdrop behind it) */}
        {menuOpen ? (
          <div className="pointer-events-auto mx-3 mt-2 sm:mx-4 md:hidden">
            <nav
              id="mobile-nav-drawer"
              aria-label={en ? "Mobile navigation" : "Navigasi seluler"}
              className="rounded-[20px] border border-white/90 bg-white/92 p-3 shadow-[0_18px_40px_-16px_rgba(24,27,32,0.28)] backdrop-blur-xl"
            >
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive =
                    mobileOverlay === item.id ||
                    (!mobileOverlay && activeSection === item.id);
                  const opensDedicatedMobileView =
                    item.id === "sertifikat" || item.id === "proyek";
                  return (
                    <li key={item.href}>
                      {opensDedicatedMobileView ? (
                        <button
                          type="button"
                          onClick={() => {
                            setMobileOverlay(item.id as "sertifikat" | "proyek");
                            setMenuOpen(false);
                            window.scrollTo({ top: 0, behavior: "auto" });
                          }}
                          className={`flex min-h-[44px] w-full items-center rounded-xl px-3.5 text-left text-sm transition-colors ${
                            isActive
                              ? "bg-[#D0D9F5] font-semibold text-[#364C84]"
                              : "font-medium text-[#333333] hover:bg-white/70 hover:text-[#364C84]"
                          }`}
                        >
                          {item.label}
                        </button>
                      ) : (
                        <a
                          href={item.href}
                          onClick={(event) => {
                            if (mobileOverlay) {
                              event.preventDefault();
                              setMobileOverlay(null);
                              setMenuOpen(false);
                              requestAnimationFrame(() => {
                                requestAnimationFrame(() => {
                                  document
                                    .getElementById(item.id)
                                    ?.scrollIntoView({ behavior: "auto" });
                                });
                              });
                              return;
                            }
                            setMenuOpen(false);
                          }}
                          className={`flex min-h-[44px] items-center rounded-xl px-3.5 text-sm transition-colors ${
                            isActive
                              ? "bg-[#D0D9F5] font-semibold text-[#364C84]"
                              : "font-medium text-[#333333] hover:bg-white/70 hover:text-[#364C84]"
                          }`}
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 flex items-center justify-between border-t border-black/10 pt-3 px-1">
                <span className="text-xs font-medium text-[#4E586B]">
                  {en ? "Language" : "Bahasa"}
                </span>
                <div
                  role="group"
                  aria-label={en ? "Mobile language switcher" : "Pilihan bahasa seluler"}
                  className="inline-flex items-center rounded-full border border-black/12 bg-white/85 p-1"
                >
                  <button
                    type="button"
                    aria-pressed={lang === "id"}
                    onClick={() => setLang("id")}
                    className={`min-h-[36px] min-w-[40px] rounded-full px-3 text-xs font-bold ${
                      lang === "id"
                        ? "bg-[#333333] text-white"
                        : "text-[#4E586B]"
                    }`}
                  >
                    ID
                  </button>
                  <button
                    type="button"
                    aria-pressed={lang === "en"}
                    onClick={() => setLang("en")}
                    className={`min-h-[36px] min-w-[40px] rounded-full px-3 text-xs font-bold ${
                      lang === "en"
                        ? "bg-[#333333] text-white"
                        : "text-[#4E586B]"
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>
            </nav>
          </div>
        ) : null}
      </header>

      <main
        id="konten-utama"
        className="relative mx-auto max-w-[940px] px-4 pb-8 pt-20 sm:px-6 sm:pb-10 md:pb-12 md:pt-28 lg:px-8"
      >
        {mobileOverlay ? (
          <div className="md:hidden">
            <div className="mb-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOverlay(null);
                  window.scrollTo({ top: 0, behavior: "auto" });
                }}
                className="glass-logo-tile inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-xs font-semibold text-[#333333] transition-colors hover:border-[#364C84] hover:text-[#364C84]"
              >
                <span>{en ? "Back to Home" : "Kembali ke Beranda"}</span>
              </button>
            </div>

            {mobileOverlay === "sertifikat" ? (
              <CertificatesSection
                certificates={data.certificates}
                lang={lang}
                mobileGridMode
              />
            ) : (
              <ProjectsSection
                projects={data.projects}
                caseStudies={caseStudies}
                lang={lang}
                mobileCatalogOnly
              />
            )}
          </div>
        ) : null}

        <div className={mobileOverlay ? "hidden md:block" : "block"}>
        {/* Compact centered editorial hero poster with layered exhibition lanyard backdrop */}
        <section
          id="tentang"
          aria-labelledby="hero-name"
          className="relative scroll-mt-20 md:mx-auto md:max-w-[680px] md:scroll-mt-24 lg:max-w-none lg:min-h-[555px] lg:pt-3"
        >
          {/* Rich layered architectural studio backdrop behind the hanging 3D lanyard */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 left-0 z-0 h-[230px] w-[195px] sm:left-4 sm:h-[260px] sm:w-[220px] lg:top-8 lg:left-1/2 lg:h-[430px] lg:w-[390px] lg:-translate-x-1/2"
          >
            <svg viewBox="0 0 390 430" fill="none" className="h-full w-full">
              <defs>
                <radialGradient id="stageSpotlight" cx="50%" cy="54%" r="48%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.68" />
                  <stop offset="68%" stopColor="#D3DCEE" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#D3DCEE" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="stagePlate" x1="120" y1="70" x2="280" y2="375" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#333333" stopOpacity="0.09" />
                  <stop offset="100%" stopColor="#364C84" stopOpacity="0.05" />
                </linearGradient>
              </defs>

              {/* Soft studio spotlight halo behind the lanyard */}
              <circle cx="195" cy="235" r="175" fill="url(#stageSpotlight)" />

              {/* Frosted dark-slate vertical capsule plate for badge figure-ground depth */}
              <rect
                x="114"
                y="84"
                width="162"
                height="282"
                rx="81"
                fill="url(#stagePlate)"
                stroke="#333333"
                strokeOpacity="0.1"
                strokeWidth="1.2"
              />

              {/* Concentric hairline outer studio compass circle */}
              <circle
                cx="195"
                cy="235"
                r="142"
                stroke="#333333"
                strokeOpacity="0.12"
                strokeWidth="1.1"
              />

              {/* Precision partial cobalt technical arc with endpoint nodes */}
              <path
                d="M 86 146 A 142 142 0 1 1 288 342"
                stroke="#364C84"
                strokeOpacity="0.48"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <circle cx="86" cy="146" r="3.5" fill="#FFFFFF" stroke="#364C84" strokeWidth="1.6" />
              <circle cx="288" cy="342" r="3.5" fill="#364C84" />

              {/* Subtle rotated architectural diamond hairline */}
              <rect
                x="113"
                y="153"
                width="164"
                height="164"
                rx="14"
                transform="rotate(45 195 235)"
                stroke="#364C84"
                strokeOpacity="0.18"
                strokeWidth="1.1"
                strokeDasharray="4 5"
              />

              {/* Fine horizontal & vertical registration hairlines */}
              <line x1="36" y1="235" x2="74" y2="235" stroke="#333333" strokeOpacity="0.18" strokeWidth="1" />
              <line x1="316" y1="235" x2="354" y2="235" stroke="#333333" strokeOpacity="0.18" strokeWidth="1" />

              {/* Registration crosshairs */}
              <path d="M312 104V116M306 110H318" stroke="#364C84" strokeOpacity="0.65" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M78 340V352M72 346H84" stroke="#333333" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </div>

          {/* Unified Mobile Poster Layout (< lg): Row 1 = Compact Lanyard + Name/IPK side-by-side; Row 2 = Full-width About + 5-tile grid */}
          <div className="relative z-10 lg:hidden">
            <div className="grid grid-cols-[150px_minmax(0,1fr)] items-start gap-3 sm:grid-cols-[175px_minmax(0,1fr)] sm:gap-5">
              {/* Shorter hanging lanyard integrated right beside identity & IPK */}
              <div className="relative h-[248px] w-full">
                <FormalLanyard en={en} />
              </div>

              {/* Identity + compact square IPK card paired cleanly beside lanyard */}
              <div className="flex flex-col items-start gap-2.5 pt-3">
                <div>
                  <h1 className="text-[25px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#333333] sm:text-3xl">
                    Syahtri Diva
                  </h1>
                  <p className="mt-1 text-xs font-semibold text-[#364C84] sm:text-sm">
                    {data.profile.role[lang]}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#4E586B] sm:text-xs">
                    {data.profile.major[lang]}
                  </p>
                </div>

                <div className="glass-card flex w-full max-w-[146px] flex-col items-center rounded-[18px] p-2.5 sm:max-w-[164px] sm:p-3">
                  <p className="self-start text-[10.5px] font-bold tracking-wide text-[#4E586B]">
                    {en ? "GPA" : "IPK"}
                  </p>
                  <div className="relative mt-0.5 flex h-[86px] w-[86px] items-center justify-center sm:h-[96px] sm:w-[96px]">
                    <svg
                      viewBox="0 0 108 108"
                      className="h-full w-full -rotate-90"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="gpaArcGradMob" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#364C84" />
                          <stop offset="100%" stopColor="#95B1EE" />
                        </linearGradient>
                      </defs>
                      <circle
                        cx="54"
                        cy="54"
                        r={ringRadius}
                        fill="none"
                        stroke="rgba(44, 64, 168, 0.14)"
                        strokeWidth="10"
                      />
                      <circle
                        cx="54"
                        cy="54"
                        r={ringRadius}
                        fill="none"
                        stroke="url(#gpaArcGradMob)"
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={gpaDashOffset}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-lg font-extrabold leading-none tracking-tight text-[#333333]">
                        {formattedGpa}
                      </span>
                      <span className="mt-0.5 text-[9.5px] font-semibold leading-none text-[#4E586B]">
                        / {formattedMax}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Unified About Diva card + full-width availability badge + proof highlights + direct CTAs */}
            <article className="glass-card relative mt-3 rounded-[20px] p-4 pt-5">
              <Bell3D en={en} />
              <div className="flex flex-wrap items-center justify-between gap-2 pl-6">
                <h2 className="text-sm font-bold tracking-[-0.02em] text-[#333333]">
                  {en ? "About Diva" : "Tentang Diva"}
                </h2>
                <span className="inline-flex items-center rounded-full bg-[#D0D9F5]/90 px-2.5 py-0.5 text-[10.5px] font-bold text-[#364C84]">
                  {en
                    ? "Open for Intern & Junior Roles"
                    : "Terbuka untuk Magang & Junior"}
                </span>
              </div>
              <p className="mt-2 text-[12.5px] leading-relaxed text-[#333333]">
                {data.profile.bio[lang]}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-[#D0D9F5]/80 px-2.5 py-1 text-[10.5px] font-semibold text-[#364C84]">
                  {en ? "Practicum Assistant (3 CS Courses)" : "Asisten Praktikum 3 MK Inti"}
                </span>
                <span className="rounded-full bg-[#E7F1AB]/90 px-2.5 py-1 text-[10.5px] font-semibold text-[#333333]">
                  {en ? "Semifinalist GDGoC ITB Hackathon" : "Semifinalis Hackathon GDGoC ITB"}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <a
                  href="#proyek"
                  className="inline-flex min-h-[40px] items-center rounded-full bg-[#364C84] px-4 text-xs font-bold text-[#FFFDF5] transition-colors hover:bg-[#283A68]"
                >
                  {en ? "View Projects" : "Lihat Proyek"}
                </a>
                <a
                  href="#kontak"
                  className="glass-logo-tile inline-flex min-h-[40px] items-center rounded-full px-4 text-xs font-bold text-[#333333] transition-colors hover:border-[#364C84] hover:text-[#364C84]"
                >
                  {en ? "Contact" : "Hubungi"}
                </a>
              </div>
            </article>

            <div
              aria-label={en ? "Core competencies" : "Keahlian utama"}
              className="mt-2.5 grid grid-cols-3 gap-2"
            >
              {data.competencies.map((tile, index) => (
                <div
                  key={tile.id}
                  className={`flex min-h-[70px] flex-col justify-between rounded-[14px] p-2.5 ${
                    tileStyleMap[tile.variant]
                  } ${index === 3 ? "col-span-1" : ""}`}
                >
                  <CompetencyIcon icon={tile.icon} />
                  <div className="mt-1.5">
                    <p className="text-[10.5px] font-bold leading-tight">
                      {tile.title[lang]}
                    </p>
                    <p className={`mt-0.5 text-[9.5px] leading-tight ${tileMutedMap[tile.variant]}`}>
                      {tile.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop 3D Lanyard & 3-zone Poster Grid (>= lg, untouched!) */}
          <div className="hidden lg:block">
            <div className="lg:absolute lg:inset-x-0 lg:-top-4 lg:z-10 lg:h-[550px]">
              <FormalLanyard en={en} />
            </div>

            <div className="lg:pointer-events-none lg:relative lg:z-20 lg:grid lg:grid-cols-[272px_250px_240px] lg:items-start lg:justify-center lg:gap-4">
            {/* Left wing: frosted About card with interactive 3D bell + staggered 5 tiles */}
            <div className="order-1 flex flex-col gap-3 sm:gap-4 lg:order-1 lg:pointer-events-none lg:pt-4">
              <article className="glass-card relative w-full rounded-[18px] p-3.5 pt-5 sm:max-w-[266px] sm:rounded-[22px] sm:p-5 sm:pt-6 lg:pointer-events-auto">
                <Bell3D en={en} />
                <h2 className="pl-5 text-[13px] font-bold tracking-[-0.02em] text-[#333333] sm:pl-6 sm:text-base">
                  {en ? "About Diva" : "Tentang Diva"}
                </h2>
                <p className="mt-2 text-[11.5px] leading-relaxed text-[#333333] sm:mt-2.5 sm:text-[13px]">
                  {data.profile.bio[lang]}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-[#D0D9F5]/85 px-2.5 py-0.5 text-[10px] font-semibold text-[#364C84]">
                    {en ? "Practicum Assistant · 3 CS Courses" : "Asisten Praktikum · 3 MK Inti"}
                  </span>
                  <span className="rounded-full bg-[#E7F1AB]/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#333333]">
                    {en ? "Semifinalist GDGoC ITB 2026" : "Semifinalis Hackathon ITB 2026"}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <a
                    href="#proyek"
                    className="inline-flex min-h-[38px] items-center rounded-full bg-[#364C84] px-3.5 text-xs font-bold text-[#FFFDF5] transition-colors hover:bg-[#283A68]"
                  >
                    {en ? "View Projects" : "Lihat Proyek"}
                  </a>
                  <a
                    href="#kontak"
                    className="glass-logo-tile inline-flex min-h-[38px] items-center rounded-full px-3.5 text-xs font-bold text-[#333333] transition-colors hover:border-[#364C84] hover:text-[#364C84]"
                  >
                    {en ? "Contact" : "Hubungi"}
                  </a>
                </div>
              </article>

              <div
                aria-label={en ? "Core competencies" : "Keahlian utama"}
                className="grid w-full grid-cols-2 gap-1.5 sm:max-w-[268px] sm:grid-cols-3 sm:gap-2 lg:pointer-events-auto lg:ml-1"
              >
                {data.competencies.map((tile, index) => (
                  <div
                    key={tile.id}
                    className={`flex min-h-[66px] flex-col justify-between rounded-[13px] p-2 sm:min-h-[84px] sm:rounded-[16px] sm:p-2.5 ${
                      tileStyleMap[tile.variant]
                    } ${index === 0 ? "sm:col-start-2" : ""}`}
                  >
                    <CompetencyIcon icon={tile.icon} />
                    <div className="mt-1.5 sm:mt-2">
                      <p className="text-[10px] font-bold leading-tight sm:text-[11px]">
                        {tile.title[lang]}
                      </p>
                      <p className={`mt-0.5 text-[9px] leading-tight sm:text-[10px] ${tileMutedMap[tile.variant]}`}>
                        {tile.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Center spacer keeping the hanging 3D lanyard unobstructed */}
            <div className="hidden lg:order-2 lg:block" aria-hidden="true" />

            {/* Right wing: identity + clean compact square GPA gauge card */}
            <div className="order-2 flex flex-col items-start gap-3 sm:gap-5 lg:order-3 lg:pointer-events-none lg:pt-8">
              <div className="lg:pointer-events-auto">
                <span className="mb-2.5 inline-flex items-center rounded-full bg-[#D0D9F5]/85 px-3 py-1 text-[11px] font-bold tracking-wide text-[#364C84]">
                  {en ? "Open for Intern / Junior Role" : "Terbuka: Magang / Junior"}
                </span>
                <h1
                  id="hero-name"
                  className="text-[26px] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#333333] sm:text-[clamp(2.05rem,3.8vw,2.95rem)]"
                >
                  Syahtri
                  <br />
                  Diva
                </h1>
                <p className="mt-1.5 text-xs font-bold text-[#364C84] sm:mt-2 sm:text-sm">
                  {data.profile.role[lang]}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#4E586B] sm:text-[13px]">
                  {data.profile.major[lang]}
                </p>
              </div>

              {/* Clean compact square frosted GPA card */}
              <div className="glass-card flex w-full max-w-[152px] flex-col items-center rounded-[18px] p-3 sm:max-w-[176px] sm:rounded-[22px] sm:p-4 lg:pointer-events-auto lg:mt-3 lg:ml-6">
                <p className="self-start text-[11px] font-bold tracking-wide text-[#4E586B] sm:text-xs">
                  {en ? "GPA" : "IPK"}
                </p>
                <div className="relative mt-1 flex h-[92px] w-[92px] items-center justify-center sm:h-[116px] sm:w-[116px]">
                  <svg
                    viewBox="0 0 108 108"
                    className="h-full w-full -rotate-90"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="gpaArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#364C84" />
                        <stop offset="100%" stopColor="#95B1EE" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="54"
                      cy="54"
                      r={ringRadius}
                      fill="none"
                      stroke="rgba(44, 64, 168, 0.14)"
                      strokeWidth="10"
                    />
                    <circle
                      cx="54"
                      cy="54"
                      r={ringRadius}
                      fill="none"
                      stroke="url(#gpaArcGrad)"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={gpaDashOffset}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-extrabold leading-none tracking-tight text-[#333333] sm:text-2xl">
                      {formattedGpa}
                    </span>
                    <span className="mt-1 text-[10px] font-semibold leading-none text-[#4E586B] sm:text-[11px]">
                      / {formattedMax}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </section>

        {/* Centered Education section (side-by-side 2-column grid even on mobile) */}
        <section
          id="pendidikan"
          aria-labelledby="education-heading"
          className="mx-auto mt-12 max-w-[540px] scroll-mt-20 sm:mt-16 md:mt-20 md:scroll-mt-24"
        >
          <SelectionHeading
            id="education-heading"
            align="center"
            cursorCorner="bottom-right"
          >
            {en ? "Education" : "Pendidikan"}
          </SelectionHeading>

          <ol className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
            {data.education.map((edu) => (
              <li
                key={edu.id}
                className="grid grid-cols-[108px_minmax(0,1fr)] items-start gap-3 sm:grid-cols-[152px_minmax(0,1fr)] sm:gap-5"
              >
                <span className="glass-logo-tile inline-flex w-fit items-center rounded-[10px] px-2.5 py-1 text-[10.5px] font-bold tracking-tight text-[#364C84] sm:px-3 sm:py-1.5 sm:text-xs">
                  {edu.period[lang]}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#333333] sm:text-lg">
                    {edu.institution}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#4E586B] sm:text-sm">
                    {edu.program[lang]}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#4E586B] sm:text-xs">{edu.location}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Centered Experience section directly below Education */}
        {data.experiences && data.experiences.length > 0 ? (
          <section
            id="pengalaman"
            aria-labelledby="experience-heading"
            className="mx-auto mt-12 max-w-[540px] scroll-mt-20 sm:mt-14 md:mt-16 md:scroll-mt-24"
          >
            <SelectionHeading
              id="experience-heading"
              align="center"
              cursorCorner="bottom-right"
            >
              {en ? "Experience" : "Pengalaman"}
            </SelectionHeading>

            <ol className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
              {data.experiences.map((exp) => (
                <li
                  key={exp.id}
                  className="grid grid-cols-[108px_minmax(0,1fr)] items-start gap-3 sm:grid-cols-[152px_minmax(0,1fr)] sm:gap-5"
                >
                  <span className="glass-logo-tile inline-flex w-fit items-center rounded-[10px] px-2.5 py-1 text-[10.5px] font-bold tracking-tight text-[#364C84] sm:px-3 sm:py-1.5 sm:text-xs">
                    {exp.period[lang]}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#333333] sm:text-lg">
                      {exp.role[lang]}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#364C84] sm:text-sm">
                      {exp.organization}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4E586B] sm:text-[13.5px]">
                      {exp.summary[lang]}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {/* Centered navbar-wide slim Software Skills carousel */}
        <section
          id="software"
          aria-labelledby="software-heading"
          className="mx-auto mt-12 w-full scroll-mt-20 sm:mt-16 md:mt-20 md:scroll-mt-24"
        >
          <SelectionHeading
            id="software-heading"
            align="center"
            cursorCorner="bottom-right"
          >
            Software Skills
          </SelectionHeading>

          <div className="mt-6 sm:mt-7">
            <SoftwareCarousel items={data.software} lang={lang} />
          </div>
        </section>

        {/* Certificates section (year-grouped editorial timeline) placed before Projects */}
        <CertificatesSection certificates={data.certificates} lang={lang} />

        {/* Projects showcase below Certificates: compact rotating 3D on mobile, full stage + archive on desktop */}
        <ProjectsSection
          projects={data.projects}
          caseStudies={caseStudies}
          lang={lang}
          mobileArchiveOpen={mobileProjectsExpanded}
          onToggleMobileArchive={() =>
            setMobileProjectsExpanded((prev) => !prev)
          }
        />
        </div>
      </main>

      {/* Bento Contact Footer (hidden when mobile navbar Sertifikat/Proyek overlay is active) */}
      {!mobileOverlay ? (
        <ContactFooter
          name={data.profile.name}
          role={data.profile.role[lang]}
          contacts={data.contacts}
          projects={data.projects}
          lang={lang}
          onBackToTop={() => {
            window.scrollTo({ top: 0, behavior: "auto" });
          }}
        />
      ) : null}
    </div>
  );
}
