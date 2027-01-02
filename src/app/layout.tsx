import type { Metadata, Viewport } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import PwaRegister from "@/components/PwaRegister";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#364C84",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://adivasht.me"),
  title: "Syahtri Diva | Full-Stack Web Developer",
  description:
    "Portofolio Syahtri Diva (IPK 3,91 · Asisten Praktikum 3 MK Inti · Semifinalis Hackathon GDGoC ITB 2026). Full-Stack Web Developer dengan 5+ aplikasi aktif di produksi: Next.js, TypeScript, Laravel, dan PostgreSQL.",
  authors: [{ name: "Syahtri Diva", url: "https://adivasht.me" }],
  creator: "Syahtri Diva",
  publisher: "Syahtri Diva",
  alternates: {
    canonical: "https://adivasht.me",
  },
  openGraph: {
    title: "Syahtri Diva | Full-Stack Web Developer",
    description:
      "Portofolio Syahtri Diva (IPK 3,91 · Asisten Praktikum · Semifinalis Hackathon GDGoC ITB 2026). 5+ aplikasi web full-stack aktif di produksi: Next.js, TypeScript, Laravel, PostgreSQL.",
    url: "https://adivasht.me",
    siteName: "Syahtri Diva",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "https://adivasht.me/images/og-preview.jpg",
        secureUrl: "https://adivasht.me/images/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Portofolio Syahtri Diva - Full-Stack Web Developer (adivasht.me)",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Syahtri Diva | Full-Stack Web Developer",
    description:
      "Full-Stack Web Developer (Next.js, TypeScript, Laravel, PostgreSQL) · IPK 3,91 · Asisten Praktikum · 5+ aplikasi aktif di produksi.",
    images: ["https://adivasht.me/images/og-preview.jpg"],
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Syahtri Diva",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${dmSans.variable}`}>
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/lanyard-front.webp"
          fetchPriority="high"
        />
        <link rel="preload" as="image" href="/images/lanyard-back.webp" />
      </head>
      <body>
        {children}
        <PwaRegister />
      </body>
    </html>
  );
}
