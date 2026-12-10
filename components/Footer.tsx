import React from "react";
import Link from "next/link";

const FOOTER_LINKS: Array<{ label: string; href: string; download?: boolean }> = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Learnings", href: "/learnings" },
  { label: "Contact", href: "/contact" },
  { label: "Resume", href: "/Vinayak_Bhawsar_CV.pdf", download: true },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#F5F3EE] px-5 sm:px-8 lg:px-12 pb-8 sm:pb-10">
      <div className="max-w-[1140px] mx-auto border-t border-[#E6E3DC] pt-6 sm:pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 sm:gap-x-8 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                {link.download ? (
                  <a
                    href={link.href}
                    download="Vinayak_Bhawsar_CV.pdf"
                    className="text-[12px] sm:text-[12.5px] font-normal text-[#78746E] hover:text-[#141414] transition-colors duration-200 whitespace-nowrap"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="text-[12px] sm:text-[12.5px] font-normal text-[#78746E] hover:text-[#141414] transition-colors duration-200 whitespace-nowrap"
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-[11.5px] sm:text-[12px] font-normal text-[#9A958C] text-center sm:text-right">
          © 2026 Vinayak Bhawsar. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
