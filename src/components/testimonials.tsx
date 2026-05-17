"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "They didn't just design a website — they reimagined our entire digital presence. The results speak for themselves.",
    author: "Sarah Chen",
    role: "CEO, Luminary Technologies",
  },
  {
    quote: "Working with this team felt less like a vendor relationship and more like a true creative partnership.",
    author: "Marcus Adeyemi",
    role: "Founder, Aether Labs",
  },
  {
    quote: "The attention to detail is remarkable. Every micro-interaction, every transition — it all serves the experience.",
    author: "Elena Vasquez",
    role: "Product Director, Nexus Inc.",
  },
  {
    quote: "They pushed us to think bigger. The result was not just a better product, but a better understanding of our users.",
    author: "James Park",
    role: "CTO, Void Commerce",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.015] to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto section-padding mb-16">
        <span className="cyber-tag mb-4">
          /var/log/reputation
        </span>
        <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight tracking-tight">
          <span className="text-primary/70">$</span> tail
          <span className="text-primary/50"> -f </span>
          <span className="text-foreground/90">/var/log/testimonials</span>
        </h2>
      </div>

      <div className="relative">
        <div className="flex gap-6 px-6 md:px-12 lg:px-24 overflow-x-auto pb-8 scrollbar-hide">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.author} testimonial={t} index={i} />
          ))}
        </div>

        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent pointer-events-none z-10" />
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: { quote: string; author: string; role: string };
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className="flex-shrink-0 w-[85vw] md:w-[420px] p-8 md:p-10 bento-card hud-corner hud-scan-line overflow-hidden"
    >
      <div className="flex items-center gap-2 mb-4 font-mono text-[10px] text-muted/30">
        <span className="text-primary/50">{">"}</span>
        <span>entry_{String(index + 1).padStart(4, "0")}</span>
        <span className="text-muted/20">|</span>
        <span className="text-accent-secondary/60">verified</span>
      </div>
      <div className="border-l border-primary/20 pl-4">
        <p className="text-sm md:text-base font-body leading-relaxed text-foreground/80 mb-6">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>
      <div className="flex items-center gap-3 border-t border-primary/10 pt-4 mt-4">
        <div className="w-8 h-8 border border-primary/30 flex items-center justify-center bg-primary/[0.03]">
          <span className="font-mono text-[10px] text-primary/60">{testimonial.author.charAt(0)}</span>
        </div>
        <div>
          <div className="font-mono text-xs text-foreground/70">{testimonial.author}</div>
          <div className="text-muted/50 text-[10px] font-mono mt-0.5">{testimonial.role}</div>
        </div>
      </div>
    </motion.div>
  );
}
