"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    title: "Penetration Testing",
    description: "Thorough vulnerability assessment and security testing for web applications, APIs, mobile apps, and network infrastructure. I identify and document exploitable vulnerabilities with actionable remediation strategies.",
    detail: "Web application testing · API security assessment · Network penetration testing · Social engineering · Detailed reports with PoC",
    number: "01",
  },
  {
    title: "Secure Development",
    description: "Full-stack application development with security-by-design principles. Clean architecture, type-safe code, automated testing, and security best practices built in from day one.",
    detail: "React/Next.js frontends · Node.js/Go backends · REST & GraphQL APIs · Database design · Performance optimization",
    number: "02",
  },
  {
    title: "Security Audit",
    description: "Comprehensive code review, dependency analysis, and infrastructure security assessment. I help identify vulnerabilities, architectural weaknesses, and compliance gaps before they become problems.",
    detail: "Code review · Dependency scanning · Infrastructure assessment · Compliance checking · Remediation roadmap",
    number: "03",
  },
  {
    title: "DevSecOps Consulting",
    description: "Integrate security into your development pipeline with automated scanning, policy-as-code, and continuous compliance monitoring. Shift left without slowing down your team.",
    detail: "CI/CD security integration · Container scanning · IaC security · Secret management · Security playbooks",
    number: "04",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const } },
};

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden" id="services">
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div variants={container} initial="hidden" animate={isInView ? "visible" : "hidden"} className="mb-14">
          <motion.span variants={item} className="tag mb-4 inline-flex">services</motion.span>
          <motion.h2 variants={item} className="text-4xl sm:text-5xl md:text-6xl font-display font-bold leading-tight tracking-tight">
            what I do
          </motion.h2>
          <motion.p variants={item} className="mt-3 text-muted/60 font-mono text-sm max-w-lg">
            Services I offer to help build and secure your digital infrastructure. Every engagement is tailored to your specific needs.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: {
  service: { title: string; description: string; detail: string; number: string };
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 15 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      className="card group p-6 md:p-7 rounded-xl card-hover"
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="text-[10px] font-mono text-primary/50">[{service.number}]</span>
        <span className="h-px flex-1 bg-primary/[0.04]" />
      </div>
      <h3 className="text-base md:text-lg font-display font-bold tracking-tight mb-2 text-foreground/90 group-hover:text-primary transition-colors duration-200">
        {service.title}
      </h3>
      <p className="text-sm text-muted/70 leading-relaxed mb-3">{service.description}</p>
      <p className="text-xs text-muted/50 font-mono leading-relaxed">{service.detail}</p>
    </motion.div>
  );
}
