"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  VINAYAK_SCRIPT_PATH,
  VINAYAK_SCRIPT_VIEWBOX,
  VINAYAK_STROKE_MASKS,
} from "./VinayakSignatureData";

declare global {
  interface Window {
    __vinayakIntroPlayed?: boolean;
  }
}

const MASK_ID = "vinayak-signature-mask";

export default function IntroAnimation() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const completedRef = useRef(false);

  useEffect(() => {
    if (window.__vinayakIntroPlayed) {
      document.documentElement.dataset.introSkip = "1";
      const unmountTimer = window.setTimeout(() => setVisible(false), 0);
      return () => window.clearTimeout(unmountTimer);
    }

    let prefersReduced = false;
    try {
      prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      // Ignore matchMedia errors
    }

    const holdDelayMs = prefersReduced ? 400 : 2500;
    const reducedTimer = prefersReduced
      ? window.setTimeout(() => setReducedMotion(true), 0)
      : undefined;

    // Sequence matching reference: ~2.08s Parisienne handwriting + 420ms hold -> smooth float-up & fade reveal
    const exitTimer = window.setTimeout(() => {
      window.__vinayakIntroPlayed = true;
      setExiting(true);
    }, holdDelayMs);

    return () => {
      if (reducedTimer !== undefined) window.clearTimeout(reducedTimer);
      window.clearTimeout(exitTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      id="vinayak-intro-overlay"
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={exiting ? { opacity: 0 } : { opacity: 1 }}
      transition={{
        duration: reducedMotion ? 0.25 : 0.95,
        delay: exiting && !reducedMotion ? 0.15 : 0,
        ease: [0.4, 0, 0.2, 1],
      }}
      onAnimationComplete={() => {
        if (exiting && !completedRef.current) {
          completedRef.current = true;
          window.__vinayakIntroPlayed = true;
          document.documentElement.dataset.introSkip = "1";
          setVisible(false);
        }
      }}
      className="fixed inset-0 z-[9999] w-screen h-[100dvh] bg-[#FAF8F5] flex items-center justify-center px-4 select-none touch-none overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 1, y: 0, scale: 1 }}
        animate={
          exiting
            ? { opacity: 0, y: reducedMotion ? 0 : -8, scale: reducedMotion ? 1 : 0.99 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{
          duration: reducedMotion ? 0.2 : 0.65,
          ease: [0.4, 0, 0.2, 1],
        }}
        className="flex items-center justify-center"
      >
        <svg
          viewBox={VINAYAK_SCRIPT_VIEWBOX}
          className="w-[270px] sm:w-[400px] md:w-[490px] lg:w-[560px] h-auto overflow-visible"
          role="img"
          aria-label="The Vinayak"
        >
          {!reducedMotion && (
            <defs>
              <mask
                id={MASK_ID}
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="780"
                height="198"
              >
                <rect x="0" y="0" width="780" height="198" fill="#000000" />
                {VINAYAK_STROKE_MASKS.map((stroke) => (
                  <motion.path
                    key={stroke.id}
                    d={stroke.d}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth={stroke.strokeWidth}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                      pathLength: {
                        delay: stroke.delay,
                        duration: stroke.duration,
                        ease: [0.37, 0, 0.23, 1],
                      },
                      opacity: {
                        delay: stroke.delay,
                        duration: 0.02,
                      },
                    }}
                  />
                ))}
              </mask>
            </defs>
          )}

          <path
            d={VINAYAK_SCRIPT_PATH}
            fill="#9C0D0C"
            mask={reducedMotion ? undefined : `url(#${MASK_ID})`}
          />
        </svg>
      </motion.div>
    </motion.div>
  );
}
