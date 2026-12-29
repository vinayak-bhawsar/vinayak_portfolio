"use client";

import Image from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type SubpageHeroProps = {
  eyebrow: string;
  title: string;
  emphasis: string;
};

export default function SubpageHero({ eyebrow, title, emphasis }: SubpageHeroProps) {
  return (
    <section
      aria-label={eyebrow}
      className="relative z-10 flex min-h-[500px] flex-col items-center overflow-hidden rounded-b-[38px] px-5 pb-16 pt-[142px] text-center text-white sm:min-h-[535px] sm:rounded-b-[40px] sm:pt-[154px]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 58% 82% at 50% 48%, rgba(203, 28, 12, 0.72) 0%, rgba(162, 14, 11, 0.16) 74%), linear-gradient(112deg, #780909 0%, #A40E0B 48%, #730909 100%)",
      }}
    >
      <m.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="relative h-[104px] w-[104px] overflow-hidden rounded-full border-2 border-white/85 bg-[#650707] shadow-[0_8px_24px_rgba(0,0,0,0.28)] sm:h-[120px] sm:w-[120px]">
          <Image
            src="/vinayak-portrait-v3.webp"
            alt="Vinayak Bhawsar"
            fill
            unoptimized
            className="object-cover object-top"
          />
        </div>
        <p className="mt-7 text-[11px] font-medium uppercase tracking-[0.24em] text-white/70">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-[850px] text-[37px] font-medium leading-[1.12] tracking-[-0.035em] sm:text-[52px] lg:text-[60px]">
          <span className="text-white/75">{title}</span>
          <br />
          <span>{emphasis}</span>
        </h1>
        <Link
          href="/contact"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13px] font-medium text-[#9C0D0C] shadow-[0_8px_24px_rgba(0,0,0,0.16)] transition-transform hover:-translate-y-0.5 hover:bg-[#FFF9F6]"
        >
          Contact Me
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </m.div>
    </section>
  );
}
