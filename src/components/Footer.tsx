"use client";

import Link from "next/link";
import { Code2, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

export default function Footer() {
  return (
    <footer className="border-t border-border py-10 px-6 md:px-8">
      <div className="max-w-[1120px] mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[13px] text-cream-dim">
          © {new Date().getFullYear()} Pratik Vats
        </p>

        <div className="flex items-center gap-4 text-[13px] text-cream-dim">
          <Link
            href="/projects"
            className="min-h-[44px] px-2 inline-flex items-center hover:text-cream transition-colors duration-150"
          >
            All projects
          </Link>
          <a
            href="/Pratik_Vats_Resume_v8.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-2 inline-flex items-center hover:text-cream transition-colors duration-150"
          >
            Resume
          </a>
        </div>

        <div className="flex items-center gap-1">
          <a
            href="https://github.com/Pratik-vats"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 inline-flex items-center justify-center rounded-[8px] text-cream-dim hover:text-cream transition-colors duration-150"
            aria-label="GitHub"
          >
            <GithubIcon />
          </a>
          <a
            href="https://www.linkedin.com/in/pratik-vats-a81587329/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 inline-flex items-center justify-center rounded-[8px] text-cream-dim hover:text-cream transition-colors duration-150"
            aria-label="LinkedIn"
          >
            <LinkedinIcon />
          </a>
          <a
            href="https://leetcode.com/u/pratik_vats_05/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 inline-flex items-center justify-center rounded-[8px] text-cream-dim hover:text-cream transition-colors duration-150"
            aria-label="LeetCode"
          >
            <Terminal size={18} strokeWidth={1.5} aria-hidden="true" />
          </a>
          <a
            href="https://codeforces.com/profile/pratikvats584"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 inline-flex items-center justify-center rounded-[8px] text-cream-dim hover:text-cream transition-colors duration-150"
            aria-label="Codeforces"
          >
            <Code2 size={18} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
