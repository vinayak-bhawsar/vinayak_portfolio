"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const HIGHLIGHTS = [
  "Full-Stack Development",
  "AI & RAG Systems",
  "6+ Months at WeStack AI",
  "Computer Vision",
];

export default function EngineeringApproach() {
  return (
    <section
      id="approach"
      aria-labelledby="engineering-approach-heading"
      className="w-full bg-[#F9F8F4] pt-12 pb-14 sm:pt-14 sm:pb-18 lg:pt-16 lg:pb-20 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1140px] mx-auto">
        {/* Centered Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-8 sm:mb-10 lg:mb-8"
        >
          <h2
            id="engineering-approach-heading"
            className="text-[28px] sm:text-[34px] lg:text-[40px] font-medium tracking-[-0.02em] leading-[1.18] text-[#141414]"
          >
            Engineering for{" "}
            <span className="font-serif italic font-normal text-[#9E0D0B]">
              business growth.
            </span>
          </h2>
        </motion.div>

        {/* Desktop 3-Zone Editorial Layout / Tablet & Mobile Stacked */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-8 lg:gap-4">
          {/* Desktop Left Zone: Full-Stack & AI Systems + Crimson Stepped Connector */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex flex-col items-end text-right self-start mt-10 -mr-4 relative z-10"
          >
            <span className="text-[12px] font-normal text-[#78746E]">
              Full-Stack &amp;
            </span>
            <h3 className="mt-0.5 text-[22px] font-medium text-[#141414] tracking-[-0.015em] leading-snug">
              AI Systems
            </h3>
            <p className="mt-1.5 text-[11.5px] text-[#6D6A65] leading-relaxed whitespace-nowrap">
              Python, FastAPI, React.js, Next.js · LangChain, RAG
            </p>

            {/* Stepped Crimson Connector Line -> Dot */}
            <svg
              viewBox="0 0 156 34"
              className="w-[144px] h-[34px] mt-3 overflow-visible"
              aria-hidden="true"
            >
              <motion.path
                d="M 4 4 L 68 4 Q 78 4 78 14 L 78 20 Q 78 30 88 30 L 148 30"
                fill="none"
                stroke="#9E0D0B"
                strokeWidth="1.25"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.circle
                cx="150"
                cy="30"
                r="2.6"
                fill="#9E0D0B"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.25, delay: 0.72 }}
              />
            </svg>
          </motion.div>

          {/* Center Seated Studio Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center py-2"
          >
            <div className="relative w-[275px] sm:w-[315px] lg:w-[355px] xl:w-[390px]">
              <Image
                src="/vinayak-seated.png"
                alt="Vinayak Bhawsar seated in studio"
                width={1514}
                height={2048}
                unoptimized
                sizes="(max-width: 640px) 275px, (max-width: 1024px) 315px, 390px"
                className="w-full h-auto object-contain select-none pointer-events-none"
              />
            </div>
          </motion.div>

          {/* Desktop Right Zone: Crimson Stepped Connector + Approach */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex flex-col items-start text-left self-end mb-14 -ml-3 relative z-10"
          >
            {/* Dot -> Stepped Crimson Connector Line */}
            <svg
              viewBox="0 0 156 34"
              className="w-[148px] h-[34px] mb-3 overflow-visible"
              aria-hidden="true"
            >
              <motion.circle
                cx="6"
                cy="4"
                r="2.6"
                fill="#9E0D0B"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.25, delay: 0.2 }}
              />
              <motion.path
                d="M 8 4 L 68 4 Q 78 4 78 14 L 78 20 Q 78 30 88 30 L 152 30"
                fill="none"
                stroke="#9E0D0B"
                strokeWidth="1.25"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>

            <h3 className="text-[20px] font-medium text-[#141414] tracking-[-0.015em] leading-snug">
              Approach
            </h3>
            <p className="mt-1.5 text-[13px] text-[#5C5852] leading-[1.6] max-w-[275px]">
              I build scalable full-stack web applications, backend APIs, and
              RAG-powered AI workflows designed for real-world reliability and
              performance.
            </p>
          </motion.div>

          {/* Mobile & Tablet Clean Two-Column / Stacked Callouts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 lg:hidden mt-2">
            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-px bg-[#9E0D0B]" aria-hidden="true" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#9E0D0B]" aria-hidden="true" />
              </div>
              <span className="text-[12px] text-[#78746E]">Full-Stack &amp;</span>
              <h3 className="text-[20px] font-medium text-[#141414] tracking-[-0.015em]">
                AI Systems
              </h3>
              <p className="mt-1.5 text-[12.5px] text-[#6D6A65] leading-relaxed">
                Python, FastAPI, React.js, Next.js · LangChain, RAG
              </p>
            </div>

            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9E0D0B]" aria-hidden="true" />
                <span className="w-6 h-px bg-[#9E0D0B]" aria-hidden="true" />
              </div>
              <h3 className="text-[20px] font-medium text-[#141414] tracking-[-0.015em]">
                Approach
              </h3>
              <p className="mt-1.5 text-[13px] text-[#5C5852] leading-[1.6] max-w-[320px]">
                I build scalable full-stack web applications, backend APIs, and
                RAG-powered AI workflows designed for real-world reliability and
                performance.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Divider + Factual Summary Row */}
        <div className="mt-10 sm:mt-12 lg:mt-10 border-t border-[#E5E2DA] pt-5">
          <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11.5px] sm:text-[12px] text-[#78746E]">
            {HIGHLIGHTS.map((item, idx) => (
              <React.Fragment key={item}>
                {idx > 0 && (
                  <li aria-hidden="true" className="text-[#C7C2B8]">
                    ·
                  </li>
                )}
                <li>{item}</li>
              </React.Fragment>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
