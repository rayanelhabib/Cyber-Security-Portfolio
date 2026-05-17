"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { gsap, useGSAP } from "@/lib/gsap-setup";

const projects = [
  {
    title: "Sentinel",
    tagline: "Real-time threat detection dashboard",
    description: "A live security monitoring dashboard that streams network events via WebSocket and visualizes threats using D3.js. Features real-time alerts, anomaly detection, and historical threat analysis with interactive charts.",
    year: "2025",
    span: "bento-wide",
    tech: ["Next.js", "WebSocket", "D3.js", "Python"],
  },
  {
    title: "CryptVault",
    tagline: "End-to-end encrypted cloud storage",
    description: "Zero-knowledge encrypted file storage built with Go and React. Implements AES-256-GCM encryption with secure key derivation, file sharing with granular permissions, and tamper-proof audit logging.",
    year: "2025",
    span: "",
    tech: ["Go", "PostgreSQL", "React", "AES-256"],
  },
  {
    title: "NetGuard",
    tagline: "Network intrusion detection system",
    description: "A lightweight NIDS that captures and analyzes network traffic in real-time using Scapy. Detects port scans, DoS attempts, and anomalous patterns with automated Grafana alerting.",
    year: "2024",
    span: "",
    tech: ["Python", "Scapy", "Grafana", "Docker"],
  },
  {
    title: "ZeroAuth",
    tagline: "Passwordless authentication platform",
    description: "Modern authentication system using WebAuthn and passkeys. Supports OAuth2, multi-factor authentication, session management, and role-based access control with Redis caching.",
    year: "2024",
    span: "bento-wide",
    tech: ["Node.js", "TypeScript", "WebAuthn", "Redis"],
  },
  {
    title: "DevSecOps Pipeline",
    tagline: "Automated CI/CD security scanning",
    description: "A GitHub Actions pipeline integrating SAST (Semgrep), DAST (ZAP), dependency scanning (Dependabot), container scanning (Trivy), and infrastructure scanning (Checkov) for comprehensive security coverage.",
    year: "2024",
    span: "",
    tech: ["GitHub Actions", "Docker", "Trivy", "Terraform"],
  },
  {
    title: "SecureChat",
    tagline: "End-to-end encrypted messaging",
    description: "Real-time messaging platform with end-to-end encryption using the Signal Protocol. Features forward secrecy, group chats with encrypted metadata, and secure file transfer via WebSocket.",
    year: "2023",
    span: "",
    tech: ["WebSocket", "E2EE", "React", "MongoDB"],
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const } },
};

export default function Work() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  useGSAP(() => {
    const cards = sectionRef.current?.querySelectorAll(".project-card");
    if (!cards?.length) return;
    gsap.fromTo(cards,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", toggleActions: "play none none none" },
      }
    );
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32" id="work">
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div variants={container} initial="hidden" animate={isInView ? "visible" : "hidden"} className="mb-14">
          <motion.span variants={item} className="tag mb-4 inline-flex">projects</motion.span>
          <motion.h2 variants={item} className="text-4xl sm:text-5xl md:text-6xl font-display font-bold leading-tight tracking-tight">
            selected work
          </motion.h2>
          <motion.p variants={item} className="mt-3 text-muted/60 font-mono text-sm max-w-lg">
            Projects I&apos;ve built — from security tools to full-stack applications. Each one focused on clean architecture and real-world impact.
          </motion.p>
        </motion.div>

        <div className="bento-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: {
  project: { title: string; tagline: string; description: string; year: string; span: string; tech: string[] };
}) {
  return (
    <div
      className={`project-card group relative ${project.span} min-h-64 md:min-h-72 rounded-xl p-6 md:p-8 flex flex-col card-hover opacity-0`}
    >
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-mono text-muted/40">./{project.title.toLowerCase()}</span>
          <span className="text-muted/20">|</span>
          <span className="text-[10px] font-mono text-primary/40">{project.year}</span>
        </div>
        <h3 className="text-xl md:text-2xl font-display font-bold tracking-tight text-foreground/90 group-hover:text-primary transition-colors duration-200">
          {project.title}
        </h3>
        <p className="text-sm text-muted/50 font-mono mt-0.5 mb-3">{project.tagline}</p>
        <p className="text-sm text-muted/70 leading-relaxed">{project.description}</p>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-4">
        {project.tech.map((t) => (
          <span key={t} className="text-[10px] font-mono px-2 py-0.5 bg-primary/[0.04] text-primary/50 border border-primary/[0.06] rounded-md">
            {t}
          </span>
        ))}
      </div>
      </div>
  );
}
