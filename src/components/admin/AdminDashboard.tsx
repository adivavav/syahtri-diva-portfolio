"use client";

import { useState } from "react";
import type { ProjectCaseStudy } from "@/data/caseStudies";
import type {
  CertificateItem,
  EducationItem,
  ExperienceItem,
  ProjectGroupId,
  ProjectItem,
  SoftwareLogoId,
} from "@/data/portfolio";
import type {
  CaseStudiesMap,
  PortfolioStateData,
  StoredPortfolioBundle,
} from "@/lib/content-store";
import BrandMark from "@/components/BrandMark";
import ImageUploadField from "./ImageUploadField";

type AdminSection =
  | "ringkasan"
  | "profil"
  | "pendidikan"
  | "pengalaman"
  | "software"
  | "sertifikat"
  | "proyek"
  | "kontak";

interface AdminDashboardProps {
  initialConfigured: boolean;
  initialUsername: string | null;
  initialBundle: StoredPortfolioBundle | null;
}

const NAV_ITEMS: { id: AdminSection; label: string }[] = [
  { id: "ringkasan", label: "Ringkasan" },
  { id: "profil", label: "Profil & IPK" },
  { id: "pendidikan", label: "Pendidikan" },
  { id: "pengalaman", label: "Pengalaman" },
  { id: "software", label: "Software Skills" },
  { id: "sertifikat", label: "Sertifikat" },
  { id: "proyek", label: "Proyek & Studi Kasus" },
  { id: "kontak", label: "Kontak" },
];

const SOFTWARE_ID_OPTIONS: SoftwareLogoId[] = [
  "nextjs",
  "react",
  "typescript",
  "laravel",
  "php",
  "mysql",
  "postgresql",
  "python",
  "threejs",
  "nodejs",
  "figma",
  "vscode",
  "androidstudio",
  "kotlin",
];

const PROJECT_GROUP_OPTIONS: { id: ProjectGroupId; label: string }[] = [
  { id: "brand-profile", label: "Brand Profile & 3D Showcase" },
  { id: "office-saas", label: "Web App Kantor & SaaS" },
  { id: "pos-business", label: "POS & Sistem Bisnis" },
  { id: "service-platform", label: "Portal Layanan & Transaksi" },
  { id: "data-analysis", label: "Analisis Data & Dashboard" },
  { id: "android-app", label: "Aplikasi Android" },
];

function slugifyId(input: string, fallbackPrefix: string): string {
  const clean = input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return clean || `${fallbackPrefix}-${Date.now()}`;
}

function createEmptyCaseStudy(): ProjectCaseStudy {
  return {
    role: { id: "Full-Stack Developer", en: "Full-Stack Developer" },
    platform: { id: "Web Responsif", en: "Responsive Web" },
    scope: { id: "Fitur Utama & Admin", en: "Core Features & Admin" },
    problem: { id: "", en: "" },
    solution: { id: "", en: "" },
    keyFlows: [
      { id: "", en: "" },
      { id: "", en: "" },
    ],
    architecture: { id: "", en: "" },
    highlights: [{ id: "", en: "" }],
  };
}

export default function AdminDashboard({
  initialConfigured,
  initialUsername,
  initialBundle,
}: AdminDashboardProps) {
  const [configured] = useState(initialConfigured);
  const [username, setUsername] = useState<string | null>(initialUsername);
  const [portfolio, setPortfolio] = useState<PortfolioStateData | null>(
    initialBundle?.portfolio ?? null
  );
  const [caseStudies, setCaseStudies] = useState<CaseStudiesMap>(
    initialBundle?.caseStudies ?? {}
  );
  const [storageMode, setStorageMode] = useState<string>(
    initialBundle?.storageMode ?? "sqlite"
  );
  const [updatedAt, setUpdatedAt] = useState<string | null>(
    initialBundle?.updatedAt ?? null
  );

  // Login form state
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard UI state
  const [activeTab, setActiveTab] = useState<AdminSection>("ringkasan");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Expanded editors
  const [editingCertIndex, setEditingCertIndex] = useState<number | null>(null);
  const [editingProjectIndex, setEditingProjectIndex] = useState<number | null>(null);
  const [projectSubTab, setProjectSubTab] = useState<"info" | "casestudy">("info");

  function updatePortfolio(updater: (prev: PortfolioStateData) => PortfolioStateData) {
    setPortfolio((prev) => (prev ? updater(prev) : prev));
    setDirty(true);
    setStatusMessage(null);
  }

  function updateCaseStudy(
    projectId: string,
    updater: (prev: ProjectCaseStudy) => ProjectCaseStudy
  ) {
    setCaseStudies((prev) => ({
      ...prev,
      [projectId]: updater(prev[projectId] ?? createEmptyCaseStudy()),
    }));
    setDirty(true);
    setStatusMessage(null);
  }

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault();
    setLoginError(null);
    setLoggingIn(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: loginUser, password: loginPass }),
      });
      const json = (await res.json()) as {
        authenticated?: boolean;
        username?: string;
        error?: string;
      };
      if (!res.ok || !json.authenticated) {
        setLoginError(json.error || "Login gagal.");
        return;
      }

      const contentRes = await fetch("/api/admin/content", { cache: "no-store" });
      if (!contentRes.ok) {
        setLoginError("Gagal memuat data portofolio setelah login.");
        return;
      }
      const bundle = (await contentRes.json()) as StoredPortfolioBundle;
      setUsername(json.username ?? loginUser);
      setPortfolio(bundle.portfolio);
      setCaseStudies(bundle.caseStudies);
      setStorageMode(bundle.storageMode);
      setUpdatedAt(bundle.updatedAt);
      setLoginPass("");
    } catch {
      setLoginError("Koneksi terputus saat login.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setUsername(null);
    setPortfolio(null);
    setDirty(false);
    setMobileMenuOpen(false);
  }

  async function handleSaveAll() {
    if (!portfolio) return;
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ portfolio, caseStudies }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        updatedAt?: string;
        storageMode?: string;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        setStatusMessage({
          type: "error",
          text: json.error || "Gagal menyimpan perubahan.",
        });
        return;
      }
      setDirty(false);
      setUpdatedAt(json.updatedAt ?? new Date().toISOString());
      if (json.storageMode) setStorageMode(json.storageMode);
      setStatusMessage({
        type: "success",
        text: "Perubahan berhasil disimpan dan langsung aktif di portofolio.",
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: "Koneksi terputus saat menyimpan perubahan.",
      });
    } finally {
      setSaving(false);
    }
  }

  // Unauthenticated Login Gate
  if (!username || !portfolio) {
    return (
      <div className="flex min-h-dvh items-center justify-center px-4 py-10">
        <div className="glass-card w-full max-w-[420px] rounded-[24px] p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <div>
              <BrandMark size="sm" showName={false} />
              <h1 className="mt-2.5 text-xl font-extrabold tracking-tight text-[#333333]">
                Admin Dashboard
              </h1>
              <p className="mt-1 text-xs text-[#4E586B]">
                Masuk untuk mengelola proyek, sertifikat, dan konten portofolio.
              </p>
            </div>
            <a
              href="/"
              className="inline-flex min-h-[40px] items-center rounded-xl border border-black/12 bg-white/85 px-3 text-xs font-semibold text-[#333333] hover:text-[#364C84]"
            >
              Portofolio
            </a>
          </div>

          {!configured ? (
            <div className="mt-5 rounded-xl border border-[#364C84]/25 bg-[#D0D9F5]/45 p-4 text-xs leading-relaxed text-[#333333]">
              <p className="font-bold text-[#364C84]">
                Akun admin belum dikonfigurasi
              </p>
              <p className="mt-1.5">
                Jalankan perintah <code className="rounded bg-white px-1.5 py-0.5 font-mono">npm run admin:setup</code> di terminal lokal untuk membuat username dan password terenkripsi di <code className="rounded bg-white px-1.5 py-0.5 font-mono">.env.local</code>, lalu salin ke Environment Variables Vercel.
              </p>
            </div>
          ) : null}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-semibold text-[#333333]"
              >
                Username
              </label>
              <input
                id="admin-username"
                name="username"
                type="text"
                autoComplete="username"
                required
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#333333] focus:border-[#364C84] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-[#333333]"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-password"
                  name="password"
                  type={showPass ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 pr-20 text-sm text-[#333333] focus:border-[#364C84] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((prev) => !prev)}
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#4E586B] hover:text-[#333333]"
                >
                  {showPass ? "Sembunyi" : "Lihat"}
                </button>
              </div>
            </div>

            {loginError ? (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
              >
                {loginError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={loggingIn || !configured}
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#364C84] px-4 text-sm font-bold text-[#FFFDF5] transition-colors hover:bg-[#283A68] disabled:opacity-50"
            >
              {loggingIn ? "Memeriksa..." : "Masuk ke Dashboard"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh pb-24 md:pb-12">
      {/* Mobile Top Navbar: compact floating bar with Menu toggle ONLY */}
      <header className="sticky top-0 z-40 px-3 pt-2.5 md:hidden">
        <div className="flex h-[56px] items-center justify-between rounded-2xl border border-white/90 bg-white/92 px-3.5 shadow-[0_8px_24px_-14px_rgba(24,27,32,0.24)] backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <BrandMark size="sm" showName={false} />
            <span className="rounded-full bg-[#D0D9F5] px-2 py-0.5 text-[10px] font-bold text-[#364C84]">
              Admin
            </span>
          </div>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="admin-mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="glass-logo-tile inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 text-xs font-bold text-[#333333]"
          >
            <span>{mobileMenuOpen ? "Tutup" : "Menu"}</span>
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {mobileMenuOpen ? (
                <path
                  d="M4.5 4.5L15.5 15.5M15.5 4.5L4.5 15.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 5.5H17M3 10H17M3 14.5H17"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen ? (
          <nav
            id="admin-mobile-menu"
            aria-label="Menu admin seluler"
            className="mt-2 rounded-2xl border border-white/90 bg-white/95 p-3 shadow-[0_18px_40px_-16px_rgba(24,27,32,0.28)] backdrop-blur-xl"
          >
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = activeTab === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex min-h-[44px] w-full items-center rounded-xl px-3.5 text-left text-sm font-semibold ${
                        active
                          ? "bg-[#364C84] text-[#FFFDF5]"
                          : "text-[#333333] hover:bg-[#D0D9F5]/45"
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 flex items-center justify-between gap-2 border-t border-black/10 pt-3">
              <a
                href="/"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-black/12 bg-white text-xs font-bold text-[#333333]"
              >
                Lihat Portofolio
              </a>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[#333333] text-xs font-bold text-white"
              >
                Keluar
              </button>
            </div>
          </nav>
        ) : null}
      </header>

      <div className="mx-auto flex max-w-[1160px] gap-6 px-3 pt-4 sm:px-6 md:pt-8">
        {/* Desktop Modern Sidebar */}
        <aside className="hidden w-[240px] shrink-0 md:block">
          <div className="glass-card sticky top-8 rounded-[22px] p-4">
            <div className="border-b border-black/10 pb-4">
              <div className="flex items-center justify-between">
                <BrandMark size="sm" showName={false} />
                <span className="rounded-full bg-[#E7F1AB] px-2.5 py-0.5 text-[10px] font-bold text-[#333333]">
                  {storageMode === "turso" ? "Turso Cloud" : "SQLite Lokal"}
                </span>
              </div>
              <p className="mt-1.5 text-xs font-semibold text-[#333333]">
                Halo, {username}
              </p>
              <p className="text-[11px] text-[#4E586B]">Panel Kelola Portofolio</p>
            </div>

            <nav aria-label="Navigasi admin" className="mt-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex min-h-[42px] w-full items-center rounded-xl px-3.5 text-left text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#364C84] text-[#FFFDF5]"
                        : "text-[#333333] hover:bg-white/75 hover:text-[#364C84]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="mt-5 space-y-2 border-t border-black/10 pt-4">
              <a
                href="/"
                className="inline-flex min-h-[40px] w-full items-center justify-center rounded-xl border border-black/12 bg-white/85 text-xs font-bold text-[#333333] hover:border-[#364C84] hover:text-[#364C84]"
              >
                Lihat Portofolio
              </a>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex min-h-[40px] w-full items-center justify-center rounded-xl bg-[#333333] text-xs font-bold text-white hover:bg-[#364C84]"
              >
                Keluar
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="min-w-0 flex-1 space-y-5">
          {/* Top Save Action Bar */}
          <div className="glass-card flex flex-col justify-between gap-3 rounded-[20px] p-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-[#333333] sm:text-xl">
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
              </h1>
              <p className="text-xs text-[#4E586B]">
                {dirty
                  ? "Ada perubahan yang belum disimpan."
                  : updatedAt
                    ? `Terakhir disimpan: ${new Date(updatedAt).toLocaleString("id-ID")}`
                    : "Menggunakan data awal portofolio."}
              </p>
            </div>

            <button
              type="button"
              disabled={saving || !dirty}
              onClick={handleSaveAll}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl bg-[#364C84] px-5 text-xs font-bold text-[#FFFDF5] transition-colors hover:bg-[#283A68] disabled:opacity-45"
            >
              {saving ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>

          {statusMessage ? (
            <div
              role="status"
              className={`rounded-2xl border px-4 py-3 text-xs font-semibold ${
                statusMessage.type === "success"
                  ? "border-[#364C84]/25 bg-[#E7F1AB]/70 text-[#333333]"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {statusMessage.text}
            </div>
          ) : null}

          {/* 1. OVERVIEW */}
          {activeTab === "ringkasan" ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  { label: "Total Proyek", value: portfolio.projects.length, tab: "proyek" as const },
                  { label: "Total Sertifikat", value: portfolio.certificates.length, tab: "sertifikat" as const },
                  { label: "Software Skills", value: portfolio.software.length, tab: "software" as const },
                  { label: "Riwayat Pendidikan", value: portfolio.education.length, tab: "pendidikan" as const },
                ].map((stat) => (
                  <button
                    key={stat.label}
                    type="button"
                    onClick={() => setActiveTab(stat.tab)}
                    className="glass-card rounded-2xl p-4 text-left transition-transform hover:-translate-y-0.5"
                  >
                    <p className="text-[11px] font-semibold text-[#4E586B]">
                      {stat.label}
                    </p>
                    <p className="mt-1.5 text-2xl font-extrabold text-[#364C84]">
                      {stat.value}
                    </p>
                  </button>
                ))}
              </div>

              <div className="glass-card rounded-2xl p-5">
                <h2 className="text-sm font-bold text-[#333333]">
                  Panduan Cepat Kelola Konten
                </h2>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#4E586B]">
                  <li>1. Pilih bagian yang ingin diubah dari menu (Profil, Pendidikan, Software Skills, Sertifikat, Proyek &amp; Studi Kasus, atau Kontak).</li>
                  <li>2. Untuk menambahkan gambar proyek atau sertifikat, cukup klik tombol <strong>Unggah Gambar (PNG/JPG/WebP)</strong> dan pratinjau langsung muncul.</li>
                  <li>3. Klik <strong>Simpan Perubahan</strong> di pojok kanan atas agar halaman utama portofolio langsung diperbarui tanpa mengubah desain frontend.</li>
                </ul>
              </div>
            </div>
          ) : null}

          {/* 2. PROFIL & IPK */}
          {activeTab === "profil" ? (
            <div className="glass-card space-y-4 rounded-2xl p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#333333]">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={portfolio.profile.name}
                    onChange={(e) =>
                      updatePortfolio((p) => ({
                        ...p,
                        profile: { ...p.profile, name: e.target.value },
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#333333]">
                    IPK (Contoh: 3.91)
                  </label>
                  <input
                    type="text"
                    value={portfolio.profile.gpa.value}
                    onChange={(e) => {
                      const val = e.target.value;
                      const num = Number.parseFloat(val.replace(",", "."));
                      const maxNum = Number.parseFloat(portfolio.profile.gpa.max) || 4;
                      const pct = Number.isFinite(num)
                        ? Math.min(100, Math.max(0, (num / maxNum) * 100))
                        : portfolio.profile.gpa.percent;
                      updatePortfolio((p) => ({
                        ...p,
                        profile: {
                          ...p.profile,
                          gpa: { ...p.profile.gpa, value: val, percent: pct },
                        },
                      }));
                    }}
                    className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#333333]">
                    Jurusan (ID)
                  </label>
                  <input
                    type="text"
                    value={portfolio.profile.major.id}
                    onChange={(e) =>
                      updatePortfolio((p) => ({
                        ...p,
                        profile: {
                          ...p.profile,
                          major: { ...p.profile.major, id: e.target.value },
                        },
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#333333]">
                    Major (EN)
                  </label>
                  <input
                    type="text"
                    value={portfolio.profile.major.en}
                    onChange={(e) =>
                      updatePortfolio((p) => ({
                        ...p,
                        profile: {
                          ...p.profile,
                          major: { ...p.profile.major, en: e.target.value },
                        },
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#333333]">
                  Tentang Diva (Bahasa Indonesia)
                </label>
                <textarea
                  rows={3}
                  value={portfolio.profile.bio.id}
                  onChange={(e) =>
                    updatePortfolio((p) => ({
                      ...p,
                      profile: {
                        ...p.profile,
                        bio: { ...p.profile.bio, id: e.target.value },
                      },
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#333333]">
                  About Diva (English)
                </label>
                <textarea
                  rows={3}
                  value={portfolio.profile.bio.en}
                  onChange={(e) =>
                    updatePortfolio((p) => ({
                      ...p,
                      profile: {
                        ...p.profile,
                        bio: { ...p.profile.bio, en: e.target.value },
                      },
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                />
              </div>

              <ImageUploadField
                label="Foto Profil (Potret)"
                value={portfolio.profile.portrait.src}
                onChange={(src) =>
                  updatePortfolio((p) => ({
                    ...p,
                    profile: {
                      ...p.profile,
                      portrait: { ...p.profile.portrait, src },
                    },
                  }))
                }
              />
            </div>
          ) : null}

          {/* 3. PENDIDIKAN */}
          {activeTab === "pendidikan" ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  const newItem: EducationItem = {
                    id: `edu-${Date.now()}`,
                    period: { id: "2024 - Sekarang", en: "2024 - Present" },
                    institution: "Institusi Baru",
                    program: { id: "Program Studi", en: "Study Program" },
                    location: "Yogyakarta",
                  };
                  updatePortfolio((p) => ({
                    ...p,
                    education: [newItem, ...p.education],
                  }));
                }}
                className="inline-flex min-h-[44px] items-center rounded-xl bg-[#364C84] px-4 text-xs font-bold text-[#FFFDF5] hover:bg-[#283A68]"
              >
                + Tambah Pendidikan
              </button>

              {portfolio.education.map((edu, idx) => (
                <div key={edu.id} className="glass-card space-y-3 rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#364C84]">
                      Pendidikan #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updatePortfolio((p) => ({
                          ...p,
                          education: p.education.filter((_, i) => i !== idx),
                        }))
                      }
                      className="rounded-lg px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      Hapus
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) =>
                        updatePortfolio((p) => ({
                          ...p,
                          education: p.education.map((item, i) =>
                            i === idx ? { ...item, institution: e.target.value } : item
                          ),
                        }))
                      }
                      placeholder="Nama Institusi"
                      className="rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                    />
                    <input
                      type="text"
                      value={edu.location}
                      onChange={(e) =>
                        updatePortfolio((p) => ({
                          ...p,
                          education: p.education.map((item, i) =>
                            i === idx ? { ...item, location: e.target.value } : item
                          ),
                        }))
                      }
                      placeholder="Lokasi"
                      className="rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                    />
                    <input
                      type="text"
                      value={edu.period.id}
                      onChange={(e) =>
                        updatePortfolio((p) => ({
                          ...p,
                          education: p.education.map((item, i) =>
                            i === idx
                              ? { ...item, period: { ...item.period, id: e.target.value } }
                              : item
                          ),
                        }))
                      }
                      placeholder="Periode (ID)"
                      className="rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                    />
                    <input
                      type="text"
                      value={edu.period.en}
                      onChange={(e) =>
                        updatePortfolio((p) => ({
                          ...p,
                          education: p.education.map((item, i) =>
                            i === idx
                              ? { ...item, period: { ...item.period, en: e.target.value } }
                              : item
                          ),
                        }))
                      }
                      placeholder="Period (EN)"
                      className="rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                    />
                    <input
                      type="text"
                      value={edu.program.id}
                      onChange={(e) =>
                        updatePortfolio((p) => ({
                          ...p,
                          education: p.education.map((item, i) =>
                            i === idx
                              ? { ...item, program: { ...item.program, id: e.target.value } }
                              : item
                          ),
                        }))
                      }
                      placeholder="Program / IPK (ID)"
                      className="rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                    />
                    <input
                      type="text"
                      value={edu.program.en}
                      onChange={(e) =>
                        updatePortfolio((p) => ({
                          ...p,
                          education: p.education.map((item, i) =>
                            i === idx
                              ? { ...item, program: { ...item.program, en: e.target.value } }
                              : item
                          ),
                        }))
                      }
                      placeholder="Program / GPA (EN)"
                      className="rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {/* 3B. PENGALAMAN */}
          {activeTab === "pengalaman" ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  const newItem: ExperienceItem = {
                    id: `exp-${Date.now()}`,
                    period: { id: "Sep 2026 - Sekarang", en: "Sep 2026 - Present" },
                    role: { id: "Peran Baru", en: "New Role" },
                    organization: "Instansi / Universitas",
                    summary: { id: "", en: "" },
                  };
                  updatePortfolio((p) => ({
                    ...p,
                    experiences: [newItem, ...(p.experiences ?? [])],
                  }));
                }}
                className="inline-flex min-h-[44px] items-center rounded-xl bg-[#364C84] px-4 text-xs font-bold text-[#FFFDF5] hover:bg-[#283A68]"
              >
                + Tambah Pengalaman
              </button>

              {(portfolio.experiences ?? []).map((exp, idx) => (
                <div key={exp.id} className="glass-card space-y-3 rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#364C84]">
                      Pengalaman #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updatePortfolio((p) => ({
                          ...p,
                          experiences: (p.experiences ?? []).filter((_, i) => i !== idx),
                        }))
                      }
                      className="rounded-lg px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      Hapus
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={exp.organization}
                      onChange={(e) =>
                        updatePortfolio((p) => ({
                          ...p,
                          experiences: (p.experiences ?? []).map((item, i) =>
                            i === idx
                              ? { ...item, organization: e.target.value }
                              : item
                          ),
                        }))
                      }
                      placeholder="Instansi / Organisasi"
                      className="rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333] sm:col-span-2"
                    />
                    <input
                      type="text"
                      value={exp.role.id}
                      onChange={(e) =>
                        updatePortfolio((p) => ({
                          ...p,
                          experiences: (p.experiences ?? []).map((item, i) =>
                            i === idx
                              ? { ...item, role: { ...item.role, id: e.target.value } }
                              : item
                          ),
                        }))
                      }
                      placeholder="Peran / Jabatan (ID)"
                      className="rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                    />
                    <input
                      type="text"
                      value={exp.role.en}
                      onChange={(e) =>
                        updatePortfolio((p) => ({
                          ...p,
                          experiences: (p.experiences ?? []).map((item, i) =>
                            i === idx
                              ? { ...item, role: { ...item.role, en: e.target.value } }
                              : item
                          ),
                        }))
                      }
                      placeholder="Role / Title (EN)"
                      className="rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                    />
                    <input
                      type="text"
                      value={exp.period.id}
                      onChange={(e) =>
                        updatePortfolio((p) => ({
                          ...p,
                          experiences: (p.experiences ?? []).map((item, i) =>
                            i === idx
                              ? {
                                  ...item,
                                  period: { ...item.period, id: e.target.value },
                                }
                              : item
                          ),
                        }))
                      }
                      placeholder="Periode (ID)"
                      className="rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                    />
                    <input
                      type="text"
                      value={exp.period.en}
                      onChange={(e) =>
                        updatePortfolio((p) => ({
                          ...p,
                          experiences: (p.experiences ?? []).map((item, i) =>
                            i === idx
                              ? {
                                  ...item,
                                  period: { ...item.period, en: e.target.value },
                                }
                              : item
                          ),
                        }))
                      }
                      placeholder="Period (EN)"
                      className="rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                    />
                    <textarea
                      rows={3}
                      value={exp.summary.id}
                      onChange={(e) =>
                        updatePortfolio((p) => ({
                          ...p,
                          experiences: (p.experiences ?? []).map((item, i) =>
                            i === idx
                              ? {
                                  ...item,
                                  summary: { ...item.summary, id: e.target.value },
                                }
                              : item
                          ),
                        }))
                      }
                      placeholder="Ringkasan tugas (ID)"
                      className="rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                    />
                    <textarea
                      rows={3}
                      value={exp.summary.en}
                      onChange={(e) =>
                        updatePortfolio((p) => ({
                          ...p,
                          experiences: (p.experiences ?? []).map((item, i) =>
                            i === idx
                              ? {
                                  ...item,
                                  summary: { ...item.summary, en: e.target.value },
                                }
                              : item
                          ),
                        }))
                      }
                      placeholder="Role summary (EN)"
                      className="rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {/* 4. SOFTWARE SKILLS */}
          {activeTab === "software" ? (
            <div className="glass-card space-y-4 rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-[#4E586B]">
                  Kelola daftar logo software yang tampil di carousel portofolio.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    updatePortfolio((p) => ({
                      ...p,
                      software: [
                        ...p.software,
                        {
                          id: "nextjs",
                          name: "Tool Baru",
                          category: { id: "Frontend", en: "Frontend" },
                        },
                      ],
                    }))
                  }
                  className="inline-flex min-h-[40px] items-center rounded-xl bg-[#364C84] px-3.5 text-xs font-bold text-[#FFFDF5]"
                >
                  + Tambah Software
                </button>
              </div>

              <div className="space-y-2.5">
                {portfolio.software.map((sw, idx) => (
                  <div
                    key={`${sw.id}-${idx}`}
                    className="grid grid-cols-1 items-center gap-2 rounded-xl border border-black/10 bg-white/80 p-3 sm:grid-cols-[140px_1fr_1fr_auto]"
                  >
                    <select
                      value={sw.id}
                      onChange={(e) =>
                        updatePortfolio((p) => ({
                          ...p,
                          software: p.software.map((item, i) =>
                            i === idx
                              ? { ...item, id: e.target.value as SoftwareLogoId }
                              : item
                          ),
                        }))
                      }
                      className="rounded-lg border border-black/12 bg-white px-2.5 py-2 text-xs font-semibold text-[#333333]"
                    >
                      {SOFTWARE_ID_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          Logo: {opt}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={sw.name}
                      onChange={(e) =>
                        updatePortfolio((p) => ({
                          ...p,
                          software: p.software.map((item, i) =>
                            i === idx ? { ...item, name: e.target.value } : item
                          ),
                        }))
                      }
                      placeholder="Nama Software"
                      className="rounded-lg border border-black/12 bg-white px-3 py-2 text-xs text-[#333333]"
                    />
                    <input
                      type="text"
                      value={sw.category.id}
                      onChange={(e) =>
                        updatePortfolio((p) => ({
                          ...p,
                          software: p.software.map((item, i) =>
                            i === idx
                              ? {
                                  ...item,
                                  category: { id: e.target.value, en: e.target.value },
                                }
                              : item
                          ),
                        }))
                      }
                      placeholder="Kategori"
                      className="rounded-lg border border-black/12 bg-white px-3 py-2 text-xs text-[#333333]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updatePortfolio((p) => ({
                          ...p,
                          software: p.software.filter((_, i) => i !== idx),
                        }))
                      }
                      className="min-h-[36px] rounded-lg px-2.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      Hapus
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* 5. SERTIFIKAT */}
          {activeTab === "sertifikat" ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  const newCert: CertificateItem = {
                    id: `cert-${Date.now()}`,
                    title: { id: "Sertifikat Baru", en: "New Certificate" },
                    issuer: "Nama Penerbit",
                    year: String(new Date().getFullYear()),
                    image: {
                      src: "",
                      width: 1200,
                      height: 850,
                      alt: { id: "Sertifikat Baru", en: "New Certificate" },
                    },
                  };
                  updatePortfolio((p) => ({
                    ...p,
                    certificates: [newCert, ...p.certificates],
                  }));
                  setEditingCertIndex(0);
                }}
                className="inline-flex min-h-[44px] items-center rounded-xl bg-[#364C84] px-4 text-xs font-bold text-[#FFFDF5] hover:bg-[#283A68]"
              >
                + Tambah Sertifikat
              </button>

              <div className="space-y-3">
                {portfolio.certificates.map((cert, idx) => {
                  const expanded = editingCertIndex === idx;
                  return (
                    <div key={cert.id} className="glass-card rounded-2xl p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-black/10 bg-[#D0D9F5]/40">
                            {cert.image?.src ? (
                              <img
                                src={cert.image.src}
                                alt={cert.title.id}
                                className="h-full w-full object-cover"
                              />
                            ) : null}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[#333333]">
                              {cert.title.id}
                            </p>
                            <p className="text-xs text-[#4E586B]">
                              {cert.issuer} · {cert.year}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setEditingCertIndex(expanded ? null : idx)
                            }
                            className="min-h-[40px] rounded-xl border border-black/12 bg-white px-3 text-xs font-semibold text-[#333333] hover:border-[#364C84] hover:text-[#364C84]"
                          >
                            {expanded ? "Tutup" : "Edit"}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              updatePortfolio((p) => ({
                                ...p,
                                certificates: p.certificates.filter((_, i) => i !== idx),
                              }));
                              setEditingCertIndex(null);
                            }}
                            className="min-h-[40px] rounded-xl px-3 text-xs font-semibold text-red-700 hover:bg-red-50"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>

                      {expanded ? (
                        <div className="mt-4 space-y-3 border-t border-black/10 pt-4">
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div>
                              <label className="block text-xs font-semibold text-[#333333]">
                                Judul Sertifikat (ID)
                              </label>
                              <input
                                type="text"
                                value={cert.title.id}
                                onChange={(e) =>
                                  updatePortfolio((p) => ({
                                    ...p,
                                    certificates: p.certificates.map((c, i) =>
                                      i === idx
                                        ? {
                                            ...c,
                                            title: { ...c.title, id: e.target.value },
                                            image: {
                                              ...c.image,
                                              alt: { ...c.image.alt, id: e.target.value },
                                            },
                                          }
                                        : c
                                    ),
                                  }))
                                }
                                className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-[#333333]">
                                Certificate Title (EN)
                              </label>
                              <input
                                type="text"
                                value={cert.title.en}
                                onChange={(e) =>
                                  updatePortfolio((p) => ({
                                    ...p,
                                    certificates: p.certificates.map((c, i) =>
                                      i === idx
                                        ? {
                                            ...c,
                                            title: { ...c.title, en: e.target.value },
                                            image: {
                                              ...c.image,
                                              alt: { ...c.image.alt, en: e.target.value },
                                            },
                                          }
                                        : c
                                    ),
                                  }))
                                }
                                className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-[#333333]">
                                Penerbit
                              </label>
                              <input
                                type="text"
                                value={cert.issuer}
                                onChange={(e) =>
                                  updatePortfolio((p) => ({
                                    ...p,
                                    certificates: p.certificates.map((c, i) =>
                                      i === idx ? { ...c, issuer: e.target.value } : c
                                    ),
                                  }))
                                }
                                className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-[#333333]">
                                Tahun
                              </label>
                              <input
                                type="text"
                                value={cert.year}
                                onChange={(e) =>
                                  updatePortfolio((p) => ({
                                    ...p,
                                    certificates: p.certificates.map((c, i) =>
                                      i === idx ? { ...c, year: e.target.value } : c
                                    ),
                                  }))
                                }
                                className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                              />
                            </div>
                          </div>

                          <ImageUploadField
                            label="Gambar Sertifikat (PNG/JPG/WebP)"
                            value={cert.image.src}
                            onChange={(src) =>
                              updatePortfolio((p) => ({
                                ...p,
                                certificates: p.certificates.map((c, i) =>
                                  i === idx ? { ...c, image: { ...c.image, src } } : c
                                ),
                              }))
                            }
                            helperText="Maksimal 4 MB. Gambar otomatis tampil di daftar sertifikat & Lightbox."
                          />
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* 6. PROYEK & STUDI KASUS */}
          {activeTab === "proyek" ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  const id = slugifyId(`proyek-${Date.now()}`, "proyek");
                  const newProject: ProjectItem = {
                    id,
                    title: "Proyek Baru",
                    category: "web",
                    group: "brand-profile",
                    projectType: { id: "Aplikasi Web", en: "Web Application" },
                    typeKeywords: ["web"],
                    demoDevices: "monitor",
                    url: "",
                    demoPoster: "",
                    demoTagline: { id: "Ringkasan proyek", en: "Project summary" },
                    demoCallouts: [
                      { id: "Fitur utama 1", en: "Key feature 1" },
                      { id: "Fitur utama 2", en: "Key feature 2" },
                    ],
                    image: {
                      src: "",
                      width: 1440,
                      height: 810,
                      alt: { id: "Sampul proyek baru", en: "New project cover" },
                    },
                    description: { id: "", en: "" },
                    details: { id: "", en: "" },
                    technologies: ["Next.js", "TypeScript"],
                  };
                  updatePortfolio((p) => ({
                    ...p,
                    projects: [newProject, ...p.projects],
                  }));
                  updateCaseStudy(id, () => createEmptyCaseStudy());
                  setEditingProjectIndex(0);
                  setProjectSubTab("info");
                }}
                className="inline-flex min-h-[44px] items-center rounded-xl bg-[#364C84] px-4 text-xs font-bold text-[#FFFDF5] hover:bg-[#283A68]"
              >
                + Tambah Proyek
              </button>

              <div className="space-y-3">
                {portfolio.projects.map((proj, idx) => {
                  const expanded = editingProjectIndex === idx;
                  const study = caseStudies[proj.id] ?? createEmptyCaseStudy();
                  return (
                    <div key={proj.id} className="glass-card rounded-2xl p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-black/10 bg-[#D0D9F5]/40">
                            {proj.image?.src || proj.demoPoster ? (
                              <img
                                src={proj.image?.src || proj.demoPoster}
                                alt={proj.title}
                                className="h-full w-full object-cover object-top"
                              />
                            ) : null}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[#333333]">
                              {proj.title}
                            </p>
                            <p className="text-xs text-[#4E586B]">
                              {proj.projectType.id} · {proj.technologies.slice(0, 3).join(", ")}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingProjectIndex(expanded ? null : idx);
                              setProjectSubTab("info");
                            }}
                            className="min-h-[40px] rounded-xl border border-black/12 bg-white px-3 text-xs font-semibold text-[#333333] hover:border-[#364C84] hover:text-[#364C84]"
                          >
                            {expanded ? "Tutup" : "Edit"}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              updatePortfolio((p) => ({
                                ...p,
                                projects: p.projects.filter((_, i) => i !== idx),
                              }));
                              setEditingProjectIndex(null);
                            }}
                            className="min-h-[40px] rounded-xl px-3 text-xs font-semibold text-red-700 hover:bg-red-50"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>

                      {expanded ? (
                        <div className="mt-4 space-y-4 border-t border-black/10 pt-4">
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => setProjectSubTab("info")}
                              className={`min-h-[38px] rounded-lg px-3.5 text-xs font-bold ${
                                projectSubTab === "info"
                                  ? "bg-[#364C84] text-[#FFFDF5]"
                                  : "bg-white text-[#333333]"
                              }`}
                            >
                              Detail Proyek &amp; Gambar
                            </button>
                            <button
                              type="button"
                              onClick={() => setProjectSubTab("casestudy")}
                              className={`min-h-[38px] rounded-lg px-3.5 text-xs font-bold ${
                                projectSubTab === "casestudy"
                                  ? "bg-[#364C84] text-[#FFFDF5]"
                                  : "bg-white text-[#333333]"
                              }`}
                            >
                              Studi Kasus
                            </button>
                          </div>

                          {projectSubTab === "info" ? (
                            <div className="space-y-3">
                              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <div>
                                  <label className="block text-xs font-semibold text-[#333333]">
                                    Judul Proyek
                                  </label>
                                  <input
                                    type="text"
                                    value={proj.title}
                                    onChange={(e) =>
                                      updatePortfolio((p) => ({
                                        ...p,
                                        projects: p.projects.map((item, i) =>
                                          i === idx ? { ...item, title: e.target.value } : item
                                        ),
                                      }))
                                    }
                                    className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                                  />
                                </div>
                                <div>
                                  <label className="block text-xs font-semibold text-[#333333]">
                                    Kelompok Tipe Web / App
                                  </label>
                                  <select
                                    value={proj.group}
                                    onChange={(e) => {
                                      const group = e.target.value as ProjectGroupId;
                                      updatePortfolio((p) => ({
                                        ...p,
                                        projects: p.projects.map((item, i) =>
                                          i === idx
                                            ? {
                                                ...item,
                                                group,
                                                category:
                                                  group === "android-app" ? "android" : "web",
                                              }
                                            : item
                                        ),
                                      }));
                                    }}
                                    className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                                  >
                                    {PROJECT_GROUP_OPTIONS.map((opt) => (
                                      <option key={opt.id} value={opt.id}>
                                        {opt.label}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div>
                                  <label className="block text-xs font-semibold text-[#333333]">
                                    Tipe Proyek (ID)
                                  </label>
                                  <input
                                    type="text"
                                    value={proj.projectType.id}
                                    onChange={(e) =>
                                      updatePortfolio((p) => ({
                                        ...p,
                                        projects: p.projects.map((item, i) =>
                                          i === idx
                                            ? {
                                                ...item,
                                                projectType: {
                                                  ...item.projectType,
                                                  id: e.target.value,
                                                },
                                              }
                                            : item
                                        ),
                                      }))
                                    }
                                    className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                                  />
                                </div>
                                <div>
                                  <label className="block text-xs font-semibold text-[#333333]">
                                    Teknologi (pisahkan dengan koma)
                                  </label>
                                  <input
                                    type="text"
                                    value={proj.technologies.join(", ")}
                                    onChange={(e) =>
                                      updatePortfolio((p) => ({
                                        ...p,
                                        projects: p.projects.map((item, i) =>
                                          i === idx
                                            ? {
                                                ...item,
                                                technologies: e.target.value
                                                  .split(",")
                                                  .map((s) => s.trim())
                                                  .filter(Boolean),
                                              }
                                            : item
                                        ),
                                      }))
                                    }
                                    className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                                  />
                                </div>
                                <div>
                                  <label className="block text-xs font-semibold text-[#333333]">
                                    URL GitHub (HTTPS, opsional)
                                  </label>
                                  <input
                                    type="url"
                                    value={proj.url}
                                    onChange={(e) =>
                                      updatePortfolio((p) => ({
                                        ...p,
                                        projects: p.projects.map((item, i) =>
                                          i === idx ? { ...item, url: e.target.value } : item
                                        ),
                                      }))
                                    }
                                    placeholder="https://github.com/adivavav/..."
                                    className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                                  />
                                </div>
                                <div>
                                  <label className="block text-xs font-semibold text-[#333333]">
                                    URL Live Deploy (HTTPS, opsional)
                                  </label>
                                  <input
                                    type="url"
                                    value={proj.liveUrl ?? ""}
                                    onChange={(e) =>
                                      updatePortfolio((p) => ({
                                        ...p,
                                        projects: p.projects.map((item, i) =>
                                          i === idx
                                            ? {
                                                ...item,
                                                liveUrl: e.target.value || undefined,
                                              }
                                            : item
                                        ),
                                      }))
                                    }
                                    placeholder="https://..."
                                    className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                                  />
                                </div>
                              </div>

                              <div>
                                <label className="block text-xs font-semibold text-[#333333]">
                                  Deskripsi Singkat (ID)
                                </label>
                                <textarea
                                  rows={2}
                                  value={proj.description.id}
                                  onChange={(e) =>
                                    updatePortfolio((p) => ({
                                      ...p,
                                      projects: p.projects.map((item, i) =>
                                        i === idx
                                          ? {
                                              ...item,
                                              description: {
                                                ...item.description,
                                                id: e.target.value,
                                              },
                                            }
                                          : item
                                      ),
                                    }))
                                  }
                                  className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                                />
                              </div>

                              <ImageUploadField
                                label="Gambar Sampul Proyek (PNG/JPG/WebP)"
                                value={proj.image?.src ?? proj.demoPoster ?? ""}
                                onChange={(src) =>
                                  updatePortfolio((p) => ({
                                    ...p,
                                    projects: p.projects.map((item, i) =>
                                      i === idx
                                        ? {
                                            ...item,
                                            demoPoster: src || item.demoPoster,
                                            image: src
                                              ? {
                                                  src,
                                                  width: item.image?.width ?? 1440,
                                                  height: item.image?.height ?? 810,
                                                  alt: item.image?.alt ?? {
                                                    id: item.title,
                                                    en: item.title,
                                                  },
                                                }
                                              : undefined,
                                          }
                                        : item
                                    ),
                                  }))
                                }
                              />
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                <input
                                  type="text"
                                  value={study.role.id}
                                  onChange={(e) =>
                                    updateCaseStudy(proj.id, (s) => ({
                                      ...s,
                                      role: { ...s.role, id: e.target.value },
                                    }))
                                  }
                                  placeholder="Peran (ID)"
                                  className="rounded-xl border border-black/12 bg-white px-3 py-2 text-xs text-[#333333]"
                                />
                                <input
                                  type="text"
                                  value={study.platform.id}
                                  onChange={(e) =>
                                    updateCaseStudy(proj.id, (s) => ({
                                      ...s,
                                      platform: { ...s.platform, id: e.target.value },
                                    }))
                                  }
                                  placeholder="Platform (ID)"
                                  className="rounded-xl border border-black/12 bg-white px-3 py-2 text-xs text-[#333333]"
                                />
                                <input
                                  type="text"
                                  value={study.scope.id}
                                  onChange={(e) =>
                                    updateCaseStudy(proj.id, (s) => ({
                                      ...s,
                                      scope: { ...s.scope, id: e.target.value },
                                    }))
                                  }
                                  placeholder="Cakupan (ID)"
                                  className="rounded-xl border border-black/12 bg-white px-3 py-2 text-xs text-[#333333]"
                                />
                              </div>

                              <div>
                                <label className="block text-xs font-semibold text-[#333333]">
                                  01 Tantangan (ID)
                                </label>
                                <textarea
                                  rows={2}
                                  value={study.problem.id}
                                  onChange={(e) =>
                                    updateCaseStudy(proj.id, (s) => ({
                                      ...s,
                                      problem: { ...s.problem, id: e.target.value },
                                    }))
                                  }
                                  className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-xs text-[#333333]"
                                />
                              </div>

                              <div>
                                <label className="block text-xs font-semibold text-[#333333]">
                                  02 Solusi (ID)
                                </label>
                                <textarea
                                  rows={2}
                                  value={study.solution.id}
                                  onChange={(e) =>
                                    updateCaseStudy(proj.id, (s) => ({
                                      ...s,
                                      solution: { ...s.solution, id: e.target.value },
                                    }))
                                  }
                                  className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-xs text-[#333333]"
                                />
                              </div>

                              <div>
                                <label className="block text-xs font-semibold text-[#333333]">
                                  04 Arsitektur &amp; Catatan Teknis (ID)
                                </label>
                                <textarea
                                  rows={2}
                                  value={study.architecture.id}
                                  onChange={(e) =>
                                    updateCaseStudy(proj.id, (s) => ({
                                      ...s,
                                      architecture: {
                                        ...s.architecture,
                                        id: e.target.value,
                                      },
                                    }))
                                  }
                                  className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-xs text-[#333333]"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* 7. KONTAK */}
          {activeTab === "kontak" ? (
            <div className="space-y-3">
              {portfolio.contacts.map((contact, idx) => (
                <div key={contact.id} className="glass-card space-y-3 rounded-2xl p-4">
                  <p className="text-xs font-bold text-[#364C84]">{contact.label}</p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#4E586B]">
                        Handle / Teks Tampil
                      </label>
                      <input
                        type="text"
                        value={contact.handle}
                        onChange={(e) =>
                          updatePortfolio((p) => ({
                            ...p,
                            contacts: p.contacts.map((c, i) =>
                              i === idx ? { ...c, handle: e.target.value } : c
                            ),
                          }))
                        }
                        className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#4E586B]">
                        URL Tujuan (HTTPS / mailto:)
                      </label>
                      <input
                        type="text"
                        value={contact.url}
                        onChange={(e) =>
                          updatePortfolio((p) => ({
                            ...p,
                            contacts: p.contacts.map((c, i) =>
                              i === idx ? { ...c, url: e.target.value } : c
                            ),
                          }))
                        }
                        className="mt-1 w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm text-[#333333]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
