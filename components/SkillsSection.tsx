"use client";

import React, { useEffect, useRef } from "react";
import { m } from "framer-motion";
import {
  Css3Icon,
  ExpressJsIcon,
  FastApiIcon,
  GitHubIcon,
  GitIcon,
  Html5Icon,
  JavaScriptIcon,
  LangChainIcon,
  MernStackIcon,
  MongoDbIcon,
  NextJsIcon,
  NodeJsIcon,
  NumPyIcon,
  OpenCvIcon,
  PostgreSqlIcon,
  PyTorchIcon,
  PythonIcon,
  QdrantIcon,
  RagSystemsIcon,
  ReactIcon,
  RenderIcon,
  TailwindCssIcon,
  TypeScriptIcon,
  VercelIcon,
} from "./TechIcons";

interface SkillItem {
  name: string;
  icon: React.ReactNode;
}

interface SkillGroup {
  title: string;
  items: SkillItem[];
  speedPxPerSec: number;
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "SPECIALIZED",
    speedPxPerSec: 26,
    items: [
      { name: "MERN Stack", icon: <MernStackIcon className="w-7 h-7" /> },
      { name: "TypeScript", icon: <TypeScriptIcon className="w-7 h-7" /> },
      { name: "LangChain", icon: <LangChainIcon className="w-7 h-7" /> },
      { name: "RAG Systems", icon: <RagSystemsIcon className="w-7 h-7" /> },
      { name: "Qdrant", icon: <QdrantIcon className="w-7 h-7" /> },
      { name: "PyTorch", icon: <PyTorchIcon className="w-7 h-7" /> },
      { name: "OpenCV", icon: <OpenCvIcon className="w-7 h-7" /> },
      { name: "NumPy", icon: <NumPyIcon className="w-7 h-7" /> },
    ],
  },
  {
    title: "CORE STACK",
    speedPxPerSec: 32,
    items: [
      { name: "HTML5", icon: <Html5Icon className="w-7 h-7" /> },
      { name: "CSS3", icon: <Css3Icon className="w-7 h-7" /> },
      { name: "JavaScript", icon: <JavaScriptIcon className="w-7 h-7" /> },
      { name: "Tailwind CSS", icon: <TailwindCssIcon className="w-7 h-7" /> },
      { name: "React.js", icon: <ReactIcon className="w-7 h-7" /> },
      { name: "Next.js", icon: <NextJsIcon className="w-7 h-7" /> },
      { name: "Node.js", icon: <NodeJsIcon className="w-7 h-7" /> },
      { name: "Express.js", icon: <ExpressJsIcon className="w-7 h-7" /> },
      { name: "Python", icon: <PythonIcon className="w-7 h-7" /> },
      { name: "FastAPI", icon: <FastApiIcon className="w-7 h-7" /> },
      { name: "PostgreSQL", icon: <PostgreSqlIcon className="w-7 h-7" /> },
      { name: "MongoDB", icon: <MongoDbIcon className="w-7 h-7" /> },
      { name: "Git", icon: <GitIcon className="w-7 h-7" /> },
      { name: "GitHub", icon: <GitHubIcon className="w-7 h-7" /> },
      { name: "Vercel", icon: <VercelIcon className="w-7 h-7" /> },
      { name: "Render", icon: <RenderIcon className="w-7 h-7" /> },
    ],
  },
];

function SkillBadge({ item }: { item: SkillItem }) {
  return (
    <div className="group flex flex-col items-start gap-2.5 shrink-0 sm:shrink">
      <div className="w-7 h-7 flex items-center justify-start transition-transform duration-200 group-hover:-translate-y-0.5">
        {item.icon}
      </div>
      <span className="text-[11.5px] sm:text-[12px] font-normal text-[#56524C] tracking-[-0.005em] whitespace-nowrap transition-colors duration-200 group-hover:text-[#141414]">
        {item.name}
      </span>
    </div>
  );
}

function MobileSkillScroller({
  items,
  speedPxPerSec,
}: {
  items: SkillItem[];
  speedPxPerSec: number;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const mobileQuery = window.matchMedia("(max-width: 639px)");
    if (!mobileQuery.matches) return;

    let isVisible = false;
    let paused = false;
    let resumeTimer: number | undefined;
    let rafId = 0;
    let lastTime = performance.now();
    let carry = 0;
    let halfWidth = el.scrollWidth / 2;
    let currentOffset = el.scrollLeft;

    const startLoop = () => {
      if (rafId || !isVisible || paused || !mobileQuery.matches) return;
      lastTime = performance.now();
      currentOffset = el.scrollLeft;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const pauseAuto = () => {
      paused = true;
      stopLoop();
      if (resumeTimer !== undefined) window.clearTimeout(resumeTimer);
    };

    const scheduleResume = () => {
      if (resumeTimer !== undefined) window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        paused = false;
        startLoop();
      }, 1600);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!isVisible || paused || !mobileQuery.matches) return;

      const dt = Math.min(50, now - lastTime);
      lastTime = now;

      if (halfWidth > 0) {
        carry += (speedPxPerSec * dt) / 1000;
        const step = Math.floor(carry);
        if (step >= 1) {
          carry -= step;
          currentOffset += step;
          if (currentOffset >= halfWidth) {
            currentOffset -= halfWidth;
          }
          el.scrollLeft = currentOffset;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const resizeObserver = new ResizeObserver(() => {
      halfWidth = el.scrollWidth / 2;
    });
    resizeObserver.observe(el);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? false;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: "120px 0px" }
    );
    intersectionObserver.observe(el);

    const onMediaChange = () => {
      if (!mobileQuery.matches) stopLoop();
      else startLoop();
    };
    mobileQuery.addEventListener("change", onMediaChange);

    el.addEventListener("touchstart", pauseAuto, { passive: true });
    el.addEventListener("pointerdown", pauseAuto, { passive: true });
    el.addEventListener("touchend", scheduleResume, { passive: true });
    el.addEventListener("touchcancel", scheduleResume, { passive: true });
    el.addEventListener("pointerup", scheduleResume, { passive: true });

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      mobileQuery.removeEventListener("change", onMediaChange);
      if (resumeTimer !== undefined) window.clearTimeout(resumeTimer);
      el.removeEventListener("touchstart", pauseAuto);
      el.removeEventListener("pointerdown", pauseAuto);
      el.removeEventListener("touchend", scheduleResume);
      el.removeEventListener("touchcancel", scheduleResume);
      el.removeEventListener("pointerup", scheduleResume);
    };
  }, [speedPxPerSec]);

  return (
    <div className="relative sm:hidden">
      <div
        ref={scrollerRef}
        className="flex flex-nowrap items-start gap-7 overflow-x-auto [touch-action:pan-x_pan-y] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {[...items, ...items].map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            aria-hidden={idx >= items.length ? true : undefined}
          >
            <SkillBadge item={item} />
          </div>
        ))}
      </div>

      {/* Soft Right-Edge Cream Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#F9F8F4] via-[#F9F8F4]/75 to-transparent"
      />
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="cv-auto w-full bg-[#F9F8F4] py-12 sm:py-16 lg:py-20 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1140px] mx-auto space-y-14 sm:space-y-16 lg:space-y-[72px]">
        {SKILL_GROUPS.map((group) => (
          <div key={group.title}>
            {/* Minimal Eyebrow Header */}
            <m.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 mb-7 sm:mb-8"
            >
              <span className="w-5 h-px bg-[#D5D0C5]" aria-hidden="true" />
              <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8E8980]">
                {group.title}
              </h2>
            </m.div>

            {/* Mobile: Gentle Auto-Gliding + User-Swipeable Row */}
            <MobileSkillScroller
              items={group.items}
              speedPxPerSec={group.speedPxPerSec}
            />

            {/* Tablet 4-Col / Desktop 8-Col Grid */}
            <m.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="hidden sm:grid sm:grid-cols-4 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-8"
            >
              {group.items.map((item) => (
                <SkillBadge key={item.name} item={item} />
              ))}
            </m.div>
          </div>
        ))}
      </div>
    </section>
  );
}
