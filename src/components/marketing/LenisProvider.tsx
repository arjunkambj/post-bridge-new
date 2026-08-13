"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

function easeOutExpo(t: number) {
  return t === 1 ? 1 : 1 - 2 ** (-10 * t);
}

export default function LenisProvider({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return children;

  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        anchors: true,
        duration: 1.2,
        easing: easeOutExpo,
        smoothWheel: true,
        gestureOrientation: "vertical",
        touchMultiplier: 1.1,
      }}
    >
      {children}
    </ReactLenis>
  );
}
