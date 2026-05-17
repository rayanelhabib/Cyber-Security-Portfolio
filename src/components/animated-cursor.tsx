"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap-setup";

export default function AnimatedCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    const xTo = gsap.quickTo(cursor, "x", { duration: 0, ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0, ease: "power3" });
    const fxTo = gsap.quickTo(follower, "x", { duration: 0.3, ease: "power3" });
    const fyTo = gsap.quickTo(follower, "y", { duration: 0.3, ease: "power3" });

    const move = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      fxTo(e.clientX);
      fyTo(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a, button");
      if (cursor) {
        gsap.to(cursor, { scale: target ? 1.6 : 1, duration: 0.2, ease: "power2.out" });
      }
      if (follower) {
        gsap.to(follower, {
          scale: target ? 1.3 : 1,
          borderColor: target ? "rgba(99, 102, 241, 0.5)" : "rgba(99, 102, 241, 0.15)",
          duration: 0.2,
          ease: "power2.out",
        });
      }
    };

    document.addEventListener("mousemove", move);
    document.addEventListener("mouseover", handleMouseOver);
    document.documentElement.style.cursor = "none";

    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.style.cursor = "auto";
    };
  }, []);

  return (
    <>
      <div ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-4 bg-primary pointer-events-none z-[9999] mix-blend-difference rounded-full"
        style={{ transform: "translate(-50%, -50%)" }}
      />
      <div ref={followerRef}
        className="fixed top-0 left-0 w-6 h-6 border border-primary/15 pointer-events-none z-[9998] rounded-full"
        style={{ transform: "translate(-50%, -50%)" }}
      />
    </>
  );
}
