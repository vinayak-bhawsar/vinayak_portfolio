"use client";

import React from "react";
import { motion } from "framer-motion";

const COMPANIES = ["FORTINET", "WeStack AI", "Affluence Labs"] as const;

export default function ProfessionalExperience() {
  return (
    <section
      id="experience"
      aria-labelledby="professional-experience-heading"
      className="w-full bg-[linear-gradient(180deg,#F4F2EF_0%,#F6F4F1_58%,#FAF8F5_100%)] pt-10 pb-10 sm:pt-11 sm:pb-11 lg:pt-12 lg:pb-12 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1160px] mx-auto">
        {/* Centered Eyebrow Title with Horizontal Lines on Both Sides */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center gap-4 mb-6 sm:mb-8"
        >
          <span className="w-8 sm:w-10 h-px bg-[#C8C4BC]" aria-hidden="true" />
          <h2
            id="professional-experience-heading"
            className="text-[11px] font-medium tracking-[0.26em] text-[#6D6A65] uppercase text-center whitespace-nowrap"
          >
            PROFESSIONAL EXPERIENCE
          </h2>
          <span className="w-8 sm:w-10 h-px bg-[#C8C4BC]" aria-hidden="true" />
        </motion.div>

        {/* Three Company Names as Plain Text in One Clean Row on Desktop */}
        <ul className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-16 lg:gap-x-24">
          {COMPANIES.map((company, idx) => (
            <motion.li
              key={company}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-[20px] sm:text-[23px] lg:text-[26px] font-medium tracking-[0.04em] text-[#434342] text-center whitespace-nowrap select-none"
            >
              {company}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
