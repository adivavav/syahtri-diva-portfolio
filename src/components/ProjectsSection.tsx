"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { ProjectCaseStudy } from "@/data/caseStudies";
import type { Lang, ProjectGroupId, ProjectItem } from "@/data/portfolio";
import { safeExternalUrl } from "@/lib/security";
import CaseStudyModal from "./CaseStudyModal";
import ProjectDemoStage from "./ProjectDemoStage";
import SelectionHeading from "./SelectionHeading";

const RetroComputer3D = dynamic(() => import("./RetroComputer3D"), {
  ssr: false,
});
const MobileStage3D = dynamic(() => import("./MobileStage3D"), {
  ssr: false,
});

const WEB_GROUPS: {
  id: Exclude<ProjectGroupId, "android-app">;
  label: { id: string; en: string };
  chip: { id: string; en: string };
}[] = [
  {
    id: "brand-profile",
    label: { id: "Brand Profile & 3D Showcase", en: "Brand Profile & 3D Showcase" },
    chip: { id: "Brand Profile", en: "Brand Profile" },
  },
  {
    id: "office-saas",
    label: { id: "Web App Kantor & SaaS", en: "Office & SaaS Web Apps" },
    chip: { id: "Web App Kantor & SaaS", en: "Office & SaaS" },
  },
  {
    id: "pos-business",
    label: { id: "POS & Sistem Bisnis", en: "POS & Business Systems" },
    chip: { id: "POS", en: "POS" },
  },
  {
    id: "service-platform",
    label: {
      id: "Portal Layanan & Transaksi",
      en: "Service & Transaction Portal",
    },
    chip: {
      id: "Portal Layanan & Transaksi",
      en: "Service & Transaction",
    },
  },
  {
    id: "data-analysis",
    label: {
      id: "Analisis Data & Dashboard",
      en: "Data Analysis & Dashboard",
    },
    chip: {
      id: "Analisis Data",
      en: "Data Analysis",
    },
  },
];

const GROUP_LABEL_MAP: Record<ProjectGroupId, { id: string; en: string }> = {
  "brand-profile": { id: "Brand Profile & 3D Showcase", en: "Brand Profile & 3D Showcase" },
  "office-saas": { id: "Web App Kantor & SaaS", en: "Office & SaaS Web Apps" },
  "pos-business": { id: "POS & Sistem Bisnis", en: "POS & Business Systems" },
  "service-platform": {
    id: "Portal Layanan & Transaksi",
    en: "Service & Transaction Portal",
  },
  "data-analysis": {
    id: "Analisis Data & Dashboard",
    en: "Data Analysis & Dashboard",
  },
  "android-app": { id: "Aplikasi Android", en: "Android Apps" },
};

interface ProjectsSectionProps {
  projects: ProjectItem[];
  caseStudies?: Record<string, ProjectCaseStudy>;
  lang: Lang;
  mobileArchiveOpen?: boolean;
  onToggleMobileArchive?: () => void;
  mobileCatalogOnly?: boolean;
}

export default function ProjectsSection({
  projects,
  caseStudies,
  lang,
  mobileArchiveOpen = false,
  onToggleMobileArchive,
  mobileCatalogOnly = false,
}: ProjectsSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id ?? "");
  const [query, setQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState<ProjectGroupId | "all">("all");
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(
    null
  );
  const [caseStudyProject, setCaseStudyProject] = useState<ProjectItem | null>(
    null
  );
  const [mobileReelIndex, setMobileReelIndex] = useState(0);
  const [viewportMode, setViewportMode] = useState<"unknown" | "mobile" | "desktop">("unknown");
  const mobileReelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  // Gate heavy WebGL canvases by real viewport so mobile never mounts desktop 3D and vice versa
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setViewportMode(mq.matches ? "desktop" : "mobile");
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Curated Top 5 strongest live projects for mobile 1-scroll showcase (all with live demos & repo posters)
  const mobileReelProjects = [
    projects.find((p) => p.id === "kelana"),
    projects.find((p) => p.id === "cafe-kuva"),
    projects.find((p) => p.id === "kavia-graduation"),
    projects.find((p) => p.id === "karya"),
    projects.find((p) => p.id === "roselle-lip-lab"),
  ].filter((p): p is ProjectItem => Boolean(p));

  useEffect(() => {
    const onScroll = () => {
      const el = mobileReelRef.current;
      if (!el || mobileReelProjects.length < 2) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const idx = Math.min(
        mobileReelProjects.length - 1,
        Math.round(progress * (mobileReelProjects.length - 1))
      );
      setMobileReelIndex(idx);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileReelProjects.length]);

  const jumpToMobileReel = (idx: number) => {
    const el = mobileReelRef.current;
    if (!el || mobileReelProjects.length < 2) return;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetY =
      window.scrollY +
      el.getBoundingClientRect().top +
      (idx / (mobileReelProjects.length - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const activeMobileProject =
    mobileReelProjects[mobileReelIndex] ?? projects[0];
  const activeMobileLive = activeMobileProject?.liveUrl
    ? safeExternalUrl(activeMobileProject.liveUrl)
    : null;
  const activeMobileGithub = activeMobileProject
    ? safeExternalUrl(activeMobileProject.url)
    : null;

  const en = lang === "en";
  const selectedIndex = Math.max(
    0,
    projects.findIndex((p) => p.id === selectedId)
  );
  const selectedProject = projects[selectedIndex] ?? projects[0];

  useEffect(() => {
    if (lightboxProject) {
      closeBtnRef.current?.focus();
    }
  }, [lightboxProject]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && lightboxProject) {
        setLightboxProject(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxProject]);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredProjects = projects.filter((p) => {
    if (activeGroup !== "all" && p.group !== activeGroup) return false;
    if (!normalizedQuery) return true;
    const groupMeta = GROUP_LABEL_MAP[p.group];
    const haystack = [
      p.projectType.id,
      p.projectType.en,
      groupMeta.id,
      groupMeta.en,
      ...p.typeKeywords,
      p.category,
      p.title,
      ...p.technologies,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const groupedWebProjects = WEB_GROUPS.map((group) => ({
    ...group,
    items: filteredProjects.filter(
      (p) => p.category === "web" && p.group === group.id
    ),
  })).filter((group) => group.items.length > 0);
  const androidProjects = filteredProjects.filter(
    (p) => p.category === "android"
  );

  if (!projects.length || !selectedProject) {
    return null;
  }

  const selectedGithub = safeExternalUrl(selectedProject.url);
  const selectedLive = selectedProject.liveUrl
    ? safeExternalUrl(selectedProject.liveUrl)
    : null;

  return (
    <section
      id="proyek"
      aria-labelledby="projects-heading"
      className={`mx-auto w-full scroll-mt-24 ${
        mobileCatalogOnly ? "mt-2" : "mt-20 sm:mt-24"
      }`}
    >
      {/* Split Projects Intro with Interactive 3D Computer (omitted in mobile navbar direct catalog view) */}
      {!mobileCatalogOnly ? (
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,1fr)_320px] lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <SelectionHeading
            id="projects-heading"
            align="left"
            cursorCorner="bottom-right"
          >
            {en ? "Projects" : "Proyek"}
          </SelectionHeading>

          <p className="mt-4 max-w-[460px] text-sm leading-relaxed text-[#4E586B] sm:text-[15px]">
            {en
              ? "Selected full-stack web applications and native Android apps built with Next.js, Laravel, MySQL, and Kotlin."
              : "Pilihan aplikasi web full stack dan aplikasi Android yang dibangun dengan Next.js, Laravel, MySQL, dan Kotlin."}
          </p>
        </div>

        <RetroComputer3D activeLabel={selectedProject.title} />
      </div>
      ) : (
        <div className="flex flex-col items-center text-center">
          <SelectionHeading
            id="projects-heading"
            align="center"
            cursorCorner="bottom-right"
          >
            {en ? "Projects" : "Proyek"}
          </SelectionHeading>
        </div>
      )}

      {/* Mobile-only Sticky 1-Scroll Rotating 3D Projects Showcase (ONLY on initial scroll, NOT when opened directly from navbar!) */}
      {!mobileCatalogOnly && activeMobileProject ? (
        <div
          ref={mobileReelRef}
          data-mobile-project-reel="true"
          style={{ height: `${mobileReelProjects.length * 72}dvh` }}
          className="relative mt-6 md:hidden"
        >
          <div className="sticky top-0 flex h-[100dvh] flex-col justify-between pt-[78px] pb-[max(20px,env(safe-area-inset-bottom))]">
            {/* Top Centered Copy & CTAs */}
            <div className="mx-auto flex w-full max-w-[330px] flex-col items-center text-center">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#364C84] uppercase">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#364C84]" />
                <span>{activeMobileProject.projectType[lang]}</span>
              </p>

              <h3 className="mt-2 text-[32px] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#333333]">
                {activeMobileProject.title}
                <span className="text-[#364C84]">.</span>
              </h3>

              <p className="mt-2 max-w-[300px] text-sm leading-relaxed text-[#4E586B]">
                {activeMobileProject.demoTagline[lang]}
              </p>

              <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setCaseStudyProject(activeMobileProject)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#364C84] px-4 text-xs font-semibold text-white"
                >
                  <span>{en ? "Case study" : "Studi kasus"}</span>
                </button>

                {activeMobileLive ? (
                  <a
                    href={activeMobileLive}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-full bg-[#333333] px-4 text-xs font-semibold text-white"
                  >
                    <span>{en ? "Live site" : "Buka web"}</span>
                  </a>
                ) : activeMobileGithub ? (
                  <a
                    href={activeMobileGithub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-full bg-[#333333] px-4 text-xs font-semibold text-white"
                  >
                    <span>GitHub</span>
                  </a>
                ) : null}

                {onToggleMobileArchive ? (
                  <button
                    type="button"
                    aria-expanded={mobileArchiveOpen}
                    onClick={onToggleMobileArchive}
                    className="glass-logo-tile inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold text-[#333333]"
                  >
                    <span>
                      {mobileArchiveOpen
                        ? en
                          ? "Hide list"
                          : "Sembunyikan"
                        : en
                          ? `All (${projects.length})`
                          : `Semua (${projects.length})`}
                    </span>
                  </button>
                ) : null}
              </div>
            </div>

            {/* Center Borderless HD Rotating 3D Device (mounted ONLY on mobile viewports, always using repo poster!) */}
            <div className="my-auto flex w-full items-center justify-center">
              {viewportMode === "mobile" ? (
                <MobileStage3D
                  deviceType={
                    activeMobileProject.category === "android" ? "phone" : "monitor"
                  }
                  title={activeMobileProject.title}
                  posterSrc={
                    activeMobileProject.image?.src ??
                    activeMobileProject.demoPoster
                  }
                />
              ) : null}
            </div>

            {/* Bottom Sticky Chapter Progress Bar */}
            <div className="mx-auto flex w-full max-w-[330px] items-center justify-between gap-3 pt-1">
              <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#4E586B] uppercase">
                {mobileReelIndex === mobileReelProjects.length - 1
                  ? en
                    ? "TAP ALL PROJECTS"
                    : "KETUK LIHAT SEMUA"
                  : en
                    ? "SCROLL TO EXPLORE"
                    : "GESER KE BAWAH"}
              </span>

              <div
                role="tablist"
                aria-label={en ? "Mobile project showcase" : "Tampilan proyek 3D"}
                className="flex items-center gap-1.5"
              >
                <span className="font-mono text-[11px] font-bold text-[#333333]">
                  0{mobileReelIndex + 1}
                </span>
                {mobileReelProjects.map((p, idx) => {
                  const active = idx === mobileReelIndex;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`0${idx + 1} ${p.title}`}
                      onClick={() => jumpToMobileReel(idx)}
                      className="inline-flex h-[32px] items-center px-0.5"
                    >
                      <span
                        className={`block h-[3px] rounded-full transition-all ${
                          active ? "w-6 bg-[#364C84]" : "w-3 bg-black/20"
                        }`}
                      />
                    </button>
                  );
                })}
                <span className="font-mono text-[11px] font-semibold text-[#4B5565]">
                  0{mobileReelProjects.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Featured Top 3 Production Highlights for fast HRD / Technical Recruiter screening */}
      {!mobileCatalogOnly ? (
        <div className="mt-8 hidden md:block">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-xs font-bold tracking-[0.12em] text-[#364C84] uppercase">
              {en ? "Top 3 Featured Live Projects" : "3 Proyek Unggulan (Live Demo)"}
            </p>
            <span className="text-xs font-medium text-[#4E586B]">
              {en
                ? "Click a card to preview its 3D demo below"
                : "Klik kartu untuk memutar demo 3D di bawah"}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3.5">
            {projects.slice(0, 3).map((item) => {
              const isSelected = item.id === selectedProject.id;
              const live = item.liveUrl ? safeExternalUrl(item.liveUrl) : null;
              return (
                <div
                  key={item.id}
                  className={`glass-card flex flex-col justify-between rounded-2xl p-4 transition-all ${
                    isSelected
                      ? "ring-2 ring-[#364C84]"
                      : "hover:border-[#364C84]/50"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#D0D9F5]/85 px-2.5 py-0.5 text-[10.5px] font-bold text-[#364C84]">
                        {item.featuredBadge?.[lang] ?? item.projectType[lang]}
                      </span>
                      {live ? (
                        <span className="rounded-full bg-[#E7F1AB]/95 px-2 py-0.5 text-[10px] font-bold text-[#333333]">
                          Live
                        </span>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className="mt-2 block text-left text-base font-extrabold tracking-tight text-[#333333] hover:text-[#364C84]"
                    >
                      {item.title}
                    </button>
                    <p className="mt-1 text-xs font-medium text-[#4E586B]">
                      {item.featuredMetric?.[lang] ?? item.demoTagline[lang]}
                    </p>
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                    {live ? (
                      <a
                        href={live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[34px] items-center rounded-full bg-[#364C84] px-3 text-[11px] font-bold text-[#FFFDF5] transition-colors hover:bg-[#283A68]"
                      >
                        {en ? "Live Demo" : "Buka Live"}
                      </a>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => setCaseStudyProject(item)}
                      className="glass-logo-tile inline-flex min-h-[34px] items-center rounded-full px-3 text-[11px] font-bold text-[#333333] transition-colors hover:border-[#364C84] hover:text-[#364C84]"
                    >
                      {en ? "Case Study" : "Studi Kasus"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Desktop & Tablet Interactive Numbered Tab Showcase + Dark Charcoal Preview Stage */}
      {!mobileCatalogOnly ? (
      <div className="mt-6 hidden grid-cols-1 gap-5 md:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:items-stretch">
        <div
          role="tablist"
          aria-label={
            en ? "Select featured project" : "Pilih proyek unggulan"
          }
          className="glass-card flex flex-col divide-y divide-black/10 rounded-2xl p-2"
        >
          {projects.map((project, index) => {
            const active = project.id === selectedProject.id;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(project.id)}
                className={`flex min-h-[50px] w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#364C84] text-white"
                    : "text-[#333333] hover:bg-white/70 hover:text-[#364C84]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`font-mono text-xs ${
                      active ? "text-white/85" : "text-[#4E586B]"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{project.title}</span>
                </span>
                <span
                  className={`text-[11px] font-medium ${
                    active ? "text-white/85" : "text-[#4E586B]"
                  }`}
                >
                  {project.group === "data-analysis"
                    ? "Data"
                    : project.category === "web"
                      ? "Web"
                      : "Android"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dark Charcoal Showcase Stage with Dual-Device Auto-Scrolling Demo (mounted ONLY on desktop!) */}
        <article className="flex flex-col justify-between overflow-hidden rounded-2xl bg-[#333333] p-4 text-white shadow-[0_22px_48px_-26px_rgba(24,27,32,0.55)] sm:p-5">
          {viewportMode === "desktop" ? (
            <ProjectDemoStage
              key={selectedProject.id}
              project={selectedProject}
              lang={lang}
              onExpand={() => setLightboxProject(selectedProject)}
            />
          ) : null}

          <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold text-[#95B1EE]">
                {selectedProject.projectType[lang]}
              </p>
              <h3 className="mt-1 text-xl font-bold text-white">
                {selectedProject.title}
              </h3>
              <p className="mt-1.5 max-w-[460px] text-sm leading-relaxed text-white/80">
                {selectedProject.description[lang]}
              </p>
              <p className="mt-2.5 text-xs font-medium text-[#95B1EE]">
                {selectedProject.technologies.join(" · ")}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setCaseStudyProject(selectedProject)}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-white px-4 text-sm font-semibold text-[#333333] transition-colors hover:bg-[#D0D9F5] hover:text-[#364C84]"
              >
                {en ? "Case study" : "Studi kasus"}
              </button>
              {selectedLive ? (
                <a
                  href={selectedLive}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  {en ? "Live site" : "Buka web"}
                </a>
              ) : null}
              {selectedGithub ? (
                <a
                  href={selectedGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-[#364C84] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#4A65A8]"
                >
                  {en ? "Open GitHub" : "Buka GitHub"}
                </a>
              ) : null}
            </div>
          </div>
        </article>
      </div>
      ) : null}

      {/* Searchable Archive Header grouped by Web Type (always shown on md+, or directly in mobileCatalogOnly / mobileArchiveOpen) */}
      <div
        data-mobile-project-catalog={mobileCatalogOnly ? "true" : undefined}
        className={
          mobileCatalogOnly || mobileArchiveOpen ? "block" : "hidden md:block"
        }
      >
      <div className={`${mobileCatalogOnly ? "mt-5" : "mt-14"} border-b border-black/12 pb-4`}>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex items-baseline gap-2">
            <h3 className="text-xl font-bold tracking-[-0.02em] text-[#333333]">
              Web &amp; Android
            </h3>
            <span className="text-xs font-bold text-[#364C84]">
              {filteredProjects.length}
            </span>
          </div>

          <div className="relative flex w-full items-center border-b border-black/25 pb-1.5 focus-within:border-[#364C84] sm:w-[320px]">
            <label htmlFor="project-search" className="sr-only">
              {en
                ? "Search by web type such as Brand Profile, POS, Office, or SaaS"
                : "Cari tipe web seperti Brand Profile, POS, Office, atau SaaS"}
            </label>
            <svg
              width="15"
              height="15"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="mr-2 shrink-0 text-[#4E586B]"
            >
              <circle
                cx="7"
                cy="7"
                r="5"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <line
                x1="10.8"
                y1="10.8"
                x2="14.2"
                y2="14.2"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                if (activeGroup !== "all") setActiveGroup("all");
              }}
              placeholder={
                en
                  ? "Search web type (Brand Profile, POS, Office...)"
                  : "Cari tipe web (Brand Profile, POS, Office...)"
              }
              className="w-full bg-transparent text-sm text-[#333333] placeholder:text-[#4B5565] focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={en ? "Clear search" : "Hapus pencarian"}
                className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold text-[#4E586B] hover:bg-black/5 hover:text-[#333333]"
              >
                ×
              </button>
            ) : null}
          </div>
        </div>

        {/* Quick Web-Type Filter Pills */}
        <div
          role="group"
          aria-label={en ? "Filter by web type" : "Filter berdasarkan tipe web"}
          className="mt-4 flex flex-wrap items-center gap-2"
        >
          {[
            { id: "all" as const, label: en ? "All" : "Semua" },
            ...WEB_GROUPS.map((g) => ({ id: g.id, label: g.chip[lang] })),
            { id: "android-app" as const, label: "Android" },
          ].map((chip) => {
            const isSelected = activeGroup === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setActiveGroup(chip.id);
                  setQuery("");
                }}
                className={`inline-flex min-h-[38px] items-center rounded-full px-3.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? "bg-[#333333] text-white"
                    : "glass-logo-tile text-[#333333] hover:border-[#364C84] hover:text-[#364C84]"
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="glass-card mt-6 rounded-2xl p-6 text-center">
          <p className="text-sm text-[#4E586B]">
            {en
              ? `No projects match "${query}".`
              : `Tidak ada proyek dengan tipe "${query}".`}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveGroup("all");
            }}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-[10px] bg-[#364C84] px-4 text-sm font-semibold text-white hover:bg-[#283A68]"
          >
            {en ? "Reset filter" : "Reset pencarian"}
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-10">
          {/* Web Projects grouped cleanly by Web Type */}
          {groupedWebProjects.map((group) => (
            <div key={group.id}>
              <div className="mb-4 flex items-baseline gap-2">
                <h4 className="text-sm font-bold tracking-tight text-[#333333]">
                  {group.label[lang]}
                </h4>
                <span className="font-mono text-xs font-bold text-[#364C84]">
                  {group.items.length}
                </span>
              </div>

              <div
                className={
                  mobileCatalogOnly
                    ? "grid grid-cols-2 gap-3"
                    : "grid grid-cols-1 gap-5 md:grid-cols-2"
                }
              >
                {group.items.map((project) => {
                  const githubHref = safeExternalUrl(project.url);
                  const liveHref = project.liveUrl
                    ? safeExternalUrl(project.liveUrl)
                    : null;
                  return (
                    <article
                      key={project.id}
                      className={`glass-card flex flex-col justify-between overflow-hidden rounded-2xl ${
                        mobileCatalogOnly ? "p-2.5" : "p-4"
                      }`}
                    >
                      <div>
                        {project.image ? (
                          <div className="relative overflow-hidden rounded-xl border border-black/8 bg-[#D0D9F5]">
                            <img
                              src={project.image.src}
                              width={project.image.width}
                              height={project.image.height}
                              loading="lazy"
                              alt={project.image.alt[lang]}
                              className={
                                mobileCatalogOnly
                                  ? "h-[96px] w-full object-cover object-top"
                                  : "h-[190px] w-full object-cover object-top"
                              }
                            />
                          </div>
                        ) : null}

                        <div className={mobileCatalogOnly ? "mt-2.5 px-0.5" : "mt-4 px-1"}>
                          <p
                            className={`font-bold tracking-wider text-[#364C84] uppercase ${
                              mobileCatalogOnly ? "text-[9.5px]" : "text-[11px]"
                            }`}
                          >
                            {project.projectType[lang]}
                          </p>
                          <h5
                            className={`mt-1 font-bold text-[#333333] ${
                              mobileCatalogOnly ? "text-[13px] leading-snug" : "text-lg"
                            }`}
                          >
                            {project.title}
                          </h5>
                          <p
                            className={`mt-0.5 font-semibold text-[#364C84] ${
                              mobileCatalogOnly ? "text-[10px] leading-tight" : "mt-1 text-xs"
                            }`}
                          >
                            {project.technologies.slice(0, mobileCatalogOnly ? 3 : 5).join(" · ")}
                          </p>
                          {!mobileCatalogOnly ? (
                            <p className="mt-2.5 text-sm leading-relaxed text-[#4E586B]">
                              {project.description[lang]}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      <div
                        className={
                          mobileCatalogOnly
                            ? "mt-2.5 flex flex-wrap items-center gap-1.5"
                            : "mt-5 flex flex-wrap items-center gap-2 px-1"
                        }
                      >
                        <button
                          type="button"
                          onClick={() => setCaseStudyProject(project)}
                          className={
                            mobileCatalogOnly
                              ? "inline-flex min-h-[34px] items-center rounded-full bg-[#364C84] px-2.5 text-[10.5px] font-semibold text-white"
                              : "inline-flex min-h-[44px] items-center rounded-full bg-[#364C84] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#283A68]"
                          }
                        >
                          {en ? "Case study" : "Studi kasus"}
                        </button>
                        {liveHref ? (
                          <a
                            href={liveHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={
                              mobileCatalogOnly
                                ? "glass-logo-tile inline-flex min-h-[34px] items-center rounded-full px-2.5 text-[10.5px] font-semibold text-[#333333]"
                                : "glass-logo-tile inline-flex min-h-[44px] items-center rounded-full px-4 text-xs font-semibold text-[#333333] transition-colors hover:border-[#364C84] hover:text-[#364C84]"
                            }
                          >
                            {en ? "Live" : "Web"}
                          </a>
                        ) : null}
                        {githubHref ? (
                          <a
                            href={githubHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={
                              mobileCatalogOnly
                                ? "inline-flex min-h-[34px] items-center rounded-full bg-[#333333] px-2.5 text-[10.5px] font-semibold text-white"
                                : "inline-flex min-h-[44px] items-center rounded-full bg-[#333333] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#364C84]"
                            }
                          >
                            {mobileCatalogOnly ? "GitHub" : en ? "Source code" : "Kode sumber"}
                          </a>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => setLightboxProject(project)}
                          className={
                            mobileCatalogOnly
                              ? "glass-logo-tile inline-flex min-h-[34px] items-center rounded-full px-2.5 text-[10.5px] font-semibold text-[#333333]"
                              : "glass-logo-tile inline-flex min-h-[44px] items-center rounded-full px-4 text-xs font-semibold text-[#333333] transition-colors hover:border-[#364C84] hover:text-[#364C84]"
                          }
                        >
                          {mobileCatalogOnly ? "Demo" : en ? "Watch demo" : "Lihat demo"}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Android Projects: 2-column image card in mobileCatalogOnly, clean divider rows on desktop */}
          {androidProjects.length > 0 ? (
            <div>
              <div className="flex items-baseline gap-2">
                <h4 className="text-sm font-bold tracking-tight text-[#333333]">
                  {en ? "Android Apps" : "Aplikasi Android"}
                </h4>
                <span className="font-mono text-xs font-bold text-[#364C84]">
                  {androidProjects.length}
                </span>
              </div>
              {mobileCatalogOnly ? (
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {androidProjects.map((project) => {
                    const githubHref = safeExternalUrl(project.url);
                    return (
                      <article
                        key={project.id}
                        className="glass-card flex flex-col justify-between overflow-hidden rounded-2xl p-2.5"
                      >
                        <div>
                          {project.demoPoster ? (
                            <div className="relative overflow-hidden rounded-xl border border-black/8 bg-[#D0D9F5]">
                              <img
                                src={project.demoPoster}
                                width={450}
                                height={900}
                                loading="lazy"
                                alt={project.title}
                                className="h-[96px] w-full object-cover object-top"
                              />
                            </div>
                          ) : null}
                          <div className="mt-2.5 px-0.5">
                            <p className="text-[9.5px] font-bold tracking-wider text-[#364C84] uppercase">
                              {project.projectType[lang]}
                            </p>
                            <h5 className="mt-1 text-[13px] font-bold leading-snug text-[#333333]">
                              {project.title}
                            </h5>
                            <p className="mt-0.5 text-[10px] font-semibold leading-tight text-[#364C84]">
                              {project.technologies.slice(0, 3).join(" · ")}
                            </p>
                          </div>
                        </div>
                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setCaseStudyProject(project)}
                            className="inline-flex min-h-[34px] items-center rounded-full bg-[#364C84] px-2.5 text-[10.5px] font-semibold text-white"
                          >
                            {en ? "Case study" : "Studi kasus"}
                          </button>
                          {githubHref ? (
                            <a
                              href={githubHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[34px] items-center rounded-full bg-[#333333] px-2.5 text-[10.5px] font-semibold text-white"
                            >
                              GitHub
                            </a>
                          ) : null}
                          <button
                            type="button"
                            onClick={() => setLightboxProject(project)}
                            className="glass-logo-tile inline-flex min-h-[34px] items-center rounded-full px-2.5 text-[10.5px] font-semibold text-[#333333]"
                          >
                            Demo
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
              <ul className="mt-3 divide-y divide-black/12 border-t border-b border-black/12">
                {androidProjects.map((project) => {
                  const githubHref = safeExternalUrl(project.url);
                  return (
                    <li
                      key={project.id}
                      className="grid grid-cols-1 gap-3 py-5 md:grid-cols-[210px_minmax(0,1fr)_auto] md:items-center md:gap-6"
                    >
                      <div>
                        <p className="text-[11px] font-bold tracking-wider text-[#364C84] uppercase">
                          Android App
                        </p>
                        <h5 className="mt-0.5 text-base font-bold text-[#333333]">
                          {project.title}
                        </h5>
                        <p className="mt-0.5 text-xs font-medium text-[#364C84]">
                          {project.technologies.join(" · ")}
                        </p>
                      </div>

                      <p className="text-sm leading-relaxed text-[#4E586B]">
                        {project.description[lang]} {project.details[lang]}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setCaseStudyProject(project)}
                          className="inline-flex min-h-[44px] w-fit items-center rounded-[10px] bg-[#364C84] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#283A68]"
                        >
                          {en ? "Case study" : "Studi kasus"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setLightboxProject(project)}
                          className="glass-logo-tile inline-flex min-h-[44px] w-fit items-center rounded-[10px] px-3 text-xs font-semibold text-[#333333] transition-colors hover:border-[#364C84] hover:text-[#364C84]"
                        >
                          {en ? "Watch demo" : "Lihat demo"}
                        </button>
                        {githubHref ? (
                          <a
                            href={githubHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] w-fit items-center rounded-[10px] px-3 text-sm font-semibold text-[#364C84] transition-colors hover:bg-[#D0D9F5]"
                          >
                            {en ? "Source" : "GitHub"}
                          </a>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
              )}
            </div>
          ) : null}
        </div>
      )}
      </div>

      {/* Fullscreen Demo Theater Modal */}
      {lightboxProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-lightbox-title"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/65 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setLightboxProject(null);
            }
          }}
        >
          <div className="max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-[22px] bg-white p-5 shadow-xl sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#364C84]">
                  {lightboxProject.technologies.join(" · ")}
                </p>
                <h3
                  id="project-lightbox-title"
                  className="mt-0.5 text-lg font-bold text-[#333333]"
                >
                  {lightboxProject.title}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setLightboxProject(null)}
                aria-label={
                  en ? "Close project demo" : "Tutup demo proyek"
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
            <div className="mt-4">
              <ProjectDemoStage
                key={`modal-${lightboxProject.id}`}
                project={lightboxProject}
                lang={lang}
                expanded
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#4E586B]">
              {lightboxProject.details[lang]}
            </p>
          </div>
        </div>
      ) : null}
      {/* Structured Case Study Modal for all projects */}
      <CaseStudyModal
        project={caseStudyProject}
        caseStudies={caseStudies}
        lang={lang}
        onClose={() => setCaseStudyProject(null)}
        onOpenDemo={(project) => setLightboxProject(project)}
      />
    </section>
  );
}
