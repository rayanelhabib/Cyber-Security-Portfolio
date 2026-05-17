"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap-setup";

const shapes = [
  {
    Icon: CircleShape,
    position: "top-[15%] left-[5%]",
    size: "w-16 h-16",
    color: "border-accent/20",
    speed: 0.5,
  },
  {
    Icon: DiamondShape,
    position: "top-[40%] right-[8%]",
    size: "w-12 h-12",
    color: "border-accent-secondary/20",
    speed: 0.7,
  },
  {
    Icon: CrossShape,
    position: "bottom-[25%] left-[10%]",
    size: "w-10 h-10",
    color: "border-accent/15",
    speed: 0.3,
  },
  {
    Icon: CircleShape,
    position: "bottom-[35%] right-[5%]",
    size: "w-14 h-14",
    color: "border-accent-secondary/15",
    speed: 0.6,
  },
];

export default function FloatingShapes() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const elements = ref.current?.querySelectorAll(".float-shape");
    if (!elements?.length) return;

    elements.forEach((el, i) => {
      const speed = shapes[i]?.speed ?? 0.5;
      gsap.to(el, {
        y: i % 2 === 0 ? -30 : 30,
        rotation: 360 * speed,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });
  }, { scope: ref });

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none overflow-hidden">
      {shapes.map((shape, i) => (
        <div
          key={i}
          className={`float-shape absolute ${shape.position} ${shape.size}`}
        >
          <shape.Icon className={`w-full h-full ${shape.color}`} />
        </div>
      ))}
    </div>
  );
}

function CircleShape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

function DiamondShape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className}>
      <path d="M24 2L46 24L24 46L2 24L24 2Z" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

function CrossShape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className}>
      <path d="M20 4V36M4 20H36" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
