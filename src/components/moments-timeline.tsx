"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import FloatingShapes from "./floating-shapes";

const moments = [
  { year: "2020", label: "Founded", desc: "Started the journey with a bold vision to reshape digital experiences." },
  { year: "2022", label: "First Major Client", desc: "Partnered with a Fortune 500 company to redesign their entire ecosystem." },
  { year: "2023", label: "Award Win", desc: "Recognized for design excellence at the International Design Awards." },
  { year: "2024", label: "Team Growth", desc: "Expanded to a team of 12 world-class creatives and engineers." },
  { year: "2025", label: "Global Reach", desc: "Projects delivered across 12 countries on 3 continents." },
  { year: "2026", label: "New Chapter", desc: "Pushing boundaries further than ever with cutting-edge technology." },
];

export default function MomentsTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <FloatingShapes />

      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-16"
        >
          <motion.span variants={fadeUp} className="cyber-tag mb-4">
            /var/log/history
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight tracking-tight"
          >
            <span className="text-primary/70">$</span> journalctl
            <span className="text-primary/50"> --since=2020</span>
          </motion.h2>
        </motion.div>

        <div className="relative">
          <TimelineLine />

          {moments.map((moment, i) => (
            <TimelineItem key={moment.year} moment={moment} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-px overflow-hidden">
      <motion.div
        style={{ scaleY, originY: 0 }}
        className="w-full h-full bg-gradient-to-b from-primary via-accent-secondary to-primary"
      />
    </div>
  );
}

function TimelineItem({
  moment,
  index,
}: {
  moment: { year: string; label: string; desc: string };
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const x = useTransform(scrollYProgress, [0, 0.5], [index % 2 === 0 ? -40 : 40, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.85, 1]);

  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      style={{ opacity, x, scale }}
      className="relative flex flex-col md:flex-row items-start pb-16 last:pb-0"
    >
      <div className={`hidden md:block w-1/2 ${isLeft ? "pr-14 text-right" : "pl-14 order-2"}`}>
        <div className="bento-card hud-corner hud-scan-line p-6 md:p-8 overflow-hidden group">
          <div className="font-mono text-[10px] text-muted/40 mb-2">
            <span className="text-primary/60">[</span>{moment.year}<span className="text-primary/60">]</span>
          </div>
          <h3 className="text-lg md:text-xl font-display font-bold tracking-tight mb-3 text-foreground/90 group-hover:text-primary transition-colors duration-300">
            {moment.label}
          </h3>
          <p className="text-muted/70 text-sm font-body leading-relaxed">{moment.desc}</p>
          <div className="mt-4 hud-progress max-w-[60%]">
            <div className="hud-progress-fill" style={{ width: `${((index + 1) / 6) * 100}%` }} />
          </div>
        </div>
      </div>

      <div className="hidden md:flex items-center justify-center absolute left-1/2 -translate-x-1/2 z-10">
        <div className="w-3 h-3 border border-primary/50 bg-background rotate-45 group-hover:border-primary group-hover:bg-primary/20 transition-all duration-300" />
      </div>

      <div className="w-full md:hidden bento-card hud-corner hud-scan-line p-6 overflow-hidden group">
        <div className="font-mono text-[10px] text-muted/40 mb-2">
          <span className="text-primary/60">[</span>{moment.year}<span className="text-primary/60">]</span>
        </div>
        <h3 className="text-lg font-display font-bold tracking-tight mb-2 text-foreground/90 group-hover:text-primary transition-colors duration-300">{moment.label}</h3>
        <p className="text-muted/70 text-sm font-body leading-relaxed">{moment.desc}</p>
      </div>

      <div className="hidden md:block w-1/2" />
    </motion.div>
  );
}
