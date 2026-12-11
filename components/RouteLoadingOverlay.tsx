import React from "react";

export default function RouteLoadingOverlay({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className={`fixed inset-0 z-[9000] flex items-center justify-center bg-[#F9F8F4]/55 backdrop-blur-[2px] ${className}`.trim()}
    >
      <div className="flex items-center justify-center rounded-full p-2">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="h-12 w-12 animate-spin motion-reduce:animate-none"
        >
          <circle
            cx="24"
            cy="24"
            r="18"
            stroke="#0D0D0D"
            strokeOpacity="0.16"
            strokeWidth="5"
          />
          <circle
            cx="24"
            cy="24"
            r="18"
            stroke="#0D0D0D"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="76 114"
          />
        </svg>
      </div>
      <span className="sr-only">Loading page</span>
    </div>
  );
}
