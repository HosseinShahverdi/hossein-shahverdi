"use client";

import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Reveal } from "./motion";

/** A page section with a heading on the left edge and an optional sentence under it. */
export function Section({ id, title, description, className, children }: { id: string; title: string; description?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("relative py-20 sm:py-28", className)}>
      <Reveal className="rule">{null}</Reveal>
      <div className="container-x relative">
        <h2 id={`${id}-title`} className="hyphens-auto break-words font-display text-[clamp(1.75rem,5vw,3.4rem)] font-bold leading-[1.05] text-white">
          {title}
        </h2>
        {description && <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted">{description}</p>}
        {children}
      </div>
    </section>
  );
}

/** External link that says so to screen readers. `about` names the target when the visible text is generic. */
export function Out({ href, about, className = "link", children }: { href: string; about?: string; className?: string; children: React.ReactNode }) {
  const { t } = useI18n();
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
      <span className="sr-only">
        {about && `: ${about}`} ({t.a11y.newTab})
      </span>
      <ArrowUpRight size={16} aria-hidden className="out-arrow ml-1 inline align-[-0.15em]" />
    </a>
  );
}
