import React from "react";

export interface TechItem {
  name: string;
  row: 0 | 1 | 2;
  icon: React.ReactNode;
}

function NextJsIcon() {
  return (
    <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
      <circle cx="18" cy="18" r="15.5" fill="#000000" />
      <path
        d="M25.6 28.2L14.2 13.1H11.8V24.4H13.8V15.9L23.9 29.2C24.5 28.9 25.1 28.6 25.6 28.2Z"
        fill="#FFFFFF"
      />
      <rect x="22" y="13.1" width="2.1" height="9.2" fill="#FFFFFF" fillOpacity="0.92" />
    </svg>
  );
}

function ReactIcon() {
  return (
    <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
      <circle cx="18" cy="18" r="2.7" fill="#00D8FF" />
      <g stroke="#00D8FF" strokeWidth="1.6" fill="none">
        <ellipse cx="18" cy="18" rx="14.5" ry="5.6" />
        <ellipse cx="18" cy="18" rx="14.5" ry="5.6" transform="rotate(60 18 18)" />
        <ellipse cx="18" cy="18" rx="14.5" ry="5.6" transform="rotate(120 18 18)" />
      </g>
    </svg>
  );
}

function PythonIcon() {
  return (
    <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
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

function FastApiIcon() {
  return (
    <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
      <circle cx="18" cy="18" r="15.5" fill="#009688" />
      <path
        d="M19.3 7.5L10.8 19.6H17.3L16.3 28.5L25.2 16.4H18.5L19.3 7.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function NodeJsIcon() {
  return (
    <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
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

function TypeScriptIcon() {
  return (
    <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
      <rect x="3" y="3" width="30" height="30" rx="4" fill="#3178C6" />
      <path
        d="M19.2 18.2H15.8V28H13V18.2H9.6V15.8H19.2V18.2ZM20.5 25.2C21.3 25.7 22.5 26 23.7 26C24.9 26 25.6 25.5 25.6 24.7C25.6 24 25 23.6 23.5 23C21.3 22.2 20.1 21 20.1 19.2C20.1 17 21.9 15.5 24.7 15.5C26 15.5 27.1 15.8 27.8 16.2L27.1 18.5C26.5 18.2 25.6 17.9 24.6 17.9C23.4 17.9 22.9 18.4 22.9 19C22.9 19.7 23.6 20.1 25.1 20.7C27.4 21.6 28.5 22.7 28.5 24.6C28.5 26.8 26.8 28.4 23.5 28.4C22 28.4 20.6 28 19.8 27.5L20.5 25.2Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function PostgreSqlIcon() {
  return (
    <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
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

function MongoDbIcon() {
  return (
    <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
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

function LangChainIcon() {
  return (
    <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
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
