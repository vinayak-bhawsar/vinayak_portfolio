import React, { Suspense } from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import MotionProvider from "@/components/MotionProvider";
import SmoothScroll from "@/components/SmoothScroll";
import IntroAnimation from "@/components/IntroAnimation";
import DeferredAssistant from "@/components/DeferredAssistant";
import RouteTransitionLoader from "@/components/RouteTransitionLoader";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const oswald = localFont({
  src: "./fonts/oswald-latin.woff2",
  weight: "500 700",
  variable: "--font-oswald",
  display: "swap",
});

const playfairItalic = localFont({
  src: "./fonts/playfair-italic.woff2",
  weight: "400 600",
  style: "italic",
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vinayak Bhawsar | Full-Stack Developer & AI Solutions",
  description:
    "Building Modern Web Applications & AI-Powered Solutions using Python, FastAPI, React.js, Next.js and RAG.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const prePaintIntroCheck = `(function(){try{if(window.__vinayakIntroPlayed||sessionStorage.getItem("vinayakIntroPlayed")==="1"){document.documentElement.dataset.introSkip="1";}}catch(e){}})();`;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${oswald.variable} ${playfairItalic.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: prePaintIntroCheck }} />
      </head>
      <body className="min-h-full flex flex-col bg-[#F9F8F4] text-[#111111] font-sans selection:bg-[#8B090B] selection:text-white">
        <SmoothScroll />
        <MotionProvider>
          <IntroAnimation />
          <Suspense fallback={null}>
            <RouteTransitionLoader />
          </Suspense>
          {children}
          <DeferredAssistant />
        </MotionProvider>
      </body>
    </html>
  );
}
