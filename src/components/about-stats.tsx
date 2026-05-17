"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { gsap, useGSAP } from "@/lib/gsap-setup";

const skills = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { category: "Backend", items: ["Node.js", "Go", "Python", "PostgreSQL"] },
  { category: "Security", items: ["Penetration Testing", "Cryptography", "Network Security", "WebAuthn"] },
  { category: "DevOps", items: ["Docker", "CI/CD", "Linux", "Cloud"] },
];

const stats = [
  { value: 15, suffix: "+", label: "Projects Delivered" },
  { value: 4, suffix: " yrs", label: "Experience" },
  { value: 10, suffix: "+", label: "Open Source Repos" },
  { value: 3, suffix: "x", label: "CTF Competitions" },
];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const } },
};

export default function AboutStats() {
  const ref = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);

  useGSAP(() => {
    const bars = counterRef.current?.querySelectorAll(".stat-progress");
    if (!bars?.length) return;
    gsap.fromTo(bars, { width: 0 }, {
      width: () => `${65 + Math.random() * 35}%`,
      duration: 1.2, ease: "power3.out", stagger: 0.1,
      scrollTrigger: { trigger: counterRef.current, start: "top 85%", toggleActions: "play none none none" },
    });

    const counters = counterRef.current?.querySelectorAll(".stat-number");
    if (!counters?.length) return;
    counters.forEach((counter, i) => {
      const target = stats[i]?.value ?? 0;
      gsap.fromTo(counter, { textContent: 0 }, {
        textContent: target, duration: 1.8, ease: "power3.out", snap: { textContent: 1 },
        scrollTrigger: { trigger: counterRef.current, start: "top 85%", toggleActions: "play none none none" },
      });
    });
  }, { scope: counterRef });

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden" id="about">
      <motion.div style={{ y, opacity: bgOpacity }} className="w-full">
        <div className="max-w-7xl mx-auto section-padding">
          <motion.div variants={container} initial="hidden" animate={isInView ? "visible" : "hidden"} className="mb-14">
            <motion.span variants={item} className="tag mb-4 inline-flex">about</motion.span>
            <motion.h2 variants={item} className="text-4xl sm:text-5xl md:text-6xl font-display font-bold leading-tight tracking-tight">
              about me
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
            <div className="lg:col-span-3">
              <motion.div variants={container} initial="hidden" animate={isInView ? "visible" : "hidden"}>
                <motion.p variants={item} className="text-muted/80 text-base md:text-lg font-body leading-relaxed mb-5">
                  I&apos;m a full-stack engineer and cybersecurity specialist based in Morocco. I build secure, performant systems and I&apos;m passionate about the intersection of development and security. I believe great engineering isn&apos;t just about writing code — it&apos;s about writing code that&apos;s resilient, maintainable, and secure by design.
                </motion.p>
                <motion.p variants={item} className="text-muted/60 text-sm font-body leading-relaxed mb-5">
                  My approach combines solid software engineering practices with security-first thinking. Every system I build follows the principle of least privilege, defense in depth, and clean architecture. Whether I&apos;m designing authentication flows, setting up CI/CD pipelines, or building web applications, I prioritize code quality, performance optimization, and security at every layer of the stack.
                </motion.p>
                <motion.p variants={item} className="text-muted/60 text-sm font-body leading-relaxed">
                  Currently I&apos;m diving deep into advanced cryptography, WebAuthn/Passkeys implementation, and cloud-native security patterns. I regularly contribute to open-source security tools and participate in CTF competitions to sharpen my skills. When I&apos;m not coding, you&apos;ll find me exploring new technologies, reading about threat intelligence, or working on homelab infrastructure projects.
                </motion.p>
              </motion.div>
            </div>

            <div className="lg:col-span-2">
              <motion.div variants={container} initial="hidden" animate={isInView ? "visible" : "hidden"}>
                <motion.h3 variants={item} className="text-xs font-mono text-primary/50 uppercase tracking-wider mb-4">
                  Skills & Technologies
                </motion.h3>
                <div className="space-y-4">
                  {skills.map((group) => (
                    <motion.div key={group.category} variants={item}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[10px] font-mono text-muted/40 uppercase tracking-wider">{group.category}</span>
                        <span className="h-px flex-1 bg-primary/[0.04]" />
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((s) => (
                          <span key={s} className="text-xs font-mono px-2.5 py-1 bg-primary/[0.04] text-muted/60 border border-primary/[0.06] rounded-md hover:bg-primary/[0.08] hover:text-primary/70 transition-all duration-200 cursor-default">
                            {s}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          <div ref={counterRef} className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3">
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={item} initial="hidden" animate={isInView ? "visible" : "hidden"}>
                <div className="card p-5 rounded-xl">
                  <div className="text-2xl md:text-3xl font-bold text-primary/70 mb-0.5 font-mono">
                    <span className="stat-number">{isInView ? stat.value : 0}</span>
                    {stat.suffix}
                  </div>
                  <div className="text-muted/50 text-xs font-mono">{stat.label}</div>
                  <div className="mt-2.5 h-px bg-primary/[0.06] overflow-hidden rounded">
                    <div className="stat-progress h-full bg-gradient-to-r from-primary/40 to-accent-secondary/40 rounded" style={{ width: 0 }} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
