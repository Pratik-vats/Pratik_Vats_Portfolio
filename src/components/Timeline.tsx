"use client";

import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsapConfig";

const timelineData = [
  {
    year: "2024 – 2028",
    title: "B.E. Computer Science Engineering",
    subtitle: "Chandigarh University",
    detail: "DSA, OOP, DBMS, Operating Systems, Computer Networks",
    type: "education" as const,
  },
  {
    year: "2024 – Present",
    title: "LeetCode Knight · 1877 contest rating",
    subtitle: "600+ problems solved",
    detail:
      "Strong command of STL, recursion, trees, graphs, dynamic programming, greedy algorithms, and binary search",
    type: "achievement" as const,
  },
  {
    year: "2024 – Present",
    title: "Codeforces Pupil · 1283 rating",
    subtitle: "Competitive programming",
    detail: "Consistent algorithmic problem solving in timed rated contests",
    type: "achievement" as const,
  },
  {
    year: "2024",
    title: "AI Foundations: Prompt Engineering with ChatGPT",
    subtitle: "Arizona State University — Coursera",
    detail: "Prompt engineering foundations and applied LLM workflows",
    type: "certification" as const,
  },
  {
    year: "2024",
    title: "Python for Data Science, AI & Development",
    subtitle: "Coursera",
    detail: "Data science workflows and AI fundamentals",
    type: "certification" as const,
  },
  {
    year: "2024",
    title: "Introduction to Ethereum Blockchain",
    subtitle: "Coursera",
    detail: "Blockchain technology and smart contracts",
    type: "certification" as const,
  },
];

const typeLabels: Record<(typeof timelineData)[number]["type"], string> = {
  education: "Education",
  certification: "Certification",
  achievement: "Achievement",
};

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [lineHeight, setLineHeight] = useState(0);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) {
        setLineHeight(100);
        return;
      }

      const items = sectionRef.current.querySelectorAll(".tl-item");
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 82%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      if (lineRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 60%",
          end: "bottom 55%",
          scrub: 1,
          onUpdate: (self) => {
            setLineHeight(self.progress * 100);
          },
        });
      }
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    if (!sectionRef.current) return;
    const dots = sectionRef.current.querySelectorAll(".timeline-dot");
    dots.forEach((dot, i) => {
      const threshold = ((i + 0.35) / timelineData.length) * 100;
      if (lineHeight >= threshold) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  }, [lineHeight]);

  return (
    <section
      ref={sectionRef}
      id="timeline"
      className="py-20 md:py-24 px-6 md:px-8"
    >
      <div className="max-w-[820px] mx-auto w-full">
        {/* Section header */}
        <div className="mb-12">
          <p className="font-[family-name:var(--font-mono)] text-[14px] font-medium text-accent mb-3">
            Journey
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-[clamp(2.25rem,4.5vw,3.25rem)] font-semibold text-cream leading-[1.1] tracking-[-0.02em] mb-3">
            Education &amp; milestones
          </h2>
          <p className="text-[15px] text-cream-muted max-w-[460px]">
            My academic path, competitive programming milestones, and
            certifications.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="timeline-line">
            <div
              ref={lineRef}
              className="timeline-line-fill"
              style={{ height: `${lineHeight}%` }}
            />
          </div>

          <div className="space-y-8">
            {timelineData.map((item, i) => (
              <div key={i} className="tl-item">
                <div className="timeline-dot" />

                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="font-[family-name:var(--font-mono)] text-[12px] text-cream-dim tabular-nums">
                      {item.year}
                    </span>
                    <span
                      className={`font-[family-name:var(--font-mono)] text-[11px] px-2 py-0.5 rounded-[4px] border border-border ${
                        item.type === "certification"
                          ? "bg-surface text-cream-muted"
                          : "bg-accent-dim text-accent"
                      }`}
                    >
                      {typeLabels[item.type]}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-heading)] text-[18px] font-medium text-cream mb-1">
                    {item.title}
                  </h3>

                  <p className="text-[14px] text-cream-muted mb-1">
                    {item.subtitle}
                  </p>

                  <p className="text-[13px] text-cream-dim leading-[1.6]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
