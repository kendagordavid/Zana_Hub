"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

type CountUpProps = {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
};

function format(value: number, suffix: string) {
  return `${Math.round(value).toLocaleString("en-KE")}${suffix}`;
}

/** Counts from zero to `to` the first time it scrolls into view. */
export function CountUp({ to, suffix = "", duration = 1.6, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView) return;
    if (reduceMotion) {
      node.textContent = format(to, suffix);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (value) => {
        node.textContent = format(value, suffix);
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, to, duration, suffix]);

  // Server-render the final value so it reads correctly without JS.
  return (
    <span ref={ref} className={className}>
      {format(to, suffix)}
    </span>
  );
}
