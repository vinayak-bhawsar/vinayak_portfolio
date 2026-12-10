"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HexagonTile, TECH_STACK } from "./TechIcons";

const STATS = [
  {
    value: "6+",
    label: "Months at WeStack AI",
  },
  {
    value: "3",
    label: "Featured Projects",
  },
  {
    value: "2",
    label: "Fortinet Certifications",
  },
];

function TechHoneycomb() {
  const rows = [0, 1, 2].map((r) => TECH_STACK.filter((item) => item.row === r));

  return (
    <div
      className="flex flex-col items-start select-none"
      aria-label="Core Technologies"
    >
      {rows.map((rowItems, rowIndex) => (
        <div
          key={rowIndex}
          className={`flex items-center gap-1 sm:gap-1.5 ${
            rowIndex > 0
              ? "-mt-[16px] min-[390px]:-mt-[18px] sm:-mt-[20px] xl:-mt-[21px]"
              : ""
          } ${
            rowIndex === 1
              ? "ml-[38px] min-[390px]:ml-[43px] sm:ml-[46px] xl:ml-[49px]"
              : ""
          }`}
        >
          {rowItems.map((tech, colIndex) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.22 + (rowIndex * 3 + colIndex) * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-[72px] h-[83px] min-[390px]:w-[82px] min-[390px]:h-[94px] sm:w-[88px] sm:h-[101px] xl:w-[94px] xl:h-[108px] [&>div]:w-full [&>div]:h-full"
            >
              <HexagonTile name={tech.name} icon={tech.icon} />
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function HeroSection() {
  return (
    <>
      <section
        id="home"
        style={{ clipPath: "inset(-120px 0px 0px 0px)" }}
        className="relative z-20 w-full hero-crimson-bg text-white overflow-x-clip overflow-y-visible"
      >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-14 lg:pt-0 pb-0">
        <div className="grid grid-cols-1 md:grid-cols-[1.08fr_0.92fr] lg:grid-cols-[1.02fr_1fr_0.98fr] items-end gap-6 md:gap-4 lg:gap-2 lg:min-h-[450px] xl:min-h-[476px]">
          {/* Left Column: Role, Descriptions, CTAs (+ Stats on Tablet/Desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 flex flex-col justify-center self-center pb-2 md:py-10 lg:py-11"
          >
            {/* Statistics Row (Tablet & Desktop) */}
            <div className="hidden md:flex flex-nowrap items-start gap-x-9 xl:gap-x-12 mb-9 lg:mb-11">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-[28px] xl:text-[32px] font-semibold leading-none tracking-tight text-white whitespace-nowrap">
                    {stat.value}
                  </span>
                  <span className="text-[12px] text-white/75 leading-[1.35] mt-2 max-w-[96px]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Developer Label */}
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-white/50" aria-hidden="true" />
              <span className="text-[10.5px] sm:text-[11px] font-medium tracking-[0.2em] text-white/80 uppercase">
                FULL-STACK DEVELOPER
              </span>
            </div>

            {/* Main Description */}
            <h2 className="mt-3 text-[17px] sm:text-[19px] xl:text-[20px] font-medium text-white leading-[1.36] tracking-[-0.01em] max-w-[395px]">
              Building Modern Web Applications &amp; AI-Powered Solutions.
            </h2>

            {/* Supporting Description */}
            <p className="mt-2 text-[12.5px] sm:text-[13px] font-normal text-white/75 leading-[1.55] max-w-[395px]">
              Developing scalable web applications, backend APIs and intelligent
              AI solutions using Python, FastAPI, React.js, Next.js and RAG.
            </p>

            {/* CTA Buttons (Always side-by-side on a single row) */}
            <div className="mt-6 flex flex-nowrap items-center gap-2.5 sm:gap-3.5">
              <Link
                href="/contact"
                className="bg-white text-[#8B0A0B] hover:bg-neutral-100 rounded-full px-5 py-2.5 sm:px-6 sm:py-3 text-[13px] sm:text-[14px] font-medium inline-flex items-center gap-1.5 sm:gap-2 transition-all shadow-[0_6px_20px_rgba(0,0,0,0.18)] whitespace-nowrap"
              >
                <span>Hire Me</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" aria-hidden="true" />
              </Link>

              <a
                href="#projects"
                className="border border-white/45 text-white hover:bg-white/10 hover:border-white/75 rounded-full px-5 py-2.5 sm:px-6 sm:py-3 text-[13px] sm:text-[14px] font-medium inline-flex items-center gap-1.5 sm:gap-2 transition-all whitespace-nowrap"
              >
                <span>See My Work</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2]" aria-hidden="true" />
              </a>
            </div>

            {/* Tablet-only Honeycomb below left text */}
            <div className="hidden md:flex lg:hidden mt-8 justify-start pr-2">
              <TechHoneycomb />
            </div>
          </motion.div>

          {/* Center Column: Developer Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 order-2 flex items-end justify-center self-end pt-2 md:pt-0"
          >
            <div className="relative w-[300px] min-[390px]:w-[330px] sm:w-[360px] md:w-auto md:h-[445px] md:-mt-8 lg:h-[478px] lg:-mt-[30px] xl:h-[508px] xl:-mt-[34px] flex items-end justify-center">
              <Image
                src="/vinayak-portrait-v3.png"
                alt="Vinayak Bhawsar - Full-Stack Developer"
                width={954}
                height={844}
                unoptimized
                preload
                fetchPriority="high"
                sizes="(max-width: 640px) 330px, (max-width: 1024px) 512px, 585px"
                className="w-full md:w-auto md:h-full max-w-none object-contain object-bottom block select-none pointer-events-none"
              />
            </div>
          </motion.div>

          {/* Desktop Right Column: 3x3 Technology Hexagon Grid */}
          <div className="relative z-20 hidden lg:flex lg:order-3 items-center justify-end self-center py-0 pr-2">
            <TechHoneycomb />
          </div>
        </div>
      </div>
      </section>

      {/* Mobile Stacked Statistics Cards (Matching Reference Screenshot) */}
      <div
        aria-label="Key Statistics"
        className="md:hidden w-full bg-[#FAF8F5] px-5 pt-6 pb-9"
      >
        <div className="max-w-[460px] mx-auto flex flex-col gap-4">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-white rounded-[18px] border border-[#EBE8E0] shadow-[0_8px_28px_-8px_rgba(20,20,20,0.07)] px-7 py-7 flex flex-col items-start"
            >
              <span className="text-[30px] font-semibold leading-none tracking-tight text-[#141414]">
                {stat.value}
              </span>
              <span className="mt-3 text-[13.5px] font-normal text-[#6D6A65] leading-snug">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
