interface SelectionHeadingProps {
  id: string;
  children: React.ReactNode;
  cursorCorner?: "bottom-right" | "bottom-left";
  align?: "center" | "left" | "right";
}

export default function SelectionHeading({
  id,
  children,
  cursorCorner = "bottom-right",
  align = "center",
}: SelectionHeadingProps) {
  const isLeft = cursorCorner === "bottom-left";
  const alignClass =
    align === "left"
      ? "justify-start"
      : align === "right"
        ? "justify-center lg:justify-end"
        : "justify-center";

  return (
    <div className={`flex ${alignClass}`}>
      <div className="relative inline-flex items-center justify-center border-[1.5px] border-[#364C84] bg-white/45 px-5 py-1.5 sm:px-6 sm:py-1.5">
        <span
          aria-hidden="true"
          className="absolute -top-[4px] -left-[4px] h-[7px] w-[7px] border-[1.5px] border-[#364C84] bg-white"
        />
        <span
          aria-hidden="true"
          className="absolute -top-[4px] -right-[4px] h-[7px] w-[7px] border-[1.5px] border-[#364C84] bg-white"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-[4px] -left-[4px] h-[7px] w-[7px] border-[1.5px] border-[#364C84] bg-white"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-[4px] -right-[4px] h-[7px] w-[7px] border-[1.5px] border-[#364C84] bg-white"
        />

        <h2
          id={id}
          className="bg-gradient-to-r from-[#364C84] via-[#364C84] to-[#5B3FA8] bg-clip-text text-[clamp(1.1rem,1.75vw,1.38rem)] font-bold tracking-[-0.02em] text-transparent"
        >
          {children}
        </h2>

        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className={`pointer-events-none absolute -bottom-3 ${
            isLeft ? "-left-3 -scale-x-100" : "-right-3"
          }`}
        >
          <path
            d="M3 2L13 8.2L8.4 9.5L6.5 14L3 2Z"
            fill="#333333"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
