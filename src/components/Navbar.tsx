"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems: { label: string; href: string; isRoute?: boolean }[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#timeline" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    if (!isHome) {
      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }

    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px -50% 0px" }
    );

    sections.forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, [isHome]);

  // Close mobile drawer on Escape and return focus to toggle button
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    isRoute?: boolean
  ) => {
    setMobileOpen(false);
    if (isRoute) return;

    e.preventDefault();
    if (!isHome) {
      router.push(`/${href}`);
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const offset = 72;
      const top =
        target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top,
        behavior: prefersReduced ? "auto" : "smooth",
      });
    }
  };

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className={`fixed top-0 left-0 right-0 z-[1000] transition-colors duration-150 ${
          scrolled
            ? "bg-charcoal-light border-b border-border"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-[1120px] mx-auto px-6 md:px-8 h-16 flex items-center justify-between">
          {/* Wordmark */}
          <Link
            href={isHome ? "#hero" : "/"}
            onClick={(e) => handleNavClick(e, "#hero", !isHome)}
            className="font-[family-name:var(--font-heading)] text-[18px] font-medium text-cream tracking-[-0.02em] py-2"
          >
            Pratik<span className="text-accent">.</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = item.isRoute
                ? pathname === item.href
                : isHome && activeSection === item.href.slice(1);

              return (
                <Link
                  key={item.label}
                  href={
                    item.isRoute
                      ? item.href
                      : isHome
                        ? item.href
                        : `/${item.href}`
                  }
                  onClick={(e) => handleNavClick(e, item.href, item.isRoute)}
                  className={`text-[14px] font-normal py-2 px-1.5 transition-colors duration-150 ${
                    isActive
                      ? "text-accent font-medium"
                      : "text-cream-muted hover:text-cream"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Mobile Hamburger (44x44px touch target) */}
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-11 h-11 inline-flex items-center justify-center text-cream z-[1001] cursor-pointer rounded-[8px]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? (
              <X size={18} strokeWidth={1.5} />
            ) : (
              <Menu size={18} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[999] bg-charcoal-light flex flex-col items-start justify-center px-8 gap-4 md:hidden"
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={
                  item.isRoute
                    ? item.href
                    : isHome
                      ? item.href
                      : `/${item.href}`
                }
                onClick={(e) => handleNavClick(e, item.href, item.isRoute)}
                className="font-[family-name:var(--font-heading)] text-[28px] font-medium text-cream hover:text-accent transition-colors duration-150 py-2"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
