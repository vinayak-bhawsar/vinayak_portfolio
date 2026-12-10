"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "./TechIcons";

interface SocialTile {
  label: string;
  href: string;
  external?: boolean;
  rotate: number;
  icon: React.ReactNode;
}

const CONTACT_EMAIL = "bhawsarvinayak55@gmail.com";

function MailTileIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="2.2" fill="#FFFFFF" />
      <path
        d="M3.2 6.2L12 12.6L20.8 6.2"
        fill="none"
        stroke="#171717"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-colors duration-200 group-hover:stroke-[#9E0D0B]"
      />
    </svg>
  );
}

function LinkedInTileIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
      <path
        d="M6.8 8.7H3.5V19.6H6.8V8.7ZM5.15 3.6C4.05 3.6 3.2 4.45 3.2 5.55C3.2 6.65 4.05 7.5 5.15 7.5C6.25 7.5 7.1 6.65 7.1 5.55C7.1 4.45 6.25 3.6 5.15 3.6ZM20.8 13.1C20.8 9.95 19.1 8.45 16.7 8.45C14.8 8.45 13.95 9.5 13.5 10.25V8.7H10.3C10.35 9.7 10.3 19.6 10.3 19.6H13.6V13.5C13.6 13.15 13.63 12.8 13.73 12.55C14.01 11.85 14.65 11.12 15.72 11.12C17.12 11.12 17.7 12.18 17.7 13.73V19.6H21V13.1H20.8Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function XTileIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
      <path
        d="M17.85 3.5H20.75L14.41 10.74L21.86 20.5H16.03L11.46 14.53L6.24 20.5H3.33L10.11 12.75L2.97 3.5H8.95L13.08 8.95L17.85 3.5ZM16.83 18.77H18.44L8.07 5.14H6.35L16.83 18.77Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

const SOCIAL_TILES: SocialTile[] = [
  {
    label: "Send an email",
    href: `mailto:${CONTACT_EMAIL}`,
    rotate: -6.5,
    icon: <MailTileIcon />,
  },
  {
    label: "LinkedIn profile",
    href: "https://www.linkedin.com/in/vinayak-bhawsar-65021331b/",
    external: true,
    rotate: 2.5,
    icon: <LinkedInTileIcon />,
  },
  {
    label: "GitHub profile",
    href: "https://github.com/vinayak-bhawsar",
    external: true,
    rotate: -3.5,
    icon: <GitHubIcon className="w-7 h-7 sm:w-8 sm:h-8" color="#FFFFFF" />,
  },
  {
    label: "X (Twitter) profile",
    href: "https://x.com/Vinayakbhawsar_",
    external: true,
    rotate: 6,
    icon: <XTileIcon />,
  },
];

const NOTE_LINES = [
  "Thanks for stopping by.",
  "I build scalable full-stack web apps & AI/RAG solutions.",
  "Have a project or opportunity in mind?",
];

export default function ContactNote() {
  return (
    <section
      id="contact"
      aria-label="Contact Vinayak Bhawsar"
      className="w-full bg-[#F5F3EE] pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1140px] mx-auto">
        {/* Top Metadata Corner Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-14 sm:mb-20"
        >
          <div>
            <span className="block text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#9A958C]">
              AVAILABILITY
            </span>
            <div className="mt-1.5 flex items-center gap-2 text-[13px] font-normal text-[#3F3D39]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
              </span>
              <span>Open for Full-Stack &amp; AI builds</span>
            </div>
          </div>

          <div className="sm:text-right">
            <span className="block text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#9A958C]">
              LET&apos;S BUILD
            </span>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-normal text-[#3F3D39] transition-colors duration-200 hover:text-[#9E0D0B]"
            >
              <span>Say hello</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#8E8980]" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Center Ruled Note Card + Overlapping Interactive Social Tiles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-[540px] mx-auto"
        >
          {/* Paper Note Card */}
          <div className="bg-white rounded-[10px] border border-[#EBE8E0] shadow-[0_14px_40px_-14px_rgba(20,20,20,0.07)] px-6 sm:px-9 pt-7 pb-14 sm:pb-16 -rotate-[0.6deg]">
            <div className="pb-3.5 border-b border-[#F2EFE9]">
              <span className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#A29D94]">
                NOTE FROM VINAYAK
              </span>
            </div>

            {NOTE_LINES.map((line) => (
              <p
                key={line}
                className="py-3.5 border-b border-[#F2EFE9] text-[14px] sm:text-[15px] text-[#2A2825] leading-relaxed"
              >
                {line}
              </p>
            ))}

            <p className="pt-3.5 text-[14px] sm:text-[15px] text-[#2A2825] leading-relaxed">
              Say hello at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="underline underline-offset-4 decoration-[#C8C3B9] transition-colors duration-200 hover:text-[#9E0D0B] hover:decoration-[#9E0D0B]"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              !
            </p>
          </div>

          {/* 4 Tilted Overlapping Square Action Tiles */}
          <div className="relative z-10 -mt-8 sm:-mt-10 flex items-center justify-center -space-x-1 sm:-space-x-1.5">
            {SOCIAL_TILES.map((tile) => (
              <motion.a
                key={tile.label}
                href={tile.href}
                target={tile.external ? "_blank" : undefined}
                rel={tile.external ? "noopener noreferrer" : undefined}
                aria-label={tile.label}
                title={tile.label}
                initial={{ rotate: tile.rotate, y: 0, scale: 1 }}
                whileHover={{
                  rotate: 0,
                  y: -7,
                  scale: 1.07,
                  zIndex: 30,
                }}
                whileFocus={{
                  rotate: 0,
                  y: -7,
                  scale: 1.07,
                  zIndex: 30,
                }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 360, damping: 22 }}
                className="group relative flex items-center justify-center w-[68px] h-[68px] sm:w-[82px] sm:h-[82px] rounded-[11px] bg-[#171717] hover:bg-[#9E0D0B] focus-visible:bg-[#9E0D0B] border-[2.5px] border-white shadow-[0_12px_26px_rgba(0,0,0,0.16)] hover:shadow-[0_16px_32px_rgba(158,13,11,0.28)] transition-colors duration-200 outline-none"
              >
                {tile.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
