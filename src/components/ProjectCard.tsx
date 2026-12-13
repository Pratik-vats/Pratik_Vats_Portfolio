"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsapConfig";
import { ExternalLink, Code2 } from "lucide-react";
import type { Project } from "@/data/projects";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const cardRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!cardRef.current) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const elements = cardRef.current.querySelectorAll(".proj-reveal");
      gsap.fromTo(
        elements,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    },
    { scope: cardRef }
  );

  const isEven = index % 2 === 0;
  const displayNumber = String(index + 1).padStart(2, "0");

  return (
    <article ref={cardRef} className="py-12 md:py-16 px-6 md:px-8">
      <div className="max-w-[1120px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Text content */}
          <div className={`lg:col-span-6 ${isEven ? "" : "lg:order-2"}`}>
            <div className="proj-reveal flex items-center gap-3 mb-3">
              <span className="font-[family-name:var(--font-mono)] text-[13px] font-medium text-accent tabular-nums">
                Project {displayNumber}
              </span>
              {project.live && (
                <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[12px] text-positive">
                  <span className="w-1.5 h-1.5 rounded-full bg-positive" />
                  Live
                </span>
              )}
            </div>

            <h3 className="proj-reveal font-[family-name:var(--font-heading)] text-[30px] md:text-[38px] font-semibold text-cream leading-[1.12] tracking-[-0.02em] mb-1.5">
              {project.title}
            </h3>

            {project.subtitle && (
              <p className="proj-reveal text-[15px] text-accent mb-4">
                {project.subtitle}
              </p>
            )}

            <p className="proj-reveal text-[15px] text-cream-muted leading-[1.65] mb-6 max-w-[560px]">
              {project.description}
            </p>

            {/* Highlights */}
            <ul className="space-y-2.5 mb-6">
              {project.highlights.map((h, i) => (
                <li
                  key={i}
                  className="proj-reveal flex items-start gap-3 text-[14px] text-cream-muted leading-[1.6]"
                >
                  <span className="w-1 h-1 rounded-full mt-2.5 bg-accent shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {/* Tech tags */}
            <div className="proj-reveal flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="font-[family-name:var(--font-mono)] text-[12px] px-2.5 py-1 rounded-[6px] bg-charcoal-mid border border-border text-cream-muted"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Links (min 44px touch targets) */}
            <div className="proj-reveal flex items-center gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] py-2 pr-2 text-[14px] font-medium text-cream-muted hover:text-cream transition-colors duration-150"
              >
                <Code2 size={16} strokeWidth={1.5} />
                <span>View code</span>
              </a>
              {project.live && (
                <a
                  href={project.liveUrl ?? project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] py-2 px-2 text-[14px] font-medium text-accent hover:text-accent-light transition-colors duration-150"
                >
                  <ExternalLink size={16} strokeWidth={1.5} />
                  <span>Live project</span>
                </a>
              )}
            </div>
          </div>

          {/* Visual box beside each project — live screenshot if available, else coded preview */}
          <div className={`proj-reveal lg:col-span-6 ${isEven ? "" : "lg:order-1"}`}>
            {project.image ? (
              <a
                href={project.liveUrl ?? project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="block group relative aspect-[16/10] rounded-2xl overflow-hidden border border-border bg-charcoal-mid hover:border-border-hover transition-colors duration-150"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} live interface screenshot`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 560px"
                />
              </a>
            ) : (
              <div className="aspect-[16/10] rounded-2xl border border-border bg-charcoal-mid p-5 flex flex-col justify-between">
                {/* Preview header */}
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-border">
                  <span className="font-[family-name:var(--font-mono)] text-[12px] text-cream truncate">
                    {project.previewHeader}
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] px-2 py-0.5 rounded-[4px] bg-surface text-cream-dim shrink-0">
                    {project.previewTag}
                  </span>
                </div>

                {/* System architecture / telemetry rows */}
                <div className="space-y-2 my-auto py-3">
                  {project.previewRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 px-3 py-2.5 rounded-[8px] bg-surface border border-border"
                    >
                      <span className="text-[12px] text-cream-dim shrink-0">
                        {row.label}
                      </span>
                      <span
                        className={`font-[family-name:var(--font-mono)] text-[12px] sm:text-right break-words tabular-nums ${
                          row.status === "ok"
                            ? "text-positive"
                            : row.status === "accent"
                              ? "text-accent"
                              : "text-cream"
                        }`}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
