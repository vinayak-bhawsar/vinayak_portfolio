import React from "react";

export interface TechItem {
  name: string;
  row: 0 | 1 | 2;
  icon: React.ReactNode;
}

export function NextJsIcon({ className = "w-7 h-7 sm:w-8 sm:h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <circle cx="18" cy="18" r="15.5" fill="#000000" />
      <path
        d="M25.6 28.2L14.2 13.1H11.8V24.4H13.8V15.9L23.9 29.2C24.5 28.9 25.1 28.6 25.6 28.2Z"
        fill="#FFFFFF"
      />
      <rect x="22" y="13.1" width="2.1" height="9.2" fill="#FFFFFF" fillOpacity="0.92" />
    </svg>
  );
}

export function ReactIcon({ className = "w-7 h-7 sm:w-8 sm:h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <circle cx="18" cy="18" r="2.7" fill="#00D8FF" />
      <g stroke="#00D8FF" strokeWidth="1.6" fill="none">
        <ellipse cx="18" cy="18" rx="14.5" ry="5.6" />
        <ellipse cx="18" cy="18" rx="14.5" ry="5.6" transform="rotate(60 18 18)" />
        <ellipse cx="18" cy="18" rx="14.5" ry="5.6" transform="rotate(120 18 18)" />
      </g>
    </svg>
  );
}

export function PythonIcon({ className = "w-7 h-7 sm:w-8 sm:h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path
        d="M17.8 3.5C10.5 3.5 11 6.7 11 6.7L11 10H18V11H8.2C8.2 11 3.5 10.5 3.5 17.8C3.5 25.1 7.6 24.8 7.6 24.8H10.1V21.4C10.1 21.4 10 17.3 14.1 17.3H21C21 17.3 24.9 17.4 24.9 13.6V7.4C24.9 7.4 25.5 3.5 17.8 3.5ZM14 5.8C14.7 5.8 15.3 6.4 15.3 7.1C15.3 7.8 14.7 8.4 14 8.4C13.3 8.4 12.7 7.8 12.7 7.1C12.7 6.4 13.3 5.8 14 5.8Z"
        fill="#3776AB"
      />
      <path
        d="M18.2 32.5C25.5 32.5 25 29.3 25 29.3V26H18V25H27.8C27.8 25 32.5 25.5 32.5 18.2C32.5 10.9 28.4 11.2 28.4 11.2H25.9V14.6C25.9 14.6 26 18.7 21.9 18.7H15C15 18.7 11.1 18.6 11.1 22.4V28.6C11.1 28.6 10.5 32.5 18.2 32.5ZM22 30.2C21.3 30.2 20.7 29.6 20.7 28.9C20.7 28.2 21.3 27.6 22 27.6C22.7 27.6 23.3 28.2 23.3 28.9C23.3 29.6 22.7 30.2 22 30.2Z"
        fill="#FFD43B"
      />
    </svg>
  );
}

export function FastApiIcon({ className = "w-7 h-7 sm:w-8 sm:h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <circle cx="18" cy="18" r="15.5" fill="#009688" />
      <path
        d="M19.3 7.5L10.8 19.6H17.3L16.3 28.5L25.2 16.4H18.5L19.3 7.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function NodeJsIcon({ className = "w-7 h-7 sm:w-8 sm:h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path
        d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
        fill="#539E43"
      />
      <text
        x="18"
        y="21.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="10.5"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
        letterSpacing="-0.5"
      >
        JS
      </text>
    </svg>
  );
}

export function TypeScriptIcon({ className = "w-7 h-7 sm:w-8 sm:h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <rect x="3" y="3" width="30" height="30" rx="4" fill="#3178C6" />
      <path
        d="M19.2 18.2H15.8V28H13V18.2H9.6V15.8H19.2V18.2ZM20.5 25.2C21.3 25.7 22.5 26 23.7 26C24.9 26 25.6 25.5 25.6 24.7C25.6 24 25 23.6 23.5 23C21.3 22.2 20.1 21 20.1 19.2C20.1 17 21.9 15.5 24.7 15.5C26 15.5 27.1 15.8 27.8 16.2L27.1 18.5C26.5 18.2 25.6 17.9 24.6 17.9C23.4 17.9 22.9 18.4 22.9 19C22.9 19.7 23.6 20.1 25.1 20.7C27.4 21.6 28.5 22.7 28.5 24.6C28.5 26.8 26.8 28.4 23.5 28.4C22 28.4 20.6 28 19.8 27.5L20.5 25.2Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function PostgreSqlIcon({ className = "w-7 h-7 sm:w-8 sm:h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path
        d="M24.8 7.5C22.8 5.9 20.1 5.6 18 6.8C15.9 5.6 13.2 5.9 11.2 7.5C8.5 9.6 7.5 13.4 8.7 17.2C9.5 19.8 11.4 21.7 13.3 22.4V27.6C13.3 29.4 14.8 30.7 16.4 30.5C17.8 30.3 18.6 29.2 18.6 27.9V24.6C19.2 24.7 19.8 24.7 20.4 24.6V27.9C20.4 29.7 21.8 30.8 23.4 30.5C24.7 30.2 25.5 29.1 25.5 27.7V23C27.2 21.3 28.5 18.7 28.5 15.3C28.5 11.9 27.1 9.3 24.8 7.5Z"
        fill="#336791"
      />
      <path
        d="M11.6 12.2C10.5 13.5 10.3 16 11.4 18C12 19.1 13.1 19.7 13.8 19.4C14.6 19 14.5 17.4 14.4 15.6C14.3 13.7 12.8 10.8 11.6 12.2ZM24.4 12.2C23.2 10.8 21.7 13.7 21.6 15.6C21.5 17.4 21.4 19 22.2 19.4C22.9 19.7 24 19.1 24.6 18C25.7 16 25.5 13.5 24.4 12.2Z"
        fill="#FFFFFF"
        fillOpacity="0.22"
      />
      <circle cx="15.3" cy="13.4" r="1.2" fill="#FFFFFF" />
      <circle cx="20.7" cy="13.4" r="1.2" fill="#FFFFFF" />
      <path
        d="M18 16.5C18 16.5 17.7 23.2 17.7 26.2C17.7 28.4 19.5 29.4 21 28.6"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function MongoDbIcon({ className = "w-7 h-7 sm:w-8 sm:h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path
        d="M18.2 3.2C18.2 3.2 11.3 10.6 11.3 19.2C11.3 25.5 15.6 29.5 17.5 30.8V33.2H19V30.8C20.9 29.5 25.1 25.5 25.1 19.2C25.1 10.6 18.2 3.2 18.2 3.2Z"
        fill="#47A248"
      />
      <path
        d="M18.2 3.2V30.8C20.4 29.3 25.1 25.2 25.1 19.2C25.1 10.6 18.2 3.2 18.2 3.2Z"
        fill="#3F9142"
      />
      <path
        d="M18.2 12.5V30.8"
        stroke="#C5E6C4"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LangChainIcon({ className = "w-7 h-7 sm:w-8 sm:h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <rect x="2.5" y="9" width="31" height="18" rx="9" fill="#1C3C3C" />
      <path
        d="M11.8 14.3C10.5 14.3 9.5 15.3 9.5 16.6V19.4C9.5 20.7 10.5 21.7 11.8 21.7H15.5C16.8 21.7 17.8 20.7 17.8 19.4V18.7H15.8V19.4C15.8 19.6 15.6 19.8 15.4 19.8H11.9C11.7 19.8 11.5 19.6 11.5 19.4V16.6C11.5 16.4 11.7 16.2 11.9 16.2H15.4C15.6 16.2 15.8 16.4 15.8 16.6V17.2H17.8V16.6C17.8 15.3 16.8 14.3 15.5 14.3H11.8Z"
        fill="#FFFFFF"
      />
      <path
        d="M20.5 14.3C19.2 14.3 18.2 15.3 18.2 16.6V17.2H20.2V16.6C20.2 16.4 20.4 16.2 20.6 16.2H24.1C24.3 16.2 24.5 16.4 24.5 16.6V19.4C24.5 19.6 24.3 19.8 24.1 19.8H20.6C20.4 19.8 20.2 19.6 20.2 19.4V18.7H18.2V19.4C18.2 20.7 19.2 21.7 20.5 21.7H24.2C25.5 21.7 26.5 20.7 26.5 19.4V16.6C26.5 15.3 25.5 14.3 24.2 14.3H20.5Z"
        fill="#FFFFFF"
      />
      <rect x="14.5" y="17.1" width="7" height="1.8" rx="0.9" fill="#4ADE80" />
    </svg>
  );
}

export function MernStackIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <g fill="none" stroke="#18181B" strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round">
        <path d="M18 5.5L30.5 11.8L18 18.1L5.5 11.8L18 5.5Z" />
        <path d="M5.5 18L18 24.3L30.5 18" />
        <path d="M5.5 24.2L18 30.5L30.5 24.2" />
      </g>
    </svg>
  );
}

export function RagSystemsIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path
        d="M18 4.2L20.9 13.6L30.3 16.5L20.9 19.4L18 28.8L15.1 19.4L5.7 16.5L15.1 13.6L18 4.2Z"
        fill="#2563EB"
      />
      <circle cx="28.5" cy="8.2" r="2.1" fill="#9E0D0B" />
      <circle cx="8.2" cy="27.2" r="1.7" fill="#60A5FA" />
    </svg>
  );
}

export function QdrantIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path d="M18 3.2L30.8 10.6V25.4L18 32.8L5.2 25.4V10.6L18 3.2Z" fill="#DC244C" />
      <path d="M18 3.2L30.8 10.6L18 18L5.2 10.6L18 3.2Z" fill="#F43F5E" />
      <path d="M18 18L30.8 10.6V25.4L18 32.8V18Z" fill="#BE123C" />
      <path d="M18 10.4L24.6 14.2V21.8L18 25.6L11.4 21.8V14.2L18 10.4Z" fill="#FFFFFF" />
      <path d="M21.2 22.8L29.6 27.6L26.8 30.8L18.4 25.9L21.2 22.8Z" fill="#FFFFFF" />
    </svg>
  );
}

export function PyTorchIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path
        d="M25.6 11.4C29.8 15.6 29.8 22.4 25.6 26.6C21.4 30.8 14.6 30.8 10.4 26.6C6.2 22.4 6.2 15.6 10.4 11.4L18 3.8V8.8L12.9 13.9C10.1 16.7 10.1 21.3 12.9 24.1C15.7 26.9 20.3 26.9 23.1 24.1C25.9 21.3 25.9 16.7 23.1 13.9L25.6 11.4Z"
        fill="#EE4C2C"
      />
      <circle cx="22.8" cy="8.4" r="2.1" fill="#EE4C2C" />
    </svg>
  );
}

export function OpenCvIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <circle
        cx="18"
        cy="10.2"
        r="5.2"
        fill="none"
        stroke="#FF1E1E"
        strokeWidth="3.5"
        strokeDasharray="24 9"
        strokeDashoffset="-4"
      />
      <circle
        cx="10.4"
        cy="23.2"
        r="5.2"
        fill="none"
        stroke="#00B84D"
        strokeWidth="3.5"
        strokeDasharray="24 9"
        strokeDashoffset="-15"
      />
      <circle
        cx="25.6"
        cy="23.2"
        r="5.2"
        fill="none"
        stroke="#1E73FF"
        strokeWidth="3.5"
        strokeDasharray="24 9"
        strokeDashoffset="-26"
      />
    </svg>
  );
}

export function NumPyIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path d="M18 3.5L30.5 10.6L18 17.7L5.5 10.6L18 3.5Z" fill="#4DABCF" />
      <path d="M5.5 11.5L17.3 18.2V32L5.5 25.3V11.5Z" fill="#4DABCF" />
      <path d="M30.5 11.5L18.7 18.2V32L30.5 25.3V11.5Z" fill="#4D77CF" />
      <path d="M14.2 13.7L18 11.5L21.8 13.7L18 15.9L14.2 13.7Z" fill="#FFFFFF" fillOpacity="0.9" />
      <path d="M21.2 19.6V27.6L23.2 26.5V21.7L26.2 25L28 24V16L26 17.1V21.8L23 18.6L21.2 19.6Z" fill="#FFFFFF" />
    </svg>
  );
}

export function ExpressJsIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <text
        x="18"
        y="23.5"
        textAnchor="middle"
        fill="#27272A"
        fontSize="19"
        fontWeight="300"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-0.8"
      >
        ex
      </text>
    </svg>
  );
}

export function Html5Icon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path d="M6.2 4.5L8.4 29.2L18 32L27.6 29.2L29.8 4.5H6.2Z" fill="#E34F26" />
      <path d="M18 6.6V29.8L25.7 27.6L27.6 6.6H18Z" fill="#EF652A" />
      <path
        d="M18 14.3H13.6L13.3 11.1H18V8.1H10.1L10.9 17.3H18V14.3ZM18 22.3L14.5 21.3L14.3 18.8H11.2L11.6 23.6L18 25.4V22.3Z"
        fill="#EBEBEB"
      />
      <path
        d="M18 14.3V17.3H21.7L21.3 21.3L18 22.3V25.4L24.4 23.6L25.2 14.3H18ZM18 8.1V11.1H25.5L25.8 8.1H18Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function Css3Icon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path d="M6.2 4.5L8.4 29.2L18 32L27.6 29.2L29.8 4.5H6.2Z" fill="#1572B6" />
      <path d="M18 6.6V29.8L25.7 27.6L27.6 6.6H18Z" fill="#33A9DC" />
      <path
        d="M18 14.3H13.4L13.1 11.2H18V8.1H10.1L10.4 11.2L10.9 17.3H18V14.3ZM18 22.3L14.5 21.3L14.3 18.8H11.2L11.6 23.6L18 25.4V22.3Z"
        fill="#EBEBEB"
      />
      <path
        d="M21.9 17.3L21.5 21.3L18 22.3V25.4L24.4 23.6L25.8 8.1H18V11.2H22.5L22.2 14.3H18V17.3H21.9Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function JavaScriptIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <rect x="3" y="3" width="30" height="30" rx="3.5" fill="#F7DF1E" />
      <path
        d="M17.4 25.4C17.4 27.6 16.1 28.8 14.1 28.8C12.6 28.8 11.5 28 11 26.9L13.3 25.5C13.6 26.1 14 26.5 14.6 26.5C15.2 26.5 15.6 26.2 15.6 25.2V17.6H18.3V25.4H17.4ZM24.2 28.8C22 28.8 20.5 27.8 19.7 26.3L21.9 25C22.4 25.9 23.1 26.4 24.3 26.4C25.3 26.4 26 25.9 26 25.2C26 24.4 25.3 24.1 24.1 23.5L23.4 23.2C21.3 22.3 20 21.2 20 19C20 17 21.5 15.5 24 15.5C25.7 15.5 27 16.1 27.9 17.6L25.7 19C25.2 18.2 24.7 17.8 24 17.8C23.2 17.8 22.7 18.3 22.7 18.9C22.7 19.7 23.2 20 24.4 20.5L25.1 20.8C27.5 21.8 28.8 22.9 28.8 25.2C28.8 27.6 26.9 28.8 24.2 28.8Z"
        fill="#18181B"
      />
    </svg>
  );
}

export function GitIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <rect
        x="7.4"
        y="7.4"
        width="21.2"
        height="21.2"
        rx="3"
        transform="rotate(45 18 18)"
        fill="#F05032"
      />
      <path
        d="M14.3 9.7L18 13.4V21.7M18 14.3L22.2 18.5"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="18" cy="13.8" r="2.2" fill="#FFFFFF" />
      <circle cx="18" cy="22.8" r="2.2" fill="#FFFFFF" />
      <circle cx="22.6" cy="18.5" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

export function VercelIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path d="M18 5.5L32 29.5H4L18 5.5Z" fill="#000000" />
    </svg>
  );
}

export function RenderIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M18.263.007c-3.121-.147-5.944 1.72-6.992 4.655a7.015 7.015 0 0 1-6.597 4.655H0V24h11.367v-6.982c0-2.671 2.165-4.836 4.836-4.836h1.92c3.218 0 5.875-2.617 5.877-5.835A6.017 6.017 0 0 0 18.263.007Z"
        fill="#000000"
      />
    </svg>
  );
}

export function TailwindCssIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path
        d="M18 9.2C13.6 9.2 10.85 11.4 9.75 15.8C11.4 13.6 13.32 12.78 15.52 13.33C16.78 13.64 17.68 14.55 18.68 15.56C20.31 17.21 22.19 19.12 26.25 19.12C30.65 19.12 33.4 16.92 34.5 12.52C32.85 14.72 30.92 15.54 28.72 14.99C27.47 14.68 26.57 13.77 25.57 12.76C23.94 11.11 22.06 9.2 18 9.2ZM9.75 19.12C5.35 19.12 2.6 21.32 1.5 25.72C3.15 23.52 5.08 22.7 7.28 23.25C8.53 23.56 9.43 24.47 10.43 25.48C12.06 27.13 13.94 29.04 18 29.04C22.4 29.04 25.15 26.84 26.25 22.44C24.6 24.64 22.68 25.46 20.48 24.91C19.22 24.6 18.32 23.69 17.32 22.68C15.69 21.03 13.81 19.12 9.75 19.12Z"
        fill="#06B6D4"
      />
    </svg>
  );
}

export function GitHubIcon({
  className = "w-7 h-7",
  color = "#181717",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.58 7.18 9.97.52.1.72-.23.72-.51v-1.78c-2.92.63-3.54-1.41-3.54-1.41-.48-1.21-1.17-1.53-1.17-1.53-.95-.65.07-.64.07-.64 1.05.07 1.61 1.08 1.61 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.67-1.4-2.33-.26-4.78-1.17-4.78-5.19 0-1.15.41-2.08 1.08-2.82-.11-.27-.47-1.33.1-2.78 0 0 .88-.28 2.89 1.08a10.05 10.05 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.51.1 2.78.67.74 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.32.72.97.72 1.95v2.89c0 .28.19.61.73.51A10.5 10.5 0 0 0 22.5 12C22.5 6.2 17.8 1.5 12 1.5Z"
        fill={color}
      />
    </svg>
  );
}

export const TECH_STACK: TechItem[] = [
  { name: "Next.js", row: 0, icon: <NextJsIcon /> },
  { name: "React.js", row: 0, icon: <ReactIcon /> },
  { name: "TypeScript", row: 0, icon: <TypeScriptIcon /> },
  { name: "Python", row: 1, icon: <PythonIcon /> },
  { name: "FastAPI", row: 1, icon: <FastApiIcon /> },
  { name: "Node.js", row: 1, icon: <NodeJsIcon /> },
  { name: "PostgreSQL", row: 2, icon: <PostgreSqlIcon /> },
  { name: "MongoDB", row: 2, icon: <MongoDbIcon /> },
  { name: "LangChain", row: 2, icon: <LangChainIcon /> },
];

export function HexagonTile({ name, icon }: { name: string; icon: React.ReactNode }) {
  return (
    <div
      className="group relative flex items-center justify-center w-[84px] h-[96px] sm:w-[96px] sm:h-[110px] xl:w-[104px] xl:h-[119px] transition-transform duration-200 hover:-translate-y-1 select-none"
      title={name}
    >
      <svg
        viewBox="0 0 100 115"
        className="absolute inset-0 w-full h-full drop-shadow-[0_10px_20px_rgba(65,0,0,0.34)]"
        aria-hidden="true"
      >
        <path
          d="M 44 5.5 Q 50 2 56 5.5 L 90 25.5 Q 96 29 96 36 L 96 79 Q 96 86 90 89.5 L 56 109.5 Q 50 113 44 109.5 L 10 89.5 Q 4 86 4 79 L 4 36 Q 4 29 10 25.5 Z"
          fill="#FFFFFF"
          className="transition-colors duration-200 group-hover:fill-[#FFFDF9]"
        />
      </svg>
      <div className="relative z-10 flex flex-col items-center justify-center gap-1.5 px-1 pt-0.5">
        <div className="transition-transform duration-200 group-hover:scale-105">
          {icon}
        </div>
        <span className="text-[10px] sm:text-[11px] font-medium text-[#222222] leading-none tracking-tight whitespace-nowrap">
          {name}
        </span>
      </div>
    </div>
  );
}
