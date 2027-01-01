import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Syahtri Diva | Full-Stack Web Developer",
  description:
    "Portofolio Syahtri Diva, mahasiswa S1 Sistem Informasi Universitas Amikom Yogyakarta dengan fokus pengembangan web full stack, pengolahan data, dan desain UI/UX.",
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
      <body>{children}</body>
    </html>
  );
}
