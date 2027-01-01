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
    "Portofolio Syahtri Diva, mahasiswa S1 Sistem Informasi Universitas Amikom Yogyakarta dengan fokus pengembangan web full stack, pengolahan data, dan desain UI/UX.",
  openGraph: {
    title: "Syahtri Diva | Full-Stack Web Developer",
    description:
      "Portofolio Syahtri Diva, mahasiswa S1 Sistem Informasi Universitas Amikom Yogyakarta dengan fokus pengembangan web full stack, pengolahan data, dan desain UI/UX.",
    url: "https://adivasht.me",
    siteName: "Syahtri Diva",
    type: "website",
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
