"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";
import { ScrollTrigger } from "./gsap-setup";

type Lenis = { stop: () => void; start: () => void };

const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

export function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  const lenis: Lenis = { stop: () => {}, start: () => {} };

  return (
    <LenisContext.Provider value={lenis}>
      {children}
    </LenisContext.Provider>
  );
}
