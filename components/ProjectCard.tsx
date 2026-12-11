"use client";

import React from "react";
import { m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  visual: React.ReactNode;
  href?: string;
}

interface ProjectCardProps {
  project: ProjectItem;
  orderIndex: number;
  fullWidthOnMobile?: boolean;
}

export default function ProjectCard({
  project,
  orderIndex,
  fullWidthOnMobile = false,
}: ProjectCardProps) {
  const cardWidthClass = fullWidthOnMobile
    ? "w-full"
    : "w-[68vw] max-w-[265px] shrink-0 snap-start md:w-auto md:max-w-none md:shrink";

  const content = (
    <>
      {/* Large Rounded Preview Frame — hover animation scoped strictly to the image container */}
      <div className="group/image relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#E5E2DA] bg-white shadow-[0_6px_22px_rgba(0,0,0,0.04)] transition-all duration-300 hover:border-[#D5CFC2] hover:shadow-[0_14px_34px_rgba(139,9,11,0.08)]">
        <div className="w-full h-full transition-transform duration-500 ease-out group-hover/image:scale-[1.04]">
          {project.visual}
        </div>
      </div>

      {/* Minimal Editorial Copy Directly Below Preview */}
      <div className="mt-4 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[18px] lg:text-[19px] font-medium text-[#141414] tracking-[-0.015em] leading-snug transition-colors duration-200 group-hover/link:text-[#9C0D0C]">
            {project.title}
          </h3>
          <ArrowUpRight
            className="w-4 h-4 mt-1 shrink-0 text-[#9B968F] transition-all duration-200 group-hover/link:text-[#9C0D0C] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>

        <p className="mt-1.5 text-[13.5px] text-[#5C5852] leading-[1.58]">
          {project.description}
        </p>

        {/* Subtle Inline Category & Technologies */}
        <p className="mt-2.5 text-[11.5px] leading-relaxed text-[#78746E]">
          <span className="font-medium text-[#9E0D0B]">{project.category}</span>
          <span className="mx-1.5 text-[#C7C2B8]">·</span>
          <span>{project.technologies.join(", ")}</span>
        </p>
      </div>
    </>
  );

  return (
    <m.article
      initial={fullWidthOnMobile ? { opacity: 0, y: 16 } : { opacity: 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: fullWidthOnMobile ? 0.08 : "some" }}
      transition={{
        duration: 0.45,
        delay: orderIndex * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`flex flex-col ${cardWidthClass}`}
    >
      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link flex flex-col cursor-pointer"
        >
          {content}
        </a>
      ) : (
        content
      )}
    </m.article>
  );
}
