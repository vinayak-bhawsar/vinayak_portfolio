"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { cancelFrame, frame } from "framer-motion";

/**
 * Integrates Lenis smooth scrolling synchronized with Framer Motion's RAF loop,
 * delivering smooth inertia across desktop wheel and mobile touch devices while
 * allowing nested horizontal carousels to swipe naturally.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    if (prefersReducedMotion.matches) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.085,
      touchInertiaExponent: 1.55,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
      gestureOrientation: "vertical",
      allowNestedScroll: true,
      autoToggle: true,
      anchors: {
        offset: -72,
      },
    });

    function update({ timestamp }: { timestamp: number }) {
      lenis.raf(timestamp);
    }

    frame.update(update, true);

    return () => {
      cancelFrame(update);
      lenis.destroy();
    };
  }, []);

  return null;
}
