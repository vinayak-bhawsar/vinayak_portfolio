"use client";

import React from "react";
import { motion } from "framer-motion";

interface ExperienceEntry {
  period: string;
  current?: boolean;
  role: string;
  organization: string;
  highlights: string[];
}

const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    period: "JUNE 2026 — PRESENT",
    current: true,
    role: "Full-Stack Developer",
    organization: "WeStack AI, Indore",
    highlights: [
      "Developing and maintaining full-stack application features using Python, FastAPI, React.js, and Next.js, with focus on modular and maintainable application development.",
      "Building RESTful APIs, integrating databases, implementing authentication workflows, and connecting frontend components with backend services.",
      "Contributing to KisanScan by preparing grain image datasets through cropping, preprocessing, annotation-based data handling, and image organization using Python, OpenCV, and NumPy.",
      "Supporting computer vision model development workflows involving PyTorch and MobileNetV3, including preparing consistent image inputs for classification tasks.",
    ],
  },
  {
    period: "JUNE 2025 — JULY 2025",
    role: "Cybersecurity Intern",
    organization: "Fortinet",
    highlights: [
      "Completed hands-on cybersecurity training and practical labs covering network security fundamentals and simulated security threats.",
      "Gained exposure to threat identification, security tools, network protection concepts, and defensive security practices.",
      "Earned Fortinet Certified Fundamentals (FCF) and Fortinet Certified Associate (FCA) certifications.",
    ],
  },
];

export default function ProfessionalJourney() {
  return (
    <section
      id="experience"
      aria-labelledby="professional-journey-heading"
      className="w-full bg-[#F9F8F4] py-14 sm:py-18 lg:py-22 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1140px] mx-auto">
        {/* Eyebrow + Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-5 h-px bg-[#D5D0C5]" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8E8980]">
              EXPERIENCE
            </span>
          </div>

          <h2
            id="professional-journey-heading"
            className="text-[32px] sm:text-[38px] lg:text-[42px] font-medium tracking-[-0.02em] leading-[1.15] text-[#141414]"
          >
            Professional{" "}
            <span className="font-serif italic font-normal text-[#9E0D0B]">
              Journey
            </span>
          </h2>
        </motion.div>

        {/* Minimal 2-Column Editorial Experience List */}
        <div className="mt-10 sm:mt-12 lg:mt-14 space-y-11 sm:space-y-14 lg:space-y-16">
          {EXPERIENCE_ENTRIES.map((entry, idx) => (
            <motion.article
              key={`${entry.organization}-${entry.period}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.46,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="grid grid-cols-1 lg:grid-cols-[360px_1fr] xl:grid-cols-[390px_1fr] gap-5 sm:gap-6 lg:gap-12 items-start"
            >
              {/* Left Column: Period, Status Badge, Role & Organization */}
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9A958C]">
                    {entry.period}
                  </span>
                  {entry.current && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-[#E6E3DC] shadow-[0_1px_2px_rgba(0,0,0,0.03)] text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#3F3D39]">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#10B981]"
                        aria-hidden="true"
                      />
                      CURRENT
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-[18px] sm:text-[19px] font-medium text-[#141414] tracking-[-0.012em] leading-snug">
                  {entry.role}
                </h3>
                <p className="mt-1 text-[13px] font-normal text-[#78746E]">
                  {entry.organization}
                </p>
              </div>

              {/* Right Column: Clean Dashed Highlights */}
              <ul className="space-y-2.5 sm:space-y-3 lg:pt-1">
                {entry.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[13.5px] sm:text-[14px] text-[#5C5852] leading-[1.65]"
                  >
                    <span
                      className="w-3 h-px bg-[#D5D0C5] shrink-0 mt-[11px]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
