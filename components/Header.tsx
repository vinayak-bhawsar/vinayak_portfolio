"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import {
  BookOpen,
  Briefcase,
  Download,
  Home as HomeIcon,
  Mail,
  Menu,
  X,
} from "lucide-react";

const MotionLink = m.create(Link);

const NAV_LINKS = [
  { label: "Home", href: "/", Icon: HomeIcon },
  { label: "Projects", href: "/projects", Icon: Briefcase },
  { label: "Learnings", href: "/learnings", Icon: BookOpen },
  { label: "Contact", href: "/contact", Icon: Mail },
];

export default function Header({ showBanner = true }: { showBanner?: boolean }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLabel, setActiveLabel] = useState("Home");
  const currentActive = pathname.startsWith("/projects")
    ? "Projects"
    : pathname.startsWith("/learnings")
      ? "Learnings"
      : pathname.startsWith("/contact")
        ? "Contact"
        : activeLabel;

  // Lock background scrolling and allow Escape key to close the mobile overlay
  useEffect(() => {
    if (!mobileOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (label: string) => {
    setActiveLabel(label);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Fixed Full-Width Top Bar + Centered Dynamic Island Nav */}
      <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        {/* Continuous top obsidian strip matching reference */}
        <div className="w-full h-[4px] md:h-[5px] bg-[#0D0D0D] pointer-events-auto" />

        <div className="flex justify-center">
          {/* Desktop & Tablet Centered Dynamic Island Tab */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex pointer-events-auto relative bg-[#0D0D0D] text-white h-[52px] px-7 lg:px-8 rounded-b-[24px] items-center gap-6 lg:gap-7 shadow-[0_12px_28px_rgba(0,0,0,0.22)]"
          >
            {/* Left Circular Concave Fillet */}
            <span
              aria-hidden="true"
              className="absolute -left-5 top-0 w-5 h-5 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 0% 100%, transparent 19.5px, #0D0D0D 20px)",
              }}
            />

            {/* Right Circular Concave Fillet */}
            <span
              aria-hidden="true"
              className="absolute -right-5 top-0 w-5 h-5 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 100% 100%, transparent 19.5px, #0D0D0D 20px)",
              }}
            />

            <ul className="flex items-center gap-6 lg:gap-7">
              {NAV_LINKS.map((item) => {
                const isActive = currentActive === item.label;
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      prefetch={false}
                      onClick={() => handleLinkClick(item.label)}
                      className={`text-[13.5px] transition-colors whitespace-nowrap ${isActive
                        ? "text-white font-medium"
                        : "text-[#A3A3A3] hover:text-white font-normal"
                        }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <span className="h-4 w-px bg-white/15" aria-hidden="true" />

            <a
              href="/Vinayak_Bhawsar_CV.pdf"
              download="Vinayak_Bhawsar_CV.pdf"
              className="bg-white text-[#111111] hover:bg-neutral-100 rounded-full px-4 py-1.5 text-[13px] font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shadow-xs"
            >
              <Download className="w-3.5 h-3.5 stroke-[2.1]" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </nav>

          {/* Mobile Centered Compact Hamburger Notch */}
          <AnimatePresence initial={false}>
            {!mobileOpen && (
              <m.button
                key="mobile-notch-trigger"
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-expanded={false}
                aria-label="Open navigation menu"
                initial={{ opacity: 0, y: -10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.9 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="md:hidden pointer-events-auto relative bg-[#0D0D0D] text-white w-[56px] h-[42px] rounded-b-[16px] flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.2)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-4 top-0 w-4 h-4 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 0% 100%, transparent 15.5px, #0D0D0D 16px)",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-4 top-0 w-4 h-4 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 100% 100%, transparent 15.5px, #0D0D0D 16px)",
                  }}
                />
                <Menu className="w-5 h-5 text-white" aria-hidden="true" />
              </m.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Responsive Animated Mobile Navigation Overlay Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Subtle Dark Backdrop */}
            <m.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={() => setMobileOpen(false)}
              className="md:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            {/* Expanded Rounded Black Navigation Panel */}
            <div className="md:hidden fixed top-[4px] left-0 right-0 z-50 flex justify-center px-5 pointer-events-none">
              <m.div
                key="mobile-nav-panel"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile Navigation"
                style={{ transformOrigin: "top center" }}
                initial={{ opacity: 0, scaleY: 0.22, scaleX: 0.28, y: -12 }}
                animate={{ opacity: 1, scaleY: 1, scaleX: 1, y: 0 }}
                exit={{ opacity: 0, scaleY: 0.22, scaleX: 0.28, y: -12 }}
                transition={{
                  type: "spring",
                  stiffness: 340,
                  damping: 30,
                  mass: 0.85,
                }}
                className="pointer-events-auto relative w-full max-w-[350px] bg-[#0D0D0D] text-white rounded-b-[28px] px-4 pt-3.5 pb-5 shadow-[0_24px_60px_rgba(0,0,0,0.48)]"
              >
                {/* Top Concave Fillets */}
                <span
                  aria-hidden="true"
                  className="absolute -left-5 top-0 w-5 h-5 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 0% 100%, transparent 19.5px, #0D0D0D 20px)",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-5 top-0 w-5 h-5 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 100% 100%, transparent 19.5px, #0D0D0D 20px)",
                  }}
                />

                {/* Top Close (X) Button */}
                <div className="flex justify-center pb-3">
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-1.5 rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <X className="w-5 h-5 stroke-[2]" aria-hidden="true" />
                  </button>
                </div>

                {/* Hairline Divider */}
                <div className="h-px w-full bg-white/10 mb-3" />

                {/* Vertical Navigation Links with Icons */}
                <nav className="flex flex-col gap-1.5">
                  {NAV_LINKS.map((item, idx) => {
                    const isActive = currentActive === item.label;
                    const IconComponent = item.Icon;
                    return (
                      <MotionLink
                        key={item.label}
                        href={item.href}
                        prefetch={false}
                        onClick={() => handleLinkClick(item.label)}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{
                          duration: 0.22,
                          delay: 0.05 + idx * 0.035,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl text-[15px] transition-colors ${isActive
                          ? "bg-[#242424] text-white font-semibold"
                          : "text-[#E4E4E7] hover:text-white hover:bg-white/[0.06] font-medium"
                          }`}
                      >
                        <IconComponent
                          className="w-[18px] h-[18px] stroke-[1.8] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </MotionLink>
                    );
                  })}
                </nav>

                {/* Full-Width Download Resume CTA */}
                <m.a
                  href="/Vinayak_Bhawsar_CV.pdf"
                  download="Vinayak_Bhawsar_CV.pdf"
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{
                    duration: 0.24,
                    delay: 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-4 w-full bg-white text-[#111111] hover:bg-neutral-100 rounded-2xl py-3.5 px-5 text-[15px] font-medium flex items-center justify-center gap-2.5 shadow-sm transition-colors"
                >
                  <Download className="w-[18px] h-[18px] stroke-[2]" aria-hidden="true" />
                  <span>Download Resume</span>
                </m.a>
              </m.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Header Name & Tagline Banner */}
      {showBanner && (
        <header className="relative z-10 w-full bg-[#F9F8F4] pt-[78px] pb-8 sm:pt-[108px] sm:pb-12 lg:pt-[116px] lg:pb-16 px-4 sm:px-8">
          <div className="max-w-[1380px] mx-auto flex flex-col items-center text-center">
            <m.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold uppercase tracking-[-0.01em] leading-[0.9] text-[clamp(2.55rem,11.4vw,9.5rem)] name-gradient-text whitespace-nowrap select-none"
            >
              VINAYAK BHAWSAR
            </m.h1>
            <m.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 sm:mt-4 lg:mt-5 text-[16px] sm:text-[19px] lg:text-[22px] font-normal text-[#403C39] leading-[1.35] tracking-[-0.01em] max-w-[300px] sm:max-w-none"
            >
              Building Full-Stack Applications &amp; AI Solutions
            </m.p>
          </div>
        </header>
      )}
    </>
  );
}
