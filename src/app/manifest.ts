import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Syahtri Diva | Full-Stack Web Developer",
    short_name: "Syahtri Diva",
    description:
      "Portofolio Syahtri Diva, Full-Stack Web Developer (Next.js, React, TypeScript, Laravel, MySQL, Data Analysis, Android Kotlin).",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFDF5",
    theme_color: "#364C84",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
