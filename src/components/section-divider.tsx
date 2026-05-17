"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function SectionDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  const scaleX = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.2, 1, 1, 0.2]);

  return (
    <div ref={ref} className="relative h-24 flex items-center justify-center">
      <motion.div
        style={{ scaleX, opacity }}
        className="w-full max-w-4xl h-px bg-linear-to-r from-transparent via-accent/30 to-transparent"
      />
      <motion.div
        style={{ opacity }}
        className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 border border-accent/40"
      />
    </div>
  );
}
