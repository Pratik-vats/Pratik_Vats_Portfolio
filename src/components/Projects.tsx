"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-24">
      {/* Section header */}
      <div className="max-w-[1120px] mx-auto px-6 md:px-8 mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <p className="font-[family-name:var(--font-mono)] text-[14px] font-medium text-accent mb-3">
            Featured work
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-[clamp(2.25rem,4.5vw,3.25rem)] font-semibold text-cream leading-[1.1] tracking-[-0.02em] mb-3">
            Top projects
          </h2>
          <p className="text-[15px] text-cream-muted max-w-[500px]">
            Highlighted systems from my resume — real problems, real
            architecture, real code.
          </p>
        </div>

        <Link
          href="/projects"
          className="inline-flex items-center gap-2 min-h-[44px] py-2 text-[14px] font-medium text-accent hover:text-accent-light transition-colors duration-150 self-start md:self-auto"
        >
          <span>All projects</span>
          <ArrowRight size={16} strokeWidth={1.5} />
        </Link>
      </div>

      {/* Top 3 Project showcases */}
      {featuredProjects.map((project, i) => (
        <div key={project.title}>
          <ProjectCard project={project} index={i} />
          {i < featuredProjects.length - 1 && (
            <div className="section-divider" />
          )}
        </div>
      ))}

      {/* View All Projects CTA */}
      <div className="max-w-[1120px] mx-auto px-6 md:px-8 mt-8 flex justify-center">
        <Link href="/projects" className="btn-secondary">
          <span>View all projects</span>
          <ArrowRight size={16} strokeWidth={1.5} />
        </Link>
      </div>
    </section>
  );
}
