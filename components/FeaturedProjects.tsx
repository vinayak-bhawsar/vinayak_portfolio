"use client";

import React from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import { SHOWCASE_PROJECTS } from "./projectsData";

const FEATURED_PROJECTS = SHOWCASE_PROJECTS.slice(0, 3);

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      aria-labelledby="featured-projects-heading"
      className="w-full bg-[#FAF8F5] pt-8 pb-14 sm:pt-9 sm:pb-16 lg:pt-10 lg:pb-20 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1380px] mx-auto">
        {/* Editorial Heading (matches reference WORK / Featured Projects) */}
        <m.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 sm:mb-8 lg:mb-9"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#D5D0C5]" aria-hidden="true" />
              <span className="text-[11px] font-medium tracking-[0.24em] text-[#78746E] uppercase">
                Work
              </span>
            </div>
            <span className="md:hidden text-[11px] font-medium tracking-[0.16em] text-[#8E8980] uppercase">
              Swipe →
            </span>
          </div>

          <h2
            id="featured-projects-heading"
            className="mt-3.5 text-[32px] sm:text-[38px] lg:text-[42px] font-medium tracking-[-0.02em] leading-[1.15] text-[#141414]"
          >
            Featured{" "}
            <span className="font-serif italic font-normal text-[#9E0D0B]">
              Projects
            </span>
          </h2>
        </m.div>

        {/* Mobile Horizontal Swipeable Carousel (with next-card peek) / Tablet 2-Col / Desktop 3-Col Showcase */}
        <div
          data-project-carousel
          className="flex items-start md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-7 lg:gap-8 overflow-x-auto md:overflow-visible snap-x snap-proximity md:snap-none [touch-action:pan-x_pan-y] md:[touch-action:auto] overscroll-y-auto scroll-pl-5 sm:scroll-pl-8 -mx-5 px-5 sm:-mx-8 sm:px-8 md:mx-0 md:px-0 pt-1 pb-4 md:py-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {FEATURED_PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} orderIndex={idx} />
          ))}
        </div>

        {/* Centered CTA Button Navigating to Full Projects Page */}
        <m.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 sm:mt-12 lg:mt-14 flex justify-center"
        >
          <Link
            href="/projects"
            prefetch={false}
            className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#9C0D0C] hover:bg-[#870A0A] text-white text-[14px] sm:text-[14.5px] font-medium shadow-[0_10px_24px_-6px_rgba(156,13,12,0.32)] hover:shadow-[0_14px_28px_-6px_rgba(156,13,12,0.4)] hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#9C0D0C]"
          >
            <span>View All Projects</span>
            <ArrowUpRight
              className="w-[18px] h-[18px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </m.div>
      </div>
    </section>
  );
}
