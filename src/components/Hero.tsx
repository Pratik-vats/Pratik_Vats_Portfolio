"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";

const telemetryRows = [
  { label: "Core stack", value: "Java 21 · Spring Boot · React · Node.js" },
  { label: "Databases", value: "PostgreSQL · MongoDB" },
  { label: "LeetCode", value: "1877 · Knight · 600+ solved" },
  { label: "Codeforces", value: "1283 · Pupil" },
  { label: "Education", value: "Chandigarh University · BE CSE" },
  { label: "Seeking", value: "SDE / Full-Stack Intern" },
];

export default function Hero() {
  const handleProjectsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    document.querySelector("#projects")?.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="hero"
      className="pt-32 pb-20 md:pt-40 md:pb-24 px-6 md:px-8"
    >
      <div className="max-w-[1120px] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Left column — Identity, value prop, and actions */}
          <div className="lg:col-span-7">
            <p className="font-[family-name:var(--font-mono)] text-[14px] font-medium text-accent mb-3">
              Full-Stack Developer · CS Undergraduate
            </p>

            <h1 className="font-[family-name:var(--font-heading)] text-[40px] sm:text-[52px] md:text-[64px] font-medium leading-[1.04] tracking-[-0.03em] text-cream mb-6">
              Pratik Vats
            </h1>

            <p className="text-[16px] md:text-[18px] text-cream-muted leading-[1.6] max-w-[560px] mb-8">
              Building secure REST APIs and real-time systems with Java, Spring
              Boot, React, Node.js, PostgreSQL, and MongoDB. Backed by an 1877
              LeetCode rating (Knight), 600+ solved problems, and 1283
              Codeforces rating.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={handleProjectsClick}
                className="btn-primary"
              >
                <span>View my work</span>
                <ArrowRight size={16} strokeWidth={1.5} />
              </a>

              <a
                href="/Pratik_Vats_Resume_v8.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FileText size={16} strokeWidth={1.5} />
                <span>Resume</span>
              </a>

              <a
                href="https://github.com/Pratik-vats"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-[14px] text-cream-muted hover:text-cream transition-colors duration-150"
              >
                <span>GitHub</span>
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Right column — Engineer workbench snapshot */}
          <div className="lg:col-span-5">
            <div className="bg-charcoal-mid border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-border">
                <span className="font-[family-name:var(--font-mono)] text-[12px] text-cream-dim">
                  Profile snapshot
                </span>
                <span className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-[12px] text-positive">
                  <span className="w-1.5 h-1.5 rounded-full bg-positive" />
                  Open to Internships
                </span>
              </div>

              <dl className="space-y-3">
                {telemetryRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 py-1 border-b border-border/60 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-[13px] text-cream-dim shrink-0">
                      {row.label}
                    </dt>
                    <dd className="font-[family-name:var(--font-mono)] text-[13px] text-cream sm:text-right tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
