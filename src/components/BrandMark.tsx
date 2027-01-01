interface BrandMarkProps {
  size?: "sm" | "md";
  showName?: boolean;
  name?: string;
  badge?: string;
}

export default function BrandMark({
  size = "md",
  showName = true,
  name = "Syahtri Diva",
  badge,
}: BrandMarkProps) {
  const iconDim = size === "sm" ? 30 : 34;

  return (
    <span className="inline-flex items-center gap-2.5 leading-none">
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_4px_10px_rgba(54,76,132,0.22)] transition-transform duration-200 group-hover:scale-[1.04]"
      >
        <rect x="1" y="1" width="34" height="34" rx="10" fill="#364C84" />
        <rect
          x="1.75"
          y="1.75"
          width="32.5"
          height="32.5"
          rx="9.25"
          stroke="#FFFDF5"
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />

        {/* Minimalist geometric S curve (frontend fluidity) */}
        <path
          d="M15.6 11.4C11.7 11.4 9.6 13.1 9.6 15.1C9.6 17.2 11.7 17.9 13.5 18.4C15.3 18.9 16.8 19.7 16.8 21.7C16.8 23.8 14.4 25.1 10.4 25.1"
          stroke="#FFFDF5"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Minimalist geometric D arch (structured systems) */}
        <path
          d="M20.2 11.4V25.1H22.6C26.2 25.1 28.1 22.3 28.1 18.25C28.1 14.2 26.2 11.4 22.6 11.4H20.2Z"
          stroke="#D0D9F5"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Symbolic precision spark dot */}
        <circle cx="28.2" cy="8.4" r="2.1" fill="#E7F1AB" />
      </svg>

      {showName ? (
        <span className="flex flex-col">
          <span
            className={`font-heading font-extrabold tracking-[-0.02em] text-[#333333] transition-colors group-hover:text-[#364C84] ${
              size === "sm" ? "text-xs sm:text-sm" : "text-sm sm:text-[15px]"
            }`}
          >
            {name}
          </span>
          {badge ? (
            <span className="mt-0.5 text-[10px] font-semibold tracking-wide text-[#4E586B]">
              {badge}
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  );
}
