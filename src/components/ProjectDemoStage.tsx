"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import type { Lang, ProjectItem } from "@/data/portfolio";

const DeviceDemo3D = dynamic(() => import("./DeviceDemo3D"), { ssr: false });

interface ProjectDemoStageProps {
  project: ProjectItem;
  lang: Lang;
  expanded?: boolean;
  onExpand?: () => void;
}

export default function ProjectDemoStage({
  project,
  lang,
  expanded = false,
  onExpand,
}: ProjectDemoStageProps) {
  const [playing, setPlaying] = useState(true);
  const [restartNonce, setRestartNonce] = useState(0);
  const en = lang === "en";

  return (
    <div
      data-demo-stage={project.category}
      data-demo-playing={playing ? "true" : "false"}
      className="relative overflow-hidden rounded-xl border border-white/15 bg-gradient-to-b from-[#EEF2F8] via-[#E4EBF6] to-[#D5DFEE] p-4 text-[#333333] sm:p-5"
    >
      {/* Top tech-stack pill row */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {project.technologies.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-black/15 bg-white/80 px-2.5 py-0.5 text-[10px] font-semibold text-[#333333]"
          >
            {tech}
          </span>
        ))}
        <span className="rounded-full bg-[#333333] px-2.5 py-0.5 text-[10px] font-bold text-white">
          {project.title}
        </span>
      </div>

      {/* Centered headline pill */}
      <div className="mt-2.5 flex justify-center">
        <p className="inline-flex items-center gap-1.5 rounded-full border border-[#364C84]/30 bg-[#D0D9F5] px-3.5 py-1 text-center text-[11px] font-bold text-[#1D2D82] sm:text-xs">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#364C84]" />
          <span>{project.demoTagline[lang]}</span>
        </p>
      </div>

      {/* Real Three.js 3D Studio Monitor & 3D Smartphone Stage matched to project platform */}
      {project.demoDevices !== "phone" ? (
        <div className="mt-2">
          <DeviceDemo3D
            key={`${project.id}-${expanded ? "lg" : "sm"}`}
            project={project}
            lang={lang}
            playing={playing}
            expanded={expanded}
            restartNonce={restartNonce}
          />
        </div>
      ) : (
        <div
          className={`mx-auto mt-2 grid grid-cols-1 items-center gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(210px,260px)_minmax(0,1fr)] ${
            expanded ? "max-w-[660px]" : "max-w-[560px]"
          }`}
        >
          <div className="hidden rounded-xl border border-black/10 bg-white/75 p-3 text-left sm:block">
            <span className="inline-block h-1 w-7 rounded-full bg-[#364C84]" aria-hidden="true" />
            <p className="mt-1.5 text-[11px] font-semibold leading-snug text-[#333333]">
              {project.demoCallouts[0][lang]}
            </p>
          </div>

          <DeviceDemo3D
            key={`${project.id}-${expanded ? "lg" : "sm"}`}
            project={project}
            lang={lang}
            playing={playing}
            expanded={expanded}
            restartNonce={restartNonce}
          />

          <div className="hidden rounded-xl border border-black/10 bg-white/75 p-3 text-left sm:block">
            <span className="inline-block h-1 w-7 rounded-full bg-[#A9351E]" aria-hidden="true" />
            <p className="mt-1.5 text-[11px] font-semibold leading-snug text-[#333333]">
              {project.demoCallouts[1][lang]}
            </p>
          </div>
        </div>
      )}

      {/* Playback & Theater controls */}
      <div className="mt-2 flex flex-wrap items-center justify-end gap-2 border-t border-black/10 pt-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setPlaying(true);
              setRestartNonce((n) => n + 1);
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border border-black/15 bg-white px-3.5 text-xs font-semibold text-[#333333] transition-colors hover:border-[#364C84] hover:text-[#364C84]"
          >
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2.5 8a5.5 5.5 0 1 0 1.4-3.65M2.5 2.5v3h3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{en ? "Restart" : "Ulangi"}</span>
          </button>

          <button
            type="button"
            aria-pressed={!playing}
            onClick={() => setPlaying((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border border-black/15 bg-white px-3.5 text-xs font-semibold text-[#333333] transition-colors hover:border-[#364C84] hover:text-[#364C84]"
          >
            {playing ? (
              <>
                <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                  <rect x="2" y="1.5" width="2.8" height="9" rx="0.6" />
                  <rect x="7.2" y="1.5" width="2.8" height="9" rx="0.6" />
                </svg>
                <span>{en ? "Pause demo" : "Jeda demo"}</span>
              </>
            ) : (
              <>
                <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                  <polygon points="2,1.5 10.5,6 2,10.5" />
                </svg>
                <span>{en ? "Play demo" : "Putar demo"}</span>
              </>
            )}
          </button>

          {onExpand ? (
            <button
              type="button"
              onClick={onExpand}
              className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#333333] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#364C84]"
            >
              {en ? "Fullscreen demo" : "Layar penuh"}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
