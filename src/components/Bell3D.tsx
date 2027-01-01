"use client";

import { useEffect, useId, useRef, useState } from "react";

interface Bell3DProps {
  en?: boolean;
}

export default function Bell3D({ en = false }: Bell3DProps) {
  const uid = useId().replace(/:/g, "");
  const goldId = `${uid}-bellGoldBody`;
  const rimId = `${uid}-bellRim`;
  const cavityId = `${uid}-bellCavity`;
  const clapperId = `${uid}-bellClapper`;
  const cobaltId = `${uid}-bellDotCobalt`;

  const [ringing, setRinging] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function triggerRing() {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    setRinging(false);
    requestAnimationFrame(() => {
      setRinging(true);
      timerRef.current = setTimeout(() => setRinging(false), 1350);
    });
  }

  useEffect(() => {
    const startTimer = setTimeout(() => {
      triggerRing();
    }, 320);
    return () => {
      clearTimeout(startTimer);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <button
      type="button"
      data-ringing={ringing ? "true" : "false"}
      onClick={triggerRing}
      onMouseEnter={triggerRing}
      aria-label={en ? "Ring notification bell" : "Deringkan lonceng"}
      className="group absolute -top-7 -left-3 z-20 inline-flex h-[58px] w-[58px] items-center justify-center rounded-full bg-transparent p-0 transition-transform duration-200 hover:scale-105 active:scale-95 sm:-left-6"
    >
      <svg
        width="58"
        height="58"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={`bell-3d-body drop-shadow-[0_10px_14px_rgba(180,92,16,0.34)] ${
          ringing ? "is-ringing" : ""
        }`}
      >
        <defs>
          <radialGradient id={goldId} cx="34%" cy="26%" r="72%">
            <stop offset="0%" stopColor="#FFF0B3" />
            <stop offset="28%" stopColor="#FBBF24" />
            <stop offset="68%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </radialGradient>
          <linearGradient id={rimId} x1="12" y1="42" x2="52" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="45%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>
          <radialGradient id={cavityId} cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#5C2308" />
            <stop offset="100%" stopColor="#2A0F03" />
          </radialGradient>
          <radialGradient id={clapperId} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="55%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#78350F" />
          </radialGradient>
          <radialGradient id={cobaltId} cx="32%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#D0D9F5" />
            <stop offset="45%" stopColor="#95B1EE" />
            <stop offset="100%" stopColor="#364C84" />
          </radialGradient>
        </defs>

        {/* Top crown loop */}
        <circle cx="30" cy="11.5" r="4.2" fill={`url(#${goldId})`} />
        <circle cx="29" cy="10.5" r="1.4" fill="#FFF7D6" opacity="0.85" />

        {/* Sculpted 3D bell body tilted playfully */}
        <g transform="rotate(-14 30 14)">
          <path
            d="M30 13C20.5 13 15 20 14 31.5C13.4 37.8 10.6 41.2 9.4 43.4C8.8 44.5 9.5 46 10.8 46.5C17 48.8 43 48.8 49.2 46.5C50.5 46 51.2 44.5 50.6 43.4C49.4 41.2 46.6 37.8 46 31.5C45 20 39.5 13 30 13Z"
            fill={`url(#${goldId})`}
          />

          {/* Glossy curved specular highlight on left shoulder */}
          <path
            d="M22.5 19.2C19.6 22.8 18.2 28.4 17.6 34.4"
            stroke="#FFFBEB"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.72"
          />
          <circle cx="24.2" cy="17.2" r="1.5" fill="#FFFFFF" opacity="0.85" />

          {/* Lower 3D bell rim ellipse */}
          <ellipse cx="30" cy="46.2" rx="19.6" ry="5.6" fill={`url(#${rimId})`} />
          <ellipse cx="30" cy="46.8" rx="15.2" ry="3.7" fill={`url(#${cavityId})`} />

          {/* Swinging 3D clapper sphere */}
          <g className={`bell-3d-clapper ${ringing ? "is-ringing" : ""}`}>
            <circle cx="30" cy="49.5" r="4.6" fill={`url(#${clapperId})`} />
            <circle cx="28.6" cy="48.2" r="1.4" fill="#FEF9C3" opacity="0.85" />
          </g>
        </g>

        {/* Glossy 3D cobalt notification sphere at upper right */}
        <circle cx="48.5" cy="14.5" r="6.2" fill={`url(#${cobaltId})`} />
        <circle cx="46.6" cy="12.5" r="2" fill="#FFFFFF" opacity="0.78" />
      </svg>
    </button>
  );
}
