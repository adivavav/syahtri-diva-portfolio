"use client";

import { useEffect, useState } from "react";
import type { ContactChannel, Lang, ProjectItem } from "@/data/portfolio";
import { safeContactUrl } from "@/lib/security";
import SelectionHeading from "./SelectionHeading";

interface ContactFooterProps {
  name: string;
  role: string;
  contacts: ContactChannel[];
  projects: ProjectItem[];
  lang: Lang;
  onBackToTop?: () => void;
}

function MailIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="2.5"
        y="4.5"
        width="19"
        height="15"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M3.5 6.5L12 12.8L20.5 6.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LinkedInIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17.34V10.17H5.96V17.34H8.34M7.15 9.19C7.92 9.19 8.54 8.56 8.54 7.8C8.54 7.03 7.92 6.41 7.15 6.41C6.39 6.41 5.76 7.03 5.76 7.8C5.76 8.56 6.39 9.19 7.15 9.19M18.34 17.34V13.4C18.34 11.29 17.21 10.02 15.46 10.02C14.13 10.02 13.44 10.75 13.1 11.27V10.17H10.73C10.76 10.89 10.73 17.34 10.73 17.34H13.1V13.34C13.1 13.12 13.12 12.91 13.18 12.76C13.36 12.33 13.76 11.88 14.43 11.88C15.3 11.88 15.96 12.54 15.96 13.52V17.34H18.34Z" />
    </svg>
  );
}

function GitHubIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}

export default function ContactFooter({
  name,
  role,
  contacts,
  projects,
  lang,
  onBackToTop,
}: ContactFooterProps) {
  const en = lang === "en";
  const [copied, setCopied] = useState(false);

  const emailChannel = contacts.find((c) => c.id === "email");
  const linkedinChannel = contacts.find((c) => c.id === "linkedin");
  const githubChannel = contacts.find((c) => c.id === "github");

  // Open Gmail web compose reliably across desktop & mobile browsers even without a local mail client
  const gmailComposeHref = emailChannel
    ? safeContactUrl(
        `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
          emailChannel.handle
        )}`
      )
    : null;
  const emailHref =
    gmailComposeHref ?? (emailChannel ? safeContactUrl(emailChannel.url) : null);
  const linkedinHref = linkedinChannel ? safeContactUrl(linkedinChannel.url) : null;
  const githubHref = githubChannel ? safeContactUrl(githubChannel.url) : null;

  const previewProjects = projects
    .filter((p) => Boolean(p.image))
    .slice(0, 4);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopyEmail() {
    if (!emailChannel?.handle) return;
    try {
      await navigator.clipboard.writeText(emailChannel.handle);
      setCopied(true);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = emailChannel.handle;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }
  }

  function handleScrollTop() {
    if (onBackToTop) {
      onBackToTop();
      return;
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  return (
    <footer
      id="kontak"
      aria-labelledby="contact-heading"
      className="relative z-10 mt-2 scroll-mt-20 border-t border-white/75 bg-white/35 backdrop-blur-md sm:mt-4 md:scroll-mt-24"
    >
      <div className="mx-auto max-w-[940px] px-4 pt-7 pb-7 sm:px-6 sm:pt-9 sm:pb-8 lg:px-8">
        {/* Bento Grid: compact 2-col on mobile (<640px), intermediate 12-col on tablet, full asymmetric editorial bento on desktop */}
        <div
          data-contact-bento="true"
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-12 sm:gap-3.5 md:gap-4"
        >
          {/* Left Column (Desktop): Heading + Tall Terracotta GitHub Card */}
          <div className="col-span-2 flex flex-col gap-2.5 sm:col-span-12 md:col-span-4 md:gap-4">
            <div className="flex items-center justify-between md:block">
              <SelectionHeading
                id="contact-heading"
                align="left"
                cursorCorner="bottom-left"
              >
                {en ? "Contact" : "Kontak"}
              </SelectionHeading>
              <span className="text-[11px] font-semibold text-[#4E586B] md:hidden">
                {en ? "Direct channels" : "Kanal langsung"}
              </span>
            </div>

            {/* Tall Terracotta Accent Card (Desktop & Tablet full banner; compact on mobile inside row 2 below) */}
            {githubHref && githubChannel ? (
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-tile glass-tile-terracotta group hidden flex-1 flex-col justify-between rounded-[22px] p-4 transition-transform duration-200 hover:-translate-y-0.5 sm:flex sm:flex-row sm:items-center sm:gap-4 sm:p-5 md:flex-col md:items-start md:justify-between md:rounded-[26px] md:p-6"
              >
                <div className="flex items-start gap-3.5 md:flex-col md:gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/18 text-white">
                    <GitHubIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-heading text-base font-extrabold leading-snug tracking-tight text-white md:text-xl">
                      {en
                        ? "Check My Other Projects on GitHub"
                        : "Lihat Proyek Lainnya di GitHub"}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/90 md:text-[13px]">
                      {en
                        ? `${projects.length} public web & Android repos ready to explore.`
                        : `${projects.length} repositori web & Android siap dijelajahi.`}
                    </p>
                  </div>
                </div>

                <span className="mt-3 inline-flex min-h-[44px] w-fit shrink-0 items-center justify-center rounded-xl bg-[#E7F1AB] px-3.5 py-2 text-xs font-extrabold text-[#333333] shadow-xs transition-colors group-hover:bg-[#FFFDF5] sm:mt-0 md:mt-5 md:w-full">
                  <span className="truncate">{githubChannel.displayUrl}</span>
                </span>
              </a>
            ) : null}
          </div>

          {/* Right 8 Columns on Desktop / Compact Bento Tiles on Mobile */}
          <div className="col-span-2 grid grid-cols-2 gap-2.5 sm:col-span-12 sm:grid-cols-12 sm:gap-3.5 md:col-span-8 md:gap-4">
            {/* 1. Email Horizontal Pill Card (Full width on mobile, 7 cols on sm+) */}
            {emailHref && emailChannel ? (
              <div className="glass-card col-span-2 flex items-center justify-between gap-2 rounded-[18px] px-3.5 py-2.5 sm:col-span-7 sm:rounded-[20px] sm:px-4 sm:py-3">
                <a
                  href={emailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={
                    en
                      ? `Send email to ${emailChannel.handle}`
                      : `Kirim email ke ${emailChannel.handle}`
                  }
                  className="group flex min-h-[44px] min-w-0 flex-1 items-center gap-2.5 text-[#333333]"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D0D9F5] text-[#364C84] transition-colors group-hover:bg-[#364C84] group-hover:text-white sm:h-10 sm:w-10">
                    <MailIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#4E586B] sm:text-[11px]">
                      Email
                    </span>
                    <span className="block truncate text-xs font-extrabold tracking-tight text-[#333333] underline decoration-black/20 underline-offset-2 group-hover:text-[#364C84] group-hover:decoration-[#364C84] sm:text-sm">
                      {emailChannel.handle}
                    </span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={
                    en
                      ? `Copy email address ${emailChannel.handle}`
                      : `Salin alamat email ${emailChannel.handle}`
                  }
                  className={`inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl px-3 text-[11px] font-bold transition-colors sm:px-3.5 sm:text-xs ${
                    copied
                      ? "bg-[#364C84] text-white"
                      : "bg-[#333333]/8 text-[#333333] hover:bg-[#333333] hover:text-white"
                  }`}
                >
                  {copied
                    ? en
                      ? "Copied"
                      : "Tersalin"
                    : en
                      ? "Copy"
                      : "Salin"}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied
                    ? en
                      ? "Email address copied to clipboard"
                      : "Alamat email berhasil disalin"
                    : ""}
                </span>
              </div>
            ) : null}

            {/* Mobile-Only Compact Terracotta GitHub Tile (sits beside LinkedIn on <640px) */}
            {githubHref && githubChannel ? (
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-tile glass-tile-terracotta col-span-1 flex min-h-[124px] flex-col justify-between rounded-[18px] p-3.5 transition-transform duration-200 active:scale-[0.98] sm:hidden"
              >
                <div className="flex items-center">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/18 text-white">
                    <GitHubIcon className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-2">
                  <p className="font-heading text-sm font-extrabold leading-tight text-white">
                    GitHub
                  </p>
                  <p className="mt-0.5 truncate text-[11px] font-medium text-white/90">
                    {githubChannel.handle} · {projects.length}{" "}
                    {en ? "repos" : "proyek"}
                  </p>
                </div>
              </a>
            ) : null}

            {/* 2. LinkedIn Card (1 col beside GitHub on mobile; 5 cols x 2 rows on sm+) */}
            {linkedinHref && linkedinChannel ? (
              <a
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card group col-span-1 flex min-h-[124px] flex-col justify-between rounded-[18px] p-3.5 transition-transform duration-200 hover:-translate-y-0.5 sm:col-span-5 sm:row-span-2 sm:min-h-[196px] sm:rounded-[22px] sm:p-5"
              >
                <div className="flex items-center">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A66C2]/12 text-[#0A66C2] sm:h-10 sm:w-10 sm:rounded-xl">
                    <LinkedInIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                </div>

                <div className="mt-2 sm:mt-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#4E586B] sm:text-[11px]">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 font-heading text-sm font-extrabold leading-tight text-[#333333] group-hover:text-[#364C84] sm:text-base">
                    {linkedinChannel.handle}
                  </p>
                  <p className="mt-1 hidden truncate text-[11px] font-medium text-[#4E586B] sm:block">
                    {linkedinChannel.displayUrl}
                  </p>
                </div>
              </a>
            ) : null}

            {/* 3. GitHub Profile & 2x2 Real Project Preview Collage Card */}
            {githubHref && githubChannel ? (
              <div className="glass-card col-span-2 flex items-center justify-between gap-3 rounded-[18px] p-3.5 sm:col-span-7 sm:rounded-[22px] sm:p-4">
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#333333] text-white sm:h-8 sm:w-8">
                      <GitHubIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-extrabold text-[#333333] sm:text-sm">
                        {githubChannel.handle}
                      </p>
                      <p className="truncate text-[10.5px] font-medium text-[#4E586B] sm:text-[11px]">
                        {en ? "Open-source portfolio" : "Portofolio open-source"}
                      </p>
                    </div>
                  </div>

                  <a
                    href={githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-fit items-center rounded-xl bg-[#364C84] px-3.5 text-[11px] font-bold text-white transition-colors hover:bg-[#283A68] sm:px-4 sm:text-xs"
                  >
                    <span>{en ? "Explore GitHub" : "Buka GitHub"}</span>
                  </a>
                </div>

                {/* Crisp 2x2 real project cover collage */}
                <div
                  aria-hidden="true"
                  className="grid shrink-0 grid-cols-2 gap-1.5 rounded-xl bg-white/60 p-1.5 shadow-inner"
                >
                  {previewProjects.map((proj) =>
                    proj.image ? (
                      <img
                        key={proj.id}
                        src={proj.image.src}
                        alt=""
                        width={proj.image.width}
                        height={proj.image.height}
                        loading="lazy"
                        decoding="async"
                        className="h-9 w-12 rounded-md object-cover object-top sm:h-11 sm:w-16"
                      />
                    ) : null
                  )}
                </div>
              </div>
            ) : null}

            {/* 4. Bottom-Left Charcoal Direct Collaboration Tile */}
            {emailHref ? (
              <a
                href={emailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-tile glass-tile-charcoal group col-span-1 flex min-h-[96px] flex-col justify-between rounded-[18px] p-3.5 transition-transform duration-200 hover:-translate-y-0.5 sm:col-span-5 sm:min-h-[104px] sm:rounded-[20px] sm:p-4"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/75 sm:text-[11px]">
                  {en ? "Collaboration" : "Kolaborasi"}
                </span>
                <div className="mt-1.5">
                  <p className="font-heading text-xs font-extrabold leading-snug text-white sm:text-sm">
                    {en ? "Start a conversation" : "Diskusi proyek"}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#E7F1AB] group-hover:text-[#FFFDF5]">
                    {en ? "Send email" : "Kirim email"}
                  </p>
                </div>
              </a>
            ) : null}

            {/* 5. Bottom-Right Wide Frosted Brand + Back-to-Top Card */}
            <div className="glass-card col-span-1 flex min-h-[96px] flex-col justify-between rounded-[18px] bg-gradient-to-br from-[#FFFDF5]/90 via-[#D0D9F5]/65 to-[#95B1EE]/40 p-3.5 sm:col-span-7 sm:min-h-[104px] sm:flex-row sm:items-center sm:justify-between sm:rounded-[20px] sm:p-5">
              <div className="min-w-0">
                <p className="font-mono text-sm font-extrabold tracking-tight text-[#333333] sm:text-base">
                  <span className="text-[#364C84]">&lt;</span>
                  SD
                  <span className="text-[#364C84]">&gt;_</span>
                </p>
                <p className="mt-0.5 truncate text-xs font-bold text-[#333333] sm:text-sm">
                  {name}
                </p>
                <p className="hidden text-[11px] font-medium text-[#4E586B] sm:block">
                  {role}
                </p>
              </div>

              <button
                type="button"
                onClick={handleScrollTop}
                className="mt-2 inline-flex min-h-[44px] w-fit shrink-0 items-center rounded-xl bg-white/85 px-3 text-[11px] font-bold text-[#333333] shadow-xs transition-colors hover:bg-[#364C84] hover:text-white sm:mt-0 sm:px-3.5 sm:text-xs"
              >
                <span>{en ? "Back to top" : "Ke atas"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Complete editorial footer bar with copyright, role, and quick navigation */}
        <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-black/10 pt-5 text-xs text-[#4E586B] sm:mt-9 sm:flex-row sm:gap-4">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center sm:justify-start sm:text-left">
            <span className="font-semibold text-[#333333]">
              &copy; {new Date().getFullYear()} {name}
            </span>
            <span aria-hidden="true" className="text-[#4E586B]/60">
              ·
            </span>
            <span>{role}</span>
          </div>

          <nav
            aria-label={en ? "Footer navigation" : "Navigasi footer"}
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-medium"
          >
            <a
              href="#tentang"
              className="inline-flex min-h-[44px] items-center text-[#4E586B] transition-colors hover:text-[#364C84]"
            >
              {en ? "About" : "Tentang"}
            </a>
            <a
              href="#pendidikan"
              className="inline-flex min-h-[44px] items-center text-[#4E586B] transition-colors hover:text-[#364C84]"
            >
              {en ? "Education" : "Pendidikan"}
            </a>
            <a
              href="#sertifikat"
              className="inline-flex min-h-[44px] items-center text-[#4E586B] transition-colors hover:text-[#364C84]"
            >
              {en ? "Certificates" : "Sertifikat"}
            </a>
            <a
              href="#proyek"
              className="inline-flex min-h-[44px] items-center text-[#4E586B] transition-colors hover:text-[#364C84]"
            >
              {en ? "Projects" : "Proyek"}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
