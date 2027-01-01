"use client";

import { useEffect, useRef } from "react";
import type { Lang, ProjectItem } from "@/data/portfolio";
import { projectCaseStudies, type ProjectCaseStudy } from "@/data/caseStudies";
import { safeExternalUrl } from "@/lib/security";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  caseStudies?: Record<string, ProjectCaseStudy>;
  lang: Lang;
  onClose: () => void;
  onOpenDemo?: (project: ProjectItem) => void;
}

export default function CaseStudyModal({
  project,
  caseStudies,
  lang,
  onClose,
  onOpenDemo,
}: CaseStudyModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const en = lang === "en";

  useEffect(() => {
    if (!project) return;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const study = (caseStudies ?? projectCaseStudies)[project.id];
  if (!study) return null;

  const githubHref = safeExternalUrl(project.url);
  const liveHref = project.liveUrl ? safeExternalUrl(project.liveUrl) : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      data-case-study-modal="true"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#333333]/70 p-3 backdrop-blur-xs sm:p-5"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-[22px] border border-[#FFFDF5]/90 bg-[#FFFDF5] shadow-[0_28px_64px_-24px_rgba(51,51,51,0.52)]">
        {/* Sticky Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-black/10 bg-white/90 px-4 py-3.5 backdrop-blur-md sm:px-6 sm:py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-[#D0D9F5] px-2.5 py-0.5 text-[10.5px] font-bold tracking-wide text-[#364C84] uppercase sm:text-[11px]">
                {en ? "Case Study" : "Studi Kasus"}
              </span>
              <span className="text-[11px] font-semibold text-[#4E586B] sm:text-xs">
                {project.projectType[lang]}
              </span>
            </div>
            <h3
              id="case-study-title"
              className="mt-1 text-lg font-extrabold tracking-[-0.02em] text-[#333333] sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={en ? "Close case study" : "Tutup studi kasus"}
            className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-xl border border-black/12 bg-white text-[#333333] transition-colors hover:bg-[#F3F5FA]"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Scrollable Case Study Content */}
        <div className="overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          {/* Metadata Summary Strip */}
          <dl className="grid grid-cols-1 gap-2.5 rounded-2xl border border-black/8 bg-white p-3.5 sm:grid-cols-3 sm:gap-4 sm:p-4">
            <div>
              <dt className="text-[10px] font-bold tracking-wider text-[#4E586B] uppercase">
                {en ? "Role" : "Peran"}
              </dt>
              <dd className="mt-0.5 text-xs font-bold text-[#333333] sm:text-[13px]">
                {study.role[lang]}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-bold tracking-wider text-[#4E586B] uppercase">
                Platform
              </dt>
              <dd className="mt-0.5 text-xs font-bold text-[#333333] sm:text-[13px]">
                {study.platform[lang]}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-bold tracking-wider text-[#4E586B] uppercase">
                {en ? "Scope" : "Cakupan"}
              </dt>
              <dd className="mt-0.5 text-xs font-bold text-[#333333] sm:text-[13px]">
                {study.scope[lang]}
              </dd>
            </div>
          </dl>

          {/* Tech Stack */}
          <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-black/10 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#333333]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* 01 Problem & 02 Solution */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <section className="rounded-2xl border border-[#364C84]/12 bg-[#E7F1AB]/40 p-4">
              <p className="font-mono text-[11px] font-bold text-[#333333]">
                01 · {en ? "CHALLENGE" : "TANTANGAN"}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#333333] sm:text-sm">
                {study.problem[lang]}
              </p>
            </section>

            <section className="rounded-2xl border border-[#364C84]/18 bg-[#D0D9F5]/55 p-4">
              <p className="font-mono text-[11px] font-bold text-[#364C84]">
                02 · {en ? "SOLUTION" : "SOLUSI"}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#333333] sm:text-sm">
                {study.solution[lang]}
              </p>
            </section>
          </div>

          {/* 03 Key User & Admin Flows */}
          <section className="mt-5">
            <p className="font-mono text-[11px] font-bold text-[#364C84]">
              03 · {en ? "KEY USER & ADMIN FLOWS" : "ALUR UTAMA & FITUR MVP"}
            </p>
            <ol className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {study.keyFlows.map((flow, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 rounded-xl border border-black/8 bg-white p-3"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#364C84] font-mono text-[10px] font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="text-xs leading-relaxed text-[#333333] sm:text-[13px]">
                    {flow[lang]}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {/* 04 Architecture & Highlights */}
          <section className="mt-5 rounded-2xl border border-black/8 bg-white p-4">
            <p className="font-mono text-[11px] font-bold text-[#364C84]">
              04 · {en ? "ARCHITECTURE & ENGINEERING NOTES" : "ARSITEKTUR & CATATAN TEKNIS"}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#4E586B] sm:text-sm">
              {study.architecture[lang]}
            </p>

            <ul className="mt-3 space-y-1.5 border-t border-black/8 pt-3">
              {study.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs font-medium text-[#333333] sm:text-[13px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#364C84]"
                  />
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sticky Modal Action Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/10 bg-white/95 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            {onOpenDemo ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenDemo(project);
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#364C84] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#283A68] sm:text-sm"
              >
                <span>{en ? "Watch video demo" : "Lihat demo video"}</span>
              </button>
            ) : null}

            {liveHref ? (
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-full border border-black/15 bg-white px-4 text-xs font-semibold text-[#333333] transition-colors hover:border-[#364C84] hover:text-[#364C84] sm:text-sm"
              >
                <span>{en ? "Live site" : "Buka web"}</span>
              </a>
            ) : null}

            {githubHref ? (
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#333333] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#364C84] sm:text-sm"
              >
                <span>GitHub</span>
              </a>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="hidden min-h-[44px] items-center rounded-full px-3 text-xs font-semibold text-[#4E586B] hover:text-[#333333] sm:inline-flex"
          >
            {en ? "Close" : "Tutup"}
          </button>
        </div>
      </div>
    </div>
  );
}
