import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronLeft } from "lucide-react";
import Header from "@/components/Header";
import ContactNote from "@/components/ContactNote";
import Footer from "@/components/Footer";
import { LEARNING_ARTICLES } from "@/components/learningsData";

export function generateStaticParams() {
  return LEARNING_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = LEARNING_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found | Vinayak Bhawsar" };
  return {
    title: `${article.title} | Vinayak Bhawsar`,
    description: article.summary,
  };
}

export default async function LearningDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = LEARNING_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const recommendedArticles = LEARNING_ARTICLES.filter(
    (item) => item.slug !== article.slug
  ).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Header showBanner={false} />
      <main className="flex-1">
        <div className="w-full bg-[#FAF8F5] pt-20 sm:pt-24 pb-14 sm:pb-20 px-5 sm:px-8 lg:px-12">
          <div className="max-w-[1120px] mx-auto">
            {/* Top Back Link */}
            <Link
              href="/learnings"
              className="inline-flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#78746E] hover:text-[#141414] transition-colors mb-5"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Articles</span>
            </Link>

            {/* 2-Column Reference Layout: Main Article + Sticky Recommended Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] xl:grid-cols-[1fr_300px] gap-10 lg:gap-11 xl:gap-12 items-start">
              {/* Left Main Article Column */}
              <article className="min-w-0">
                {/* Featured Cover Visual */}
                <div className="aspect-[2/1] w-full rounded-lg border border-[#E5E2DA] bg-white overflow-hidden shadow-[0_4px_18px_rgba(0,0,0,0.03)]">
                  {article.cover}
                </div>

                {/* Bold Article Title */}
                <h1 className="mt-6 text-[25px] sm:text-[31px] lg:text-[35px] font-semibold tracking-[-0.025em] leading-[1.16] text-[#141414]">
                  {article.title}
                </h1>

                {/* Editorial Subtitle */}
                <p className="mt-3 text-[15px] sm:text-[16px] font-normal text-[#6D6A65] leading-[1.58]">
                  {article.summary}
                </p>

                {/* Author Byline with Vinayak Circular Avatar */}
                <div className="mt-5 pb-6 border-b border-[#E6E3DC] flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#E5E2DA] bg-[#F1EFE9] shrink-0">
                    <Image
                      src="/vinayak-avatar.webp"
                      alt="Vinayak Bhawsar"
                      width={40}
                      height={40}
                      unoptimized
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[13.5px] font-medium text-[#141414] leading-snug">
                      Vinayak Bhawsar
                    </span>
                    <span className="text-[12px] text-[#8E8980] leading-snug mt-0.5">
                      {article.publishedLabel} &bull; {article.readTime}
                    </span>
                  </div>
                </div>

                {/* Structured Technical Article Content */}
                <div className="mt-7 space-y-7">
                  {article.sections.map((section) => (
                    <section key={section.heading}>
                      <h2 className="text-[18px] sm:text-[20px] font-medium text-[#141414] tracking-[-0.015em]">
                        {section.heading}
                      </h2>
                      <p className="mt-2 text-[14.5px] sm:text-[15px] text-[#3F3D39] leading-[1.72]">
                        {section.body}
                      </p>
                      {section.bullets && (
                        <ul className="mt-3.5 space-y-2">
                          {section.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-[14px] text-[#5C5852] leading-[1.65]"
                            >
                              <span
                                className="w-2.5 h-px bg-[#9C0D0C] shrink-0 mt-[11px]"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  ))}
                </div>

                {/* Official Reference Link Footer */}
                <div className="mt-9 pt-5 border-t border-[#E6E3DC] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#8E8980]">
                    Recommended Official Resource
                  </span>
                  <a
                    href={article.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[#9C0D0C] hover:text-[#7A0908] transition-colors"
                  >
                    <span>{article.sourceLabel}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>

              {/* Right Sticky Recommended Sidebar (Desktop Only) */}
              <aside
                aria-label="Recommended readings"
                className="hidden lg:block lg:sticky lg:top-24"
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="w-4 h-px bg-[#D5D0C5]" aria-hidden="true" />
                  <h2 className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#8E8980]">
                    Recommended
                  </h2>
                </div>

                <div className="space-y-6">
                  {recommendedArticles.map((rec) => (
                    <Link
                      key={rec.slug}
                      href={`/learnings/${rec.slug}`}
                      className="group flex flex-col cursor-pointer"
                    >
                      <div className="relative aspect-[2/1] w-full rounded-md border border-[#E5E2DA] group-hover:border-[#D5CFC2] bg-white overflow-hidden transition-colors duration-300 mb-2.5">
                        <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                          {rec.cover}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 text-[9.5px] uppercase tracking-[0.16em] text-[#9A958C] mb-1">
                        <span>{rec.category}</span>
                        <span>{rec.readTime}</span>
                      </div>

                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[14.5px] font-medium text-[#141414] group-hover:text-[#9C0D0C] leading-snug transition-colors duration-200">
                          {rec.title}
                        </h3>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#9B968F] group-hover:text-[#9C0D0C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-1 text-[12px] text-[#6D6A65] leading-relaxed line-clamp-2">
                        {rec.summary}
                      </p>
                    </Link>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </div>
        <ContactNote />
      </main>
      <Footer />
    </div>
  );
}
