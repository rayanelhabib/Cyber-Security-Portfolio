"use client";

import dynamic from "next/dynamic";

const Hero = dynamic(() => import("@/components/hero"), { ssr: false });
const Work = dynamic(() => import("@/components/work"), { ssr: false });
const Experience = dynamic(() => import("@/components/experience"), { ssr: false });
const AboutStats = dynamic(() => import("@/components/about-stats"), { ssr: false });
const Services = dynamic(() => import("@/components/services"), { ssr: false });
const CTAFooter = dynamic(() => import("@/components/cta-footer"), { ssr: false });

export default function Home() {
  return (
    <main>
      <Hero />
      <section id="work"><Work /></section>
      <section id="experience"><Experience /></section>
      <section id="about"><AboutStats /></section>
      <section id="services"><Services /></section>
      <section id="contact"><CTAFooter /></section>
    </main>
  );
}
