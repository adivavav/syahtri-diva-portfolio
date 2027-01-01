"use client";

import { useState } from "react";
import type { Lang, SoftwareItem } from "@/data/portfolio";
import SoftwareLogo from "./SoftwareLogos";

interface SoftwareCarouselProps {
  items: SoftwareItem[];
  lang: Lang;
}

export default function SoftwareCarousel({ items, lang }: SoftwareCarouselProps) {
  const [touchPaused, setTouchPaused] = useState(false);

  if (!items.length) {
    return (
      <div className="glass-card w-full rounded-xl p-4 text-center text-sm text-[#4E586B]">
        {lang === "en"
          ? "No software skills listed yet."
          : "Belum ada daftar software yang ditampilkan."}
      </div>
    );
  }

  return (
    <div className="relative w-full">
      <div
        className="glass-card marquee-viewport relative overflow-hidden rounded-xl py-2.5"
        role="region"
        aria-roledescription="carousel"
        aria-label={
          lang === "en"
            ? "Software skills logo carousel"
            : "Carousel logo software yang digunakan"
        }
        onTouchStart={() => setTouchPaused(true)}
        onTouchEnd={() => setTouchPaused(false)}
        onTouchCancel={() => setTouchPaused(false)}
      >
        <div
          className={`marquee-track flex w-max items-stretch gap-2.5 px-2.5 ${
            touchPaused ? "marquee-paused" : ""
          }`}
        >
          {items.map((item) => (
            <div
              key={item.id}
              tabIndex={0}
              className="glass-logo-tile flex w-[84px] shrink-0 flex-col items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#364C84]/70 sm:w-[92px]"
            >
              <div className="flex h-7 w-7 items-center justify-center [&>svg]:h-7 [&>svg]:w-7">
                <SoftwareLogo id={item.id} />
              </div>
              <span className="text-[11px] font-semibold leading-tight text-[#333333]">
                {item.name}
              </span>
            </div>
          ))}

          {/* Duplicated set for seamless infinite marquee loop */}
          {items.map((item) => (
            <div
              key={`dup-${item.id}`}
              aria-hidden="true"
              className="glass-logo-tile flex w-[84px] shrink-0 flex-col items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#364C84]/70 sm:w-[92px]"
            >
              <div className="flex h-7 w-7 items-center justify-center [&>svg]:h-7 [&>svg]:w-7">
                <SoftwareLogo id={item.id} />
              </div>
              <span className="text-[11px] font-semibold leading-tight text-[#333333]">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
