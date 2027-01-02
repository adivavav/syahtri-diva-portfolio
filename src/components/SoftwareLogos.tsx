import type { SoftwareLogoId } from "@/data/portfolio";

interface SoftwareLogoProps {
  id: SoftwareLogoId;
}

export default function SoftwareLogo({ id }: SoftwareLogoProps) {
  switch (id) {
    case "nextjs":
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <circle cx="19" cy="19" r="18" fill="#111111" />
          <path
            d="M14.2 26.2V11.8L27.5 29.1C25.1 31.1 22.2 32.3 19 32.3C11.6 32.3 5.7 26.4 5.7 19C5.7 11.6 11.6 5.7 19 5.7C26.4 5.7 32.3 11.6 32.3 19C32.3 22.1 31.2 24.9 29.5 27.2L16.7 10.6H12.2V26.2H14.2Z"
            fill="#FFFFFF"
          />
          <rect x="23.5" y="11.8" width="2.2" height="10.4" fill="#FFFFFF" />
        </svg>
      );

    case "react":
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <circle cx="19" cy="19" r="3.1" fill="#087EA4" />
          <g stroke="#087EA4" strokeWidth="1.9">
            <ellipse cx="19" cy="19" rx="15.5" ry="6.2" />
            <ellipse cx="19" cy="19" rx="15.5" ry="6.2" transform="rotate(60 19 19)" />
            <ellipse cx="19" cy="19" rx="15.5" ry="6.2" transform="rotate(120 19 19)" />
          </g>
        </svg>
      );

    case "typescript":
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="34" height="34" rx="6" fill="#3178C6" />
          <path
            d="M11 19.2H20.4V21.7H17.1V31H14.3V21.7H11V19.2Z"
            fill="#FFFFFF"
          />
          <path
            d="M21.8 29.5C22.9 30.4 24.5 31.1 26.4 31.1C29.4 31.1 31.2 29.6 31.2 27.3C31.2 25.3 30 24.2 27.3 23.4C25.5 22.8 24.9 22.4 24.9 21.6C24.9 20.9 25.6 20.4 26.8 20.4C28.1 20.4 29.1 20.8 29.8 21.3L30.8 19.2C29.9 18.6 28.5 18.2 26.8 18.2C23.9 18.2 22.1 19.7 22.1 21.9C22.1 23.9 23.4 25 25.9 25.8C27.8 26.4 28.4 26.8 28.4 27.6C28.4 28.4 27.6 28.9 26.3 28.9C24.9 28.9 23.6 28.3 22.7 27.5L21.8 29.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "laravel":
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <path
            d="M34.2 15.2L27.9 11.6L21.6 15.2V22.4L15.3 26V11.6L9 8L2.8 11.6V26L15.3 33.2L27.9 26V18.8L34.2 15.2Z"
            stroke="#FF2D20"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M2.8 11.6L9 15.2L15.3 11.6M9 15.2V29.6M15.3 26L21.6 29.6M21.6 15.2L27.9 18.8M27.9 11.6V18.8"
            stroke="#FF2D20"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "php":
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <ellipse cx="19" cy="19" rx="17.5" ry="11.5" fill="#777BB4" stroke="#4F5B93" strokeWidth="1.5" />
          <text
            x="19"
            y="22.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11.5"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="system-ui, sans-serif"
          >
            php
          </text>
        </svg>
      );

    case "mysql":
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <path
            d="M8.5 23.5C9.4 17.5 14 11.2 21.6 9.5C25.2 8.7 28.4 9.7 30.2 12C27.5 11.6 25.1 12.6 23.6 14.5C25.8 15.1 27.6 16.5 28.7 18.5C26.2 17.7 23.9 17.9 21.8 19.2C19.3 20.8 17.2 23.2 16 26.2C13.7 25.9 11.1 25 8.5 23.5Z"
            fill="#00758F"
          />
          <circle cx="24.5" cy="12.2" r="1.2" fill="#FFFFFF" />
          <path
            d="M7 29.5C11.5 27.5 17 27.2 22.5 28.5C26.2 29.4 29.4 29 31.8 27.7"
            stroke="#F29111"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "postgresql":
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <circle cx="19" cy="19" r="16.5" fill="#336791" />
          <path
            d="M12.5 14.5C12.5 11.4 15.4 9.5 19 9.5C22.6 9.5 25.5 11.4 25.5 14.5V21.2C25.5 23.6 24.1 25.3 22 25.8V28.4C22 29.3 21.1 29.8 20.4 29.3L18.4 27.9C15 27.7 12.5 25.2 12.5 21.5V14.5Z"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="16.3" cy="15.5" r="1.3" fill="#FFFFFF" />
          <circle cx="21.7" cy="15.5" r="1.3" fill="#FFFFFF" />
          <path
            d="M18.8 18.8C18.8 21.8 20.2 23.4 22.8 23.4"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case "python":
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <path
            d="M18.9 4C12.7 4 13.1 6.7 13.1 6.7V10.1H19.1V11.2H10.6C10.6 11.2 6.5 10.7 6.5 17.2C6.5 23.7 10.1 23.5 10.1 23.5H12.3V20.2C12.3 20.2 12.2 16.6 15.8 16.6H21.9C21.9 16.6 25.3 16.7 25.3 13.3V7.6C25.3 7.6 25.8 4 18.9 4Z"
            fill="#3776AB"
          />
          <circle cx="15.7" cy="7.7" r="1.25" fill="#FFFFFF" />
          <path
            d="M19.1 34C25.3 34 24.9 31.3 24.9 31.3V27.9H18.9V26.8H27.4C27.4 26.8 31.5 27.3 31.5 20.8C31.5 14.3 27.9 14.5 27.9 14.5H25.7V17.8C25.7 17.8 25.8 21.4 22.2 21.4H16.1C16.1 21.4 12.7 21.3 12.7 24.7V30.4C12.7 30.4 12.2 34 19.1 34Z"
            fill="#FFD43B"
          />
          <circle cx="22.3" cy="30.3" r="1.25" fill="#181B20" />
        </svg>
      );

    case "rust":
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <circle cx="19" cy="19" r="13.2" stroke="#181B20" strokeWidth="3.2" strokeDasharray="3.4 2.4" />
          <circle cx="19" cy="19" r="10.2" stroke="#181B20" strokeWidth="1.6" />
          <text
            x="19"
            y="24"
            textAnchor="middle"
            fill="#181B20"
            fontSize="14.5"
            fontWeight="900"
            fontFamily="Georgia, serif"
          >
            R
          </text>
        </svg>
      );

    case "threejs":
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <g stroke="#181B20" strokeWidth="1.8" strokeLinejoin="round">
            <polygon points="8,7 31,14 14,31" />
            <polygon points="19.5,10.5 22.5,22.5 11,19" />
            <line x1="14" y1="31" x2="22.5" y2="22.5" />
          </g>
        </svg>
      );

    case "nodejs":
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <polygon
            points="19,3 33,11 33,27 19,35 5,27 5,11"
            fill="#5FA04E"
          />
          <text
            x="19"
            y="23"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "figma":
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <path d="M14 14H19V4H14C11.2 4 9 6.2 9 9C9 11.8 11.2 14 14 14Z" fill="#F24E1E" />
          <path d="M19 4H24C26.8 4 29 6.2 29 9C29 11.8 26.8 14 24 14H19V4Z" fill="#FF7262" />
          <path d="M14 24H19V14H14C11.2 14 9 16.2 9 19C9 21.8 11.2 24 14 24Z" fill="#A259FF" />
          <circle cx="24" cy="19" r="5" fill="#1ABCFE" />
          <path d="M14 34C16.8 34 19 31.8 19 29V24H14C11.2 24 9 26.2 9 29C9 31.8 11.2 34 14 34Z" fill="#0ACF83" />
        </svg>
      );

    case "vscode":
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <path d="M27.4 4.5L13.5 17.5L7.6 13L4.8 14.5L10.3 19L4.8 23.5L7.6 25L13.5 20.5L27.4 33.5L33.2 30.8V7.2L27.4 4.5Z" fill="#0065A9" />
          <path d="M27.4 4.5L13.5 17.5L27.4 28V4.5Z" fill="#007ACC" />
          <path d="M27.4 4.5L33.2 7.2V30.8L27.4 33.5V4.5Z" fill="#1F9CF0" />
        </svg>
      );

    case "androidstudio":
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <circle cx="19" cy="19" r="16.5" fill="#3DDC84" />
          <path
            d="M19 8.5L27.2 27.5H23.2L19 17.4L14.8 27.5H10.8L19 8.5Z"
            fill="#1E293B"
          />
          <circle cx="19" cy="10.2" r="2.6" fill="#2563EB" />
          <rect x="13" y="21.5" width="12" height="2.4" rx="1.2" fill="#2563EB" />
        </svg>
      );

    case "kotlin":
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="kotlin-grad" x1="4" y1="34" x2="34" y2="4" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7F52FF" />
              <stop offset="55%" stopColor="#C711E1" />
              <stop offset="100%" stopColor="#E44857" />
            </linearGradient>
          </defs>
          <polygon points="5,5 33,5 19,19 33,33 5,33" fill="url(#kotlin-grad)" />
        </svg>
      );
  }
}
