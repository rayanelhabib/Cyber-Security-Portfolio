"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap, useGSAP } from "@/lib/gsap-setup";
import ThreeScene from "./three-scene";

const taglines = [
  "full-stack engineer. cybersecurity specialist.",
  "building secure, performant, elegant systems.",
  "turning complex problems into simple solutions.",
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [typing, setTyping] = useState(true);
  const [currentLine, setCurrentLine] = useState(0);
  const [text, setText] = useState("");

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useGSAP(() => {
    const chars = headingRef.current?.querySelectorAll(".hero-char");
    if (!chars?.length) return;
    gsap.fromTo(chars,
      { y: 50, opacity: 0, rotationX: -30 },
      { y: 0, opacity: 1, rotationX: 0, duration: 0.6, stagger: 0.03, ease: "back.out(1.2)", delay: 0.2 }
    );
  }, { scope: ref });

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>, timeout: ReturnType<typeof setTimeout>;
    const typeLine = () => {
      const line = taglines[currentLine];
      let idx = 0;
      setText(""); setTyping(true);
      interval = setInterval(() => {
        idx++;
        setText(line.slice(0, idx));
        if (idx >= line.length) {
          clearInterval(interval);
          setTyping(false);
          timeout = setTimeout(() => setCurrentLine((p) => (p + 1) % taglines.length), 3000);
        }
      }, 20);
    };
    typeLine();
    return () => { clearInterval(interval); clearTimeout(timeout); };
  }, [currentLine]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.05)_0%,transparent_60%)]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-125 h-125 rounded-full bg-primary/1.5 blur-3xl" />
      </div>

      <ThreeScene />

      <motion.div style={{ y, opacity }} className="relative z-10 w-full">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
              <span className="tag mb-5 inline-flex">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-secondary animate-pulse" />
                available for work
              </span>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.15 }} className="mt-6">
              <h1 ref={headingRef} className="text-5xl sm:text-6xl md:text-8xl lg:text-[8rem] font-display font-bold leading-none tracking-tight">
                <span className="text-foreground">
                  {"Rayan".split("").map((char, i) => (
                    <span key={i} className="hero-char inline-block" style={{ perspective: "800px" }}>{char}</span>
                  ))}
                </span>
                <br />
                <span className="gradient-text">
                  {"El Habib".split("").map((char, i) => (
                    <span key={i} className="hero-char inline-block" style={{ perspective: "800px" }}>{char}</span>
                  ))}
                </span>
              </h1>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.25 }} className="mt-5 mb-10">
              <div className="font-mono text-sm md:text-base text-muted/60">
                <span className="text-accent-secondary">guest</span>
                <span className="text-muted/30">@</span>
                <span className="text-primary">portfolio</span>
                <span className="text-muted/30">:~$ </span>
                <span className="text-foreground/80">{text}</span>
                {typing && <span className="terminal-cursor" />}
                {!typing && (
                  <motion.span className="terminal-cursor" animate={{ opacity: [1, 0] }} transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }} />
                )}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.35 }}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4"
            >
              <a href="#work"
                className="px-6 py-3 bg-primary text-primary-foreground text-sm font-mono font-medium rounded-lg border border-primary hover:bg-transparent hover:text-primary hover:shadow-lg hover:shadow-primary/10 transition-all duration-200 cursor-pointer"
              >
                view projects
              </a>
              <a href="#contact"
                className="px-6 py-3 rounded-lg border border-border hover:border-primary/30 text-sm font-mono font-medium text-muted hover:text-primary transition-all duration-200 cursor-pointer"
              >
                get in touch
              </a>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.5 }}
              className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-lg"
            >
              {[
                { v: "15+", l: "projects", c: "text-primary" },
                { v: "4 yrs", l: "experience", c: "text-accent-secondary" },
                { v: "20+", l: "technologies", c: "text-primary" },
                { v: "10+", l: "open source", c: "text-accent-secondary" },
              ].map((m) => (
                <div key={m.l} className="border-l border-primary/10 pl-3">
                  <div className={`text-lg md:text-xl font-mono font-bold ${m.c}`}>{m.v}</div>
                  <div className="text-[10px] font-mono text-muted/40 uppercase tracking-wider">{m.l}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2 text-muted/20">
          <span className="text-[9px] font-mono tracking-widest uppercase">scroll</span>
          <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
            <svg className="w-3 h-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 6l4 4 4-4" />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
