"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsapConfig";

const skillCategories = [
  {
    title: "Languages",
    skills: ["Java", "C++", "Python", "C", "JavaScript", "TypeScript"],
  },
  {
    title: "Backend",
    skills: [
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "JWT",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Socket.IO",
    ],
  },
  {
    title: "Frontend",
    skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "SQL"],
  },
  {
    title: "Developer tools",
    skills: ["Git", "GitHub", "Linux", "Docker", "Postman", "VS Code"],
  },
  {
    title: "Core CS subjects",
    skills: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const cards = sectionRef.current.querySelectorAll(".skill-category");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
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
      id="skills"
      className="py-20 md:py-24 px-6 md:px-8"
    >
      <div className="max-w-[1120px] mx-auto w-full">
        {/* Section header */}
        <div className="mb-12">
          <p className="font-[family-name:var(--font-mono)] text-[14px] font-medium text-accent mb-3">
            Expertise
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-[clamp(2.25rem,4.5vw,3.25rem)] font-semibold text-cream leading-[1.1] tracking-[-0.02em] mb-3">
            Skills &amp; technologies
          </h2>
          <p className="text-[15px] text-cream-muted max-w-[480px]">
            The languages, frameworks, and CS fundamentals I use to build
            reliable systems.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="skill-category bg-charcoal-mid border border-border rounded-xl p-6"
            >
              <h3 className="text-[15px] font-medium text-cream mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-[family-name:var(--font-mono)] text-[12px] px-2.5 py-1.5 rounded-[6px] bg-surface border border-border text-cream-muted select-none"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
