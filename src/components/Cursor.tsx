"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="button"]';

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Cache half-sizes once (re-measured on hover toggle, never inside RAF)
    let dotHalf = dot.offsetWidth / 2;
    let ringHalf = ring.offsetWidth / 2;
    let animFrame = 0;
    let isRunning = false;

    const animate = () => {
      const dx = mousePos.current.x - dotPos.current.x;
      const dy = mousePos.current.y - dotPos.current.y;
      const rx = mousePos.current.x - ringPos.current.x;
      const ry = mousePos.current.y - ringPos.current.y;

      dotPos.current.x += dx * 0.22;
      dotPos.current.y += dy * 0.22;
      dot.style.transform = `translate(${dotPos.current.x - dotHalf}px, ${dotPos.current.y - dotHalf}px)`;

      ringPos.current.x += rx * 0.1;
      ringPos.current.y += ry * 0.1;
      ring.style.transform = `translate(${ringPos.current.x - ringHalf}px, ${ringPos.current.y - ringHalf}px)`;

      if (
        Math.abs(dx) > 0.1 ||
        Math.abs(dy) > 0.1 ||
        Math.abs(rx) > 0.1 ||
        Math.abs(ry) > 0.1
      ) {
        animFrame = requestAnimationFrame(animate);
      } else {
        isRunning = false;
      }
    };

    const startLoop = () => {
      if (!isRunning) {
        isRunning = true;
        animFrame = requestAnimationFrame(animate);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      startLoop();
    };

    const setHovering = (hovering: boolean) => {
      dot.classList.toggle("hovering", hovering);
      ring.classList.toggle("hovering", hovering);
      dotHalf = hovering ? 24 : 4;
      ringHalf = hovering ? 32 : 18;
      startLoop();
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest(INTERACTIVE_SELECTOR)) {
        setHovering(true);
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const related = e.relatedTarget as Element | null;
      if (
        target?.closest(INTERACTIVE_SELECTOR) &&
        !related?.closest(INTERACTIVE_SELECTOR)
      ) {
        setHovering(false);
      }
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
