"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "work", href: "#work" },
  { label: "experience", href: "#experience" },
  { label: "about", href: "#about" },
  { label: "services", href: "#services" },
  { label: "contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${scrolled ? "w-[calc(100%-2.5rem)] max-w-4xl" : "w-[calc(100%-2.5rem)] max-w-5xl"}`}>
      <div className={`w-full flex items-center justify-between px-5 h-12 rounded-xl border transition-all duration-300 ${scrolled ? "bg-background/80 backdrop-blur-xl border-border shadow-lg shadow-primary/2" : "bg-background/40 backdrop-blur-sm border-transparent"}`}>
        <a href="#" className="text-sm font-mono tracking-tight text-foreground/80 hover:text-primary transition-colors duration-200">
          <span className="text-primary/50">[</span>rayan<span className="text-primary/50">]</span>
          <span className="terminal-cursor" />
        </a>

        <nav className="hidden md:flex items-center gap-5">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href}
              className="text-xs font-mono text-muted/50 hover:text-primary/80 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a href="#contact"
            className="px-3.5 py-1 text-xs font-mono font-medium border border-primary/20 text-primary/70 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200 rounded-lg"
          >
            connect
          </a>
        </nav>

        <button onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden w-8 h-8 flex items-center justify-center font-mono text-xs text-muted/50 hover:text-primary transition-colors duration-200"
          aria-label="Toggle menu"
        >
          {mobileOpen ? "x" : "="}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2 rounded-xl border border-border bg-background/90 backdrop-blur-xl overflow-hidden"
          >
            <nav className="flex flex-col px-5 py-3 gap-1">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href} onClick={() => setMobileOpen(false)}
                  className="text-sm font-mono text-muted/50 hover:text-primary/80 transition-colors duration-200 py-2"
                >
                  {link.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setMobileOpen(false)}
                className="mt-2 px-4 py-2 text-center text-sm font-mono font-medium border border-primary/20 text-primary/70 hover:bg-primary hover:text-primary-foreground transition-all duration-200 rounded-lg"
              >
                connect
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
