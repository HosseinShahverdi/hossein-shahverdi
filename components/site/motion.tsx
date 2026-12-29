"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Pointer position in the window as two smoothed values, -1..1. */
export function usePointer() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 80, damping: 18, mass: 0.6 };
  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => {
      x.set(Math.max(-1, Math.min(1, (e.clientX / window.innerWidth - 0.73) * 1.7)));
      y.set(Math.max(-1, Math.min(1, (e.clientY / window.innerHeight - 0.45) * 2)));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, x, y]);
  return { x: useSpring(x, spring), y: useSpring(y, spring) };
}

/**
 * The hero stays put while the rest of the page slides up over it like a sheet, dimming it a little.
 * A hero taller than the window first scrolls to its end, so nothing in it is ever covered unread.
 */
export function useCurtain() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fit = () => el.style.setProperty("--stick", `${Math.min(0, window.innerHeight - el.offsetHeight)}px`);
    const dim = () => {
      const covered = window.scrollY - Math.max(0, el.offsetHeight - window.innerHeight);
      el.style.setProperty("--dim", Math.min(0.75, Math.max(0, covered / window.innerHeight)).toFixed(3));
    };
    const size = new ResizeObserver(fit);
    size.observe(el);
    window.addEventListener("resize", fit);
    window.addEventListener("scroll", dim, { passive: true });
    dim();
    return () => {
      size.disconnect();
      window.removeEventListener("resize", fit);
      window.removeEventListener("scroll", dim);
    };
  }, []);
  return ref;
}

/**
 * Content rises into place, and any figure inside draws itself, the first time it is scrolled to.
 * The page is complete without JavaScript: only content still below the screen is ever hidden.
 */
export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useBrowserLayoutEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.reveal = "wait";
    const seen = new IntersectionObserver(
      ([entry]) => {
        // also show it if a jump link carried the reader past it
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        el.dataset.reveal = "in";
        seen.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  return (
    <div ref={ref} className={cn("reveal", className)} style={delay ? ({ "--delay": `${delay}ms` } as React.CSSProperties) : undefined}>
      {children}
    </div>
  );
}

/** A soft light under the pointer. The look is in globals.css (.spot). */
export function Spot({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn("spot", className)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </div>
  );
}

/** A screenshot that leans gently towards the pointer. Mouse only. */
export function Lean({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const spring = { stiffness: 160, damping: 20 };
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  return (
    <motion.div
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 9);
        rotateX.set((0.5 - (e.clientY - r.top) / r.height) * 7);
      }}
      onPointerLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
