"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const VinayakAssistant = dynamic(() => import("./VinayakAssistant"), {
  ssr: false,
});

export default function DeferredAssistant() {
  const [engaged, setEngaged] = useState(false);

  if (engaged) {
    return <VinayakAssistant defaultOpen />;
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      <button
        type="button"
        onClick={() => setEngaged(true)}
        aria-expanded={false}
        aria-label="Open Vinayak's AI chat"
        className="w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-full bg-[#18181B] hover:bg-[#27272A] hover:scale-105 active:scale-95 text-white border border-white/15 shadow-[0_12px_30px_rgba(0,0,0,0.28)] flex items-center justify-center cursor-pointer transition-all"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          <circle cx="9.2" cy="11.8" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="12" cy="11.8" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="14.8" cy="11.8" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      </button>
    </div>
  );
}
