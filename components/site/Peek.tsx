"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import Sprite, { type SpriteName } from "./Sprite";

/** Eyes that follow the pointer: sets --gx and --gy on the element. */
export function useGaze<T extends HTMLElement>(away = false) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const flip = away ? -1 : 1;
    const look = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height * 0.7);
      const d = Math.max(120, Math.hypot(x, y));
      el.style.setProperty("--gx", ((x / d) * flip).toFixed(2));
      el.style.setProperty("--gy", ((y / d) * flip).toFixed(2));
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, [away]);
  return ref;
}

/**
 * A character that pops up behind the top edge of a card once the card is on screen, and watches the pointer.
 * Put it inside a positioned box; it moves with the nearest <Reveal>. Decorative.
 */
export default function Peek({ name, className }: { name: SpriteName; className?: string }) {
  const ref = useGaze<HTMLDivElement>(name === "sat");
  return (
    <div ref={ref} aria-hidden data-mood="ok" className={cn("peek", className)}>
      <Sprite name={name} id={`peek-${name}`} />
    </div>
  );
}
