"use client";

import React, { useEffect, useState } from "react";
import { ReactLenis } from "lenis/react";
import { MotionConfig } from "framer-motion";
import "lenis/dist/lenis.css";

/**
 * Smooth Inertia Scrolling powered by Lenis paired with Framer Motion reduced-motion respect.
 * Honors user's `prefers-reduced-motion` preference across both Lenis and Framer Motion.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        options={{
          lerp: prefersReducedMotion ? 1 : 0.085,
          duration: prefersReducedMotion ? 0 : 1.15,
          smoothWheel: !prefersReducedMotion,
          wheelMultiplier: 0.95,
          touchMultiplier: 1.0,
          syncTouch: false,
          autoResize: true,
        }}
      >
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
