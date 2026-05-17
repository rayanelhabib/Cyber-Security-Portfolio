"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

const steps = [
  {
    step: "01",
    title: "Reconnaissance",
    description: "Deep analysis of requirements, threat modeling, and system architecture review before any code is written.",
    cmd: "nmap -sV -sC target.app",
  },
  {
    step: "02",
    title: "Weaponization",
    description: "Crafting the tech stack, designing secure architecture, and preparing development environments.",
    cmd: "docker compose up -d --build",
  },
  {
    step: "03",
    title: "Exploitation",
    description: "Aggressive development sprints implementing features, APIs, and security controls in parallel.",
    cmd: "git push origin main --force",
  },
  {
    step: "04",
    title: "Hardening",
    description: "Code review, penetration testing, performance optimization, and security audit before deployment.",
    cmd: "npm run audit -- --severity=high",
  },
  {
    step: "05",
    title: "C2 & Monitor",
    description: "Deploy to production with monitoring, incident response, and continuous improvement pipelines.",
    cmd: "kubectl apply -f production.yml",
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden" id="process">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.015] to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto section-padding">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-20"
        >
          <motion.span variants={fadeUp} className="cyber-tag mb-4">
            operations
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight tracking-tight"
          >
            <span className="text-primary/70">$</span> killchain
            <span className="text-primary/50"> --steps</span>
          </motion.h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-primary/10 to-transparent hidden md:block" />

          {steps.map((step, index) => (
            <ProcessStep key={step.step} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessStep({
  step,
  index,
}: {
  step: { step: string; title: string; description: string; cmd: string };
  index: number;
}) {
  const stepRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stepRef, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={stepRef}
      initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
      transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative flex flex-col md:flex-row gap-6 md:gap-12 pb-16 last:pb-0"
    >
      <div className="hidden md:flex items-start pt-1">
        <div className="w-14 h-14 border border-primary/30 bg-background flex items-center justify-center font-mono text-xs text-primary/80 relative z-10 bg-gradient-to-br from-primary/[0.03] to-transparent">
          {step.step}
        </div>
      </div>

      <div className="flex-1 bento-card hud-corner hud-scan-line p-8 md:p-10 overflow-hidden">
        <div className="flex items-center gap-3 mb-4">
          <span className="md:hidden font-mono text-xs text-primary/60">[{step.step}]</span>
          <span className="h-px flex-1 bg-primary/10 hidden md:block" />
        </div>
        <div className="hud-screen p-3 mb-4 max-w-md">
          <div className="font-mono text-xs text-muted/40">
            <span className="text-primary/60">$</span> {step.cmd}
          </div>
        </div>
        <h3 className="text-xl md:text-2xl font-display font-bold tracking-tight mb-3 text-foreground/90">
          {step.title}
        </h3>
        <p className="text-muted/70 text-sm font-body leading-relaxed">{step.description}</p>
        <div className="mt-6 hud-progress max-w-[40%]">
          <div className="hud-progress-fill" style={{ width: `${(index + 1) * 20}%` }} />
        </div>
      </div>
    </motion.div>
  );
}
