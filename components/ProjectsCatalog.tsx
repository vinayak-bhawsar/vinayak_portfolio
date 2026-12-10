"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import { ADDITIONAL_BUILDS, SHOWCASE_PROJECTS } from "./projectsData";

export default function ProjectsCatalog() {
  return (
    <section
      aria-labelledby="all-projects-heading"
      className="w-full bg-[#FAF8F5] pt-24 sm:pt-28 pb-16 sm:pb-24 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1380px] mx-auto">
        {/* Top Editorial Header (Matches Reference /projects) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 sm:mb-12"
        >
          <div className="flex items-center gap-3 mb-4 sm:mb-5">
            <span className="w-6 h-px bg-[#D5D0C5]" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8E8980]">
              Portfolio
            </span>
          </div>

          <h1
            id="all-projects-heading"
            className="text-[36px] sm:text-[44px] lg:text-[50px] font-medium tracking-[-0.02em] leading-[1.08] text-[#141414]"
          >
            All{" "}
            <span className="font-serif italic font-normal text-[#9C0D0C]">
              Projects
            </span>
          </h1>

          <p className="mt-3 text-[11px] sm:text-[11.5px] font-normal tracking-[0.18em] uppercase text-[#9A958C]">
            10 Projects · 3 Live Sites
          </p>
        </motion.div>

        {/* Visual Showcase Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 sm:gap-y-12">
          {SHOWCASE_PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              orderIndex={idx}
              fullWidthOnMobile
            />
          ))}
        </div>

        {/* Additional Builds Section (2-Col Minimal White Cards) */}
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 mb-7 sm:mb-8"
          >
            <span className="w-5 h-px bg-[#D5D0C5]" aria-hidden="true" />
            <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8E8980]">
              Additional Builds
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {ADDITIONAL_BUILDS.map((build, idx) => (
              <motion.a
                key={build.id}
                href={build.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group bg-white rounded-[14px] border border-[#E5E2DA] hover:border-[#D5CFC2] px-6 py-6 sm:px-7 sm:py-7 shadow-[0_4px_18px_-6px_rgba(20,20,20,0.04)] hover:shadow-[0_12px_28px_-8px_rgba(156,13,12,0.09)] transition-all duration-200 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[17px] sm:text-[18px] font-medium text-[#141414] group-hover:text-[#9C0D0C] tracking-[-0.012em] leading-snug transition-colors duration-200">
                      {build.title}
                    </h3>
                    <ArrowUpRight
                      className="w-4 h-4 mt-1 shrink-0 text-[#9B968F] group-hover:text-[#9C0D0C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-[13.5px] text-[#5C5852] leading-[1.6]">
                    {build.description}
                  </p>
                </div>

                <p className="mt-3.5 text-[11.5px] text-[#8E8980]">
                  {build.technologies.join(" · ")}
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
