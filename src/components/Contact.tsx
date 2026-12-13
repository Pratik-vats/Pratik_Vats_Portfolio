"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsapConfig";
import {
  Check,
  Copy,
  Mail,
  Send,
  Code2,
  Terminal,
  ArrowUpRight,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

const EMAIL = "pratikvats584@gmail.com";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Pratik-vats",
    icon: GithubIcon,
    handle: "Pratik-vats",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pratik-vats-a81587329/",
    icon: LinkedinIcon,
    handle: "Pratik Vats",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/pratik_vats_05/",
    icon: () => <Terminal size={16} strokeWidth={1.5} aria-hidden="true" />,
    handle: "pratik_vats_05 · 1877 (Knight)",
  },
  {
    label: "Codeforces",
    href: "https://codeforces.com/profile/pratikvats584",
    icon: () => <Code2 size={16} strokeWidth={1.5} aria-hidden="true" />,
    handle: "pratikvats584 · 1283 (Pupil)",
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle"
  );

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const revealEls = sectionRef.current.querySelectorAll(".contact-reveal");
      gsap.fromTo(
        revealEls,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyStatus("copied");
      setTimeout(() => setCopyStatus("idle"), 2500);
    } catch {
      setCopyStatus("failed");
      setTimeout(() => setCopyStatus("idle"), 3500);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    setSubmitting(true);
    setError(null);
    setSubmitted(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setSubmitted(true);
        form.reset();
        setTimeout(() => setSubmitted(false), 5000);
      }
    } catch {
      setError("Network error. Please email me directly at " + EMAIL);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-20 md:py-24 px-6 md:px-8"
    >
      <div className="max-w-[1120px] mx-auto w-full">
        {/* Section header */}
        <p className="contact-reveal font-[family-name:var(--font-mono)] text-[14px] font-medium text-accent mb-3">
          Contact
        </p>

        <h2 className="contact-reveal font-[family-name:var(--font-heading)] text-[clamp(2.25rem,4.5vw,3.25rem)] font-semibold text-cream leading-[1.1] tracking-[-0.02em] mb-4">
          Get in <span className="text-accent">touch</span>
        </h2>

        <p className="contact-reveal text-[15px] text-cream-muted max-w-[500px] mb-12">
          Open to Software Engineer, SDE, and Full-Stack Developer Intern roles
          or engineering collaborations.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Social links & Email */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            {/* Email row with 44x44px copy button */}
            <div className="contact-reveal flex items-center justify-between gap-4 p-4 rounded-xl border border-border bg-charcoal-mid hover:border-border-hover transition-colors duration-150">
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-4 min-w-0 group"
              >
                <div className="w-10 h-10 rounded-[8px] bg-surface border border-border flex items-center justify-center text-cream-muted shrink-0">
                  <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="text-[12px] text-cream-dim block">
                    Email
                  </span>
                  <span className="text-[14px] font-medium text-cream group-hover:text-accent transition-colors duration-150 truncate block">
                    {EMAIL}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-2 shrink-0">
                <span className="sr-only" aria-live="polite">
                  {copyStatus === "copied"
                    ? "Email copied to clipboard"
                    : copyStatus === "failed"
                      ? "Could not copy email automatically"
                      : ""}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="w-11 h-11 inline-flex items-center justify-center rounded-[8px] bg-surface border border-border text-cream-muted hover:text-cream hover:border-border-hover transition-colors duration-150 cursor-pointer"
                  aria-label="Copy email address"
                  title={
                    copyStatus === "copied"
                      ? "Copied"
                      : copyStatus === "failed"
                        ? "Copy failed — use email link"
                        : "Copy email address"
                  }
                >
                  {copyStatus === "copied" ? (
                    <Check
                      size={16}
                      strokeWidth={1.5}
                      className="text-positive"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy size={16} strokeWidth={1.5} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-reveal flex items-center justify-between gap-4 p-4 rounded-xl border border-border bg-charcoal-mid hover:border-border-hover transition-colors duration-150 group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-[8px] bg-surface border border-border flex items-center justify-center text-cream-muted shrink-0">
                      <Icon />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[12px] text-cream-dim block">
                        {link.label}
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-[13px] text-cream group-hover:text-accent transition-colors duration-150 truncate block tabular-nums">
                        {link.handle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    className="text-cream-dim group-hover:text-cream transition-colors duration-150 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>

          {/* Contact form */}
          <div className="contact-reveal lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="bg-charcoal-mid border border-border rounded-2xl p-6 flex flex-col gap-5"
            >
              <div>
                <label htmlFor="name" className="form-label">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  className="form-input"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="form-label">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  className="form-input"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="form-input"
                  placeholder="Tell me about your project or role"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full disabled:opacity-60"
              >
                <span>
                  {submitting
                    ? "Sending..."
                    : submitted
                      ? "Message sent"
                      : "Send message"}
                </span>
                {!submitting && !submitted && (
                  <Send size={16} strokeWidth={1.5} aria-hidden="true" />
                )}
              </button>

              {error && (
                <p
                  role="alert"
                  className="text-center text-[13px] text-negative"
                >
                  {error}
                </p>
              )}

              {submitted && (
                <p
                  aria-live="polite"
                  className="text-center text-[13px] text-positive"
                >
                  Thanks for reaching out. I&apos;ll get back to you soon.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
