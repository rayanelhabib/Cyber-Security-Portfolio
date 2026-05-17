"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const experiences = [
  {
    period: "2024 — Present",
    role: "Full-Stack Engineer & Security Consultant",
    company: "Freelance / Self-Employed",
    description: "Building secure web applications and performing security audits for clients across fintech, healthcare, and e-commerce. Developing full-stack solutions with React, Next.js, Node.js, and Go. Designing authentication systems with WebAuthn and OAuth2, setting up DevSecOps pipelines with automated security scanning, and conducting penetration tests for web applications and APIs.",
    tags: ["React", "Next.js", "Node.js", "Go", "Security"],
  },
  {
    period: "2023 — 2024",
    role: "Cybersecurity Researcher",
    company: "Open Source & CTF Competitions",
    description: "Active contributor to open-source security tools including vulnerability scanners and network analysis frameworks. Participated in multiple CTF competitions with focus on web exploitation, cryptography, and reverse engineering. Published research on common vulnerability patterns in modern web frameworks and contributed to security documentation.",
    tags: ["Python", "Web Security", "Cryptography", "CTF"],
  },
  {
    period: "2022 — 2023",
    role: "Web Developer",
    company: "Freelance Projects",
    description: "Designed and developed responsive web applications for small businesses and startups. Focused on performance optimization achieving 95+ Lighthouse scores, clean code architecture following SOLID principles, and accessibility compliance (WCAG AA). Built custom CMS solutions, e-commerce platforms, and interactive dashboards.",
    tags: ["JavaScript", "React", "Tailwind", "Node.js"],
  },
  {
    period: "2020 — 2022",
    role: "Computer Science Foundation",
    company: "Self-Taught & Formal Education",
    description: "Built a strong foundation in computer science fundamentals — data structures, algorithms, networking, and operating systems. Learned JavaScript and Python for web development and automation. Completed certifications in network security and ethical hacking. Built first full-stack applications and discovered a passion for the intersection of development and security.",
    tags: ["JavaScript", "Python", "Networking", "Algorithms"],
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const } },
};

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden" id="experience">
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div variants={container} initial="hidden" animate={isInView ? "visible" : "hidden"} className="mb-14">
          <motion.span variants={item} className="tag mb-4 inline-flex">experience</motion.span>
          <motion.h2 variants={item} className="text-4xl sm:text-5xl md:text-6xl font-display font-bold leading-tight tracking-tight">
            my journey
          </motion.h2>
          <motion.p variants={item} className="mt-3 text-muted/60 font-mono text-sm max-w-lg">
            From self-taught developer to security-conscious engineer — here&apos;s how I got here.
          </motion.p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/15 via-primary/5 to-transparent md:-translate-x-px" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.period}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative flex flex-col md:flex-row items-start pb-12 md:pb-14 last:pb-0"
            >
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10 top-0">
                <div className="w-2.5 h-2.5 rounded-full border border-primary/40 bg-background" />
              </div>

              <div className={`w-full md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12 md:ml-auto"}`}>
                <div className="card group p-6 md:p-7 rounded-xl card-hover">
                  <div className="font-mono text-[10px] text-primary/50 mb-1.5">{exp.period}</div>
                  <h3 className="text-base md:text-lg font-display font-bold tracking-tight text-foreground/90 group-hover:text-primary transition-colors duration-200">
                    {exp.role}
                  </h3>
                  <p className="text-xs text-muted/50 font-mono mb-3">{exp.company}</p>
                  <p className="text-sm text-muted/70 leading-relaxed mb-3">{exp.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-mono px-2 py-0.5 bg-primary/[0.04] text-primary/50 border border-primary/[0.06] rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {i % 2 !== 0 && <div className="hidden md:block w-1/2" />}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
