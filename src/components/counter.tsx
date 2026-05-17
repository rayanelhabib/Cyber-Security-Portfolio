"use client";

import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

export default function Counter({ from = 0, to }: { from?: number; to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView || !ref.current) return;

    const start = from;
    const end = to;
    const duration = 2000;
    const startTime = performance.now();
    let rafId: number;

    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(start + (end - start) * ease);

      if (ref.current) {
        ref.current.textContent = String(current);
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    }

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [isInView, from, to]);

  return <span ref={ref}>{from}</span>;
}
