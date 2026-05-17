"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/skz-rayan23" },
  { label: "LinkedIn", href: "https://linkedin.com/in/rayan-elhabib" },
  { label: "Twitter", href: "https://twitter.com/skz_rayan23" },
  { label: "Email", href: "mailto:rayan@example.com" },
];

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const } },
};

export default function CTAFooter() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <section ref={ref} className="relative py-24 md:py-32" id="contact">
      <motion.div style={{ y, opacity: bgOpacity }} className="max-w-7xl mx-auto section-padding">
        <motion.div variants={container} initial="hidden" animate={isInView ? "visible" : "hidden"}
          className="relative card rounded-2xl p-8 md:p-14 text-center overflow-hidden"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-primary/[0.02] blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-lg mx-auto">
            <motion.span variants={item} className="font-mono text-xs text-muted/40 block mb-5">
              <span className="text-primary/50">$</span> ./connect
            </motion.span>

            <motion.h2 variants={item} className="text-3xl sm:text-4xl md:text-5xl font-display font-bold leading-tight tracking-tight mb-4">
              Let&apos;s build something
              <br />
              <span className="gradient-text">secure together</span>
            </motion.h2>

            <motion.p variants={item} className="text-muted/60 text-sm max-w-md mx-auto mb-8 font-mono">
              Have a project in mind, want to collaborate, or just want to chat about security and tech? I&apos;m always open to interesting conversations.
            </motion.p>

            <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
              <a href="mailto:rayan@example.com"
                className="px-6 py-2.5 bg-primary text-primary-foreground font-mono text-sm font-medium rounded-lg hover:bg-primary/90 transition-all duration-200 cursor-pointer"
              >
                say hello
              </a>
              <a href="https://github.com/skz-rayan23" target="_blank" rel="noopener noreferrer"
                className="px-6 py-2.5 border border-border hover:border-primary/30 rounded-lg text-sm font-mono font-medium text-muted hover:text-primary transition-all duration-200 cursor-pointer"
              >
                view github
              </a>
            </motion.div>

            <motion.div variants={item}>
              <form onSubmit={handleSubscribe} className="flex items-center gap-2 max-w-sm mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="flex-1 px-3.5 py-2.5 text-sm font-mono bg-background border border-border rounded-lg text-foreground/80 placeholder:text-muted/30 focus:outline-none focus:border-primary/40 transition-all duration-200"
                />
                <button type="submit"
                  className="px-4 py-2.5 bg-primary/10 text-primary/80 font-mono text-sm font-medium rounded-lg border border-primary/20 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200 cursor-pointer whitespace-nowrap"
                >
                  {subscribed ? "✓ subscribed" : "subscribe"}
                </button>
              </form>
              <p className="text-[10px] text-muted/30 font-mono mt-2">Get notified about new projects and security articles.</p>
            </motion.div>
          </div>
        </motion.div>

        <motion.div variants={container} initial="hidden" animate={isInView ? "visible" : "hidden"}
          className="mt-14 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-5">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}
                className="text-xs font-mono text-muted/40 hover:text-primary/60 transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                className="text-xs font-mono text-muted/40 hover:text-primary/60 transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : { opacity: 0 }} transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-6 pt-5 border-t border-primary/[0.04] flex flex-col md:flex-row items-center justify-between gap-2 text-[10px] text-muted/40 font-mono"
        >
          <p>&copy; 2026 Rayan El Habib</p>
          <p>built with Next.js, TypeScript, and Tailwind CSS</p>
        </motion.div>
      </motion.div>
    </section>
  );
}
