"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { ScrollTrigger } from "@/lib/gsapConfig";

const categories = [
  "All",
  "Java & Spring Boot",
  "MERN / Real-Time",
  "Full-Stack",
] as const;

export default function ProjectsArchive() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof categories)[number]>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  // Refresh GSAP ScrollTrigger positions when the filtered list changes
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [selectedCategory]);

  return (
    <main id="main-content" className="relative z-10 pt-28 pb-20">
      {/* Page Header */}
      <div className="max-w-[1120px] mx-auto px-6 md:px-8 mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 min-h-[44px] py-2 text-[14px] text-cream-muted hover:text-cream transition-colors duration-150 mb-6"
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
          <span>Back to home</span>
        </Link>

        <p className="font-[family-name:var(--font-mono)] text-[14px] font-medium text-accent mb-3">
          Archive
        </p>

        <h1 className="font-[family-name:var(--font-heading)] text-[clamp(2.5rem,5vw,3.75rem)] font-semibold text-cream leading-[1.08] tracking-[-0.02em] mb-4">
          All projects
        </h1>

        <p className="text-[16px] text-cream-muted max-w-[600px] leading-[1.65] mb-8">
          A complete collection of my engineering work — from Spring Boot REST
          APIs and deterministic simulation engines to real-time WebSocket apps
          and algorithmic tools.
        </p>

        {/* Category Filter */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`text-[14px] font-medium min-h-[44px] px-4 py-2 rounded-[8px] border transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? "bg-cream text-charcoal border-cream"
                    : "bg-surface text-cream-muted border-border hover:border-border-hover hover:text-cream"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p
          className="font-[family-name:var(--font-mono)] text-[12px] text-cream-dim mt-4"
          aria-live="polite"
        >
          Showing {filteredProjects.length} of {projects.length} projects
        </p>
      </div>

      {/* Projects List */}
      {filteredProjects.length > 0 ? (
        filteredProjects.map((project, i) => (
          <div key={project.title}>
            <ProjectCard project={project} index={i} />
            {i < filteredProjects.length - 1 && (
              <div className="section-divider" />
            )}
          </div>
        ))
      ) : (
        <div className="max-w-[1120px] mx-auto px-6 md:px-8 py-16 text-center">
          <p className="text-[15px] text-cream-muted">
            No projects match the selected category.
          </p>
        </div>
      )}
    </main>
  );
}
