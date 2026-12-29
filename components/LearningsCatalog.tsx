"use client";

import React, { useState } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  LEARNING_ARTICLES,
  LEARNING_CATEGORIES,
  type LearningCategory,
} from "./learningsData";

export default function LearningsCatalog() {
  const [selectedCategory, setSelectedCategory] =
    useState<LearningCategory>("All");

  const filteredArticles =
    selectedCategory === "All"
      ? LEARNING_ARTICLES
      : LEARNING_ARTICLES.filter((item) => item.category === selectedCategory);

  return (
    <section
      className="w-full bg-[#FAF8F5] pt-14 sm:pt-16 pb-14 sm:pb-20 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1180px] mx-auto">
        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter learnings by topic"
          className="flex flex-wrap gap-2 mb-8"
        >
          {LEARNING_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1 rounded-full text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.14em] border transition-colors duration-200 cursor-pointer ${
                  active
                    ? "bg-[#141414] text-white border-[#141414]"
                    : "bg-transparent text-[#5C5852] border-[#E5E2DA] hover:border-[#B8B2A6] hover:text-[#141414]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 3-Column Editorial Learning Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8 sm:gap-y-10">
          {filteredArticles.map((article, idx) => (
            <m.article
              key={article.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                href={`/learnings/${article.slug}`}
                className="group flex flex-col cursor-pointer"
              >
                {/* 2:1 Cover Visual */}
                <div className="relative aspect-[2/1] w-full rounded-lg border border-[#E5E2DA] group-hover:border-[#D5CFC2] bg-white overflow-hidden transition-all duration-300 shadow-[0_3px_14px_rgba(0,0,0,0.03)] group-hover:shadow-[0_12px_28px_rgba(139,9,11,0.07)] mb-3.5">
                  <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                    {article.cover}
                  </div>
                </div>

                {/* Metadata Row */}
                <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em] text-[#9A958C] mb-1.5">
                  <span>{article.publishedLabel}</span>
                  <span>{article.readTime}</span>
                </div>

                {/* Headline + Arrow */}
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-[16.5px] lg:text-[17.5px] font-medium text-[#141414] group-hover:text-[#9C0D0C] tracking-[-0.015em] leading-[1.32] transition-colors duration-200">
                    {article.title}
                  </h2>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 mt-1 shrink-0 text-[#9B968F] group-hover:text-[#9C0D0C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                    aria-hidden="true"
                  />
                </div>

                {/* Summary */}
                <p className="mt-1.5 text-[13px] text-[#5C5852] leading-[1.58] line-clamp-3">
                  {article.summary}
                </p>

                {/* Category Pill */}
                <div className="mt-3">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F1EFE9] border border-[#E5E2DA] text-[#5C5852] text-[10px] font-medium uppercase tracking-[0.14em]">
                    {article.category}
                  </span>
                </div>
              </Link>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
}
