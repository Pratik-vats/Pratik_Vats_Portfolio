"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsapConfig";
import Image from "next/image";

const focusAreas = [
  {
    title: "Backend & APIs",
    detail: "Spring Boot, Spring Security, JWT, PostgreSQL, optimistic locking",
  },
  {
    title: "Real-Time Systems",
    detail: "Socket.IO, Server-Sent Events (SSE), single-writer concurrency",
  },
  {
    title: "CS Fundamentals",
    detail: "Data Structures & Algorithms, OOP, DBMS, OS, Computer Networks",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const textEls = sectionRef.current.querySelectorAll(".about-reveal");
      gsap.fromTo(
        textEls,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            toggleActions: "play none none none",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-20 md:py-24 px-6 md:px-8"
    >
      <div className="max-w-[1120px] mx-auto w-full">
        {/* Section label */}
        <p className="about-reveal font-[family-name:var(--font-mono)] text-[14px] font-medium text-accent mb-3">
          About
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-stretch">
          {/* Text side */}
          <div className="md:col-span-7 flex flex-col justify-between">
            <div>
              <h2 className="about-reveal font-[family-name:var(--font-heading)] text-[clamp(2.25rem,4.5vw,3.25rem)] font-semibold text-cream leading-[1.1] tracking-[-0.02em] mb-6">
                A bit about{" "}
                <span className="text-accent">me</span>
              </h2>

              <p className="about-reveal text-[15px] text-cream-muted leading-[1.7] mb-5 max-w-[600px]">
                I&apos;m a Computer Science undergraduate at Chandigarh
                University with hands-on full-stack development experience
                across Java, Spring Boot, React, Node.js, PostgreSQL, and
                MongoDB.
              </p>

              <p className="about-reveal text-[15px] text-cream-muted leading-[1.7] mb-5 max-w-[600px]">
                My competitive programming background shapes how I design
                backends — prioritizing deterministic state, concurrency safety,
                and clean API contracts over quick hacks.
              </p>

              <p className="about-reveal text-[15px] text-cream-muted leading-[1.7] max-w-[600px]">
                Currently seeking a Software Engineer / SDE / Full-Stack
                Developer Intern role where I can contribute strong CS
                fundamentals to production-grade systems.
              </p>
            </div>
          </div>

          {/* Image side — same height as text region */}
          <div className="about-reveal md:col-span-5 flex justify-center md:justify-end">
            <div className="bg-charcoal-mid border border-border rounded-2xl p-6 w-full max-w-[400px] h-full flex flex-col justify-between">
              <div className="flex-1 flex items-center justify-center py-2">
                <div className="relative w-full max-w-[280px] aspect-square rounded-full overflow-hidden border border-border bg-charcoal">
                  <Image
                    src="/images/portrait.webp"
                    alt="Pixelated portrait of Pratik Vats"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 260px, 280px"
                  />
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-[12px]">
                <span className="text-cream font-medium">Pratik Vats</span>
                <span className="font-[family-name:var(--font-mono)] text-cream-dim">
                  BE CSE · 2024–2028
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Engineering focus areas (no duplicate hero metrics) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
          {focusAreas.map((area) => (
            <div
              key={area.title}
              className="about-reveal bg-charcoal-mid border border-border rounded-xl p-5"
            >
              <h3 className="text-[15px] font-medium text-cream mb-1.5">
                {area.title}
              </h3>
              <p className="text-[13px] text-cream-dim leading-[1.6]">
                {area.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
