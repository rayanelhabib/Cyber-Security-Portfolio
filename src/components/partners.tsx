"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

const partners = [
  "Google", "Ralph Lauren", "Monster", "Hilton",
  "Tumi", "PlayStation", "Uber", "Quadrant",
];

export default function Partners() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 border-y border-primary/10">
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.span
            variants={fadeUp}
            className="cyber-tag inline-flex mb-10 mx-auto w-fit"
          >
            trusted network
          </motion.span>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16">
            {partners.map((partner) => (
              <motion.div
                key={partner}
                variants={fadeUp}
                className="flex items-center justify-center h-16 group"
              >
                <span className="text-lg md:text-xl font-mono font-bold text-muted/20 hover:text-primary/50 transition-colors duration-300 cursor-default tracking-tight">
                  &lt;{partner.toLowerCase()}/&gt;
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
