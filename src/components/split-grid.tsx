"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

export default function SplitGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,255,65,0.03)_0%,_transparent_50%)] pointer-events-none" />

      <motion.div style={{ y }} className="max-w-7xl mx-auto section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:divide-x md:divide-primary/10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="py-12 md:pr-16"
          >
            <span className="font-mono text-xs text-muted/40 mb-2 block">
              <span className="text-primary/60">$</span> cat ./disciplines/offense
            </span>
            <h3 className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-6 text-foreground/90">
              <span className="text-primary/80">Offensive</span> Security
            </h3>
            <p className="text-muted/70 text-sm font-body leading-relaxed max-w-md border-l border-primary/20 pl-4">
              Penetration testing, vulnerability research, and exploit development.
              Breaking systems to make them unbreakable.
            </p>
            <div className="mt-8 flex items-center gap-2 text-xs text-muted/50 font-mono">
              <span className="text-primary/50">{">"}</span> 200+ CVEs analyzed
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="py-12 md:pl-16"
          >
            <span className="font-mono text-xs text-muted/40 mb-2 block">
              <span className="text-accent-secondary/60">$</span> cat ./disciplines/defense
            </span>
            <h3 className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-6 text-foreground/90">
              <span className="text-accent-secondary/80">Defensive</span> Engineering
            </h3>
            <p className="text-muted/70 text-sm font-body leading-relaxed max-w-md border-l border-accent-secondary/20 pl-4">
              Secure architecture, identity management, and incident response.
              Building fortresses that withstand any attack.
            </p>
            <div className="mt-8 flex items-center gap-2 text-xs text-muted/50 font-mono">
              <span className="text-accent-secondary/50">{">"}</span> 99.9% threat detection rate
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
