"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap-setup";

const items = [
  { title: "Zero Trust", desc: "Never trust, always verify — every request, every packet, every user." },
  { title: "Defense in Depth", desc: "Layered security controls that make compromise exponentially harder." },
  { title: "Secure by Design", desc: "Security isn't an afterthought — it's baked into every architecture decision." },
  { title: "Continuous Audit", desc: "Automated scanning, dependency checks, and compliance verification 24/7." },
  { title: "Incident Response", desc: "Detect, contain, eradicate, recover — repeat until resilient." },
];

export default function HorizontalScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current || !trackRef.current) return;

    const track = trackRef.current;
    const cards = track.querySelectorAll<HTMLElement>(".scroll-item");

    const scrollDistance = track.scrollWidth - window.innerWidth;
    if (scrollDistance <= 0) return;

    const scrollTween = gsap.to(track, {
      x: () => -scrollDistance,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${scrollDistance}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });

    cards.forEach((card) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          ease: "power3.out",
          scrollTrigger: {
            containerAnimation: scrollTween,
            trigger: card,
            start: "left 85%",
            end: "left 15%",
            toggleActions: "play reverse play reverse",
          },
        }
      );
    });

    ScrollTrigger.refresh();
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative h-screen overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/[0.02] to-accent-secondary/[0.02] pointer-events-none" />

      <div className="absolute top-8 left-6 md:left-12 z-10">
        <span className="cyber-tag">security principles</span>
        <h2 className="text-2xl md:text-4xl font-display font-bold tracking-tight mt-4">
          <span className="text-primary/70">$</span> cat
          <span className="text-primary/50"> ./principles</span>
        </h2>
      </div>

      <div
        ref={trackRef}
        className="flex h-full items-center gap-6 px-6 md:px-12 lg:px-24 will-change-transform"
      >
        {items.map((item, i) => (
          <div
            key={item.title}
            className="scroll-item flex-shrink-0 w-[320px] md:w-[420px] bento-card hud-corner p-10 md:p-12 overflow-hidden"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[10px] font-mono text-muted/30">[{i + 1}]</span>
              <span className="h-px flex-1 bg-primary/10" />
              <span className="text-[10px] font-mono text-primary/40">0x{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="text-2xl md:text-4xl font-display font-bold tracking-tight mb-4 text-foreground/90 transition-colors duration-300">
              {item.title}
            </h3>
            <p className="text-muted/70 text-sm md:text-base font-body leading-relaxed">{item.desc}</p>
            <div className="mt-8 h-px bg-gradient-to-r from-primary/20 to-transparent" />
          </div>
        ))}
      </div>
    </section>
  );
}
