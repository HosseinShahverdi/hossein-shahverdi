"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { LOCALES, LOCALE_META } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

const LINKS = ["research", "ongoing", "papers", "software", "experience"] as const;

/** Section ids from the previous version of the site, so old shared links still land somewhere useful. */
const OLD_IDS: Record<string, string> = { studies: "research", journey: "experience", programming: "software", projects: "software" };

export default function Nav() {
  const { t, locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const progress = useSpring(useScroll().scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  useEffect(() => {
    const target = OLD_IDS[location.hash.slice(1)];
    if (target) location.replace(`#${target}`);
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
          else if (e.target.id === LINKS[0] && e.boundingClientRect.top > 0) setActive(""); // back at the hero
        }),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    document.querySelectorAll("section[id]").forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-night/90 backdrop-blur-md">
      <div className="container-x flex h-16 items-center gap-6">
        <a href="#top" onClick={() => setOpen(false)} className="mr-auto whitespace-nowrap font-display text-[17px] font-bold text-white">
          Hossein Shahverdi
        </a>
        <nav aria-label={t.a11y.main} className="hidden items-center gap-6 lg:flex">
          {LINKS.map((id) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} className={cn("relative py-2 text-[15px] transition-colors hover:text-white", active === id ? "text-white" : "text-muted")}>
              {t.nav[id]}
              {active === id && <motion.span layoutId="here" className="absolute inset-x-0 -bottom-px h-0.5 rounded bg-pink shadow-[0_0_10px_rgb(var(--pink))]" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
            </a>
          ))}
        </nav>
        <div role="group" aria-label={t.a11y.langSwitch} className="flex text-[15px]">
          {LOCALES.map((l) => (
            <button key={l} type="button" lang={l} onClick={() => setLocale(l)} aria-pressed={locale === l} aria-label={LOCALE_META[l].native} className={cn("min-h-[44px] px-2 transition-colors hover:text-white", locale === l ? "font-semibold text-white" : "text-muted")}>
              {LOCALE_META[l].code}
            </button>
          ))}
        </div>
        <a href="#contact" className="hidden min-h-[40px] items-center rounded-md bg-blue px-4 text-[15px] font-semibold text-night transition-colors hover:bg-white lg:inline-flex">
          {t.nav.contact}
        </a>
        <button type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={t.a11y.menu} onClick={() => setOpen(!open)} className="-mr-2 grid h-11 w-11 place-items-center text-white lg:hidden">
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>
      <nav id="mobile-menu" aria-label={t.a11y.main} hidden={!open} className="border-t border-line/60 bg-night px-5 pb-5 pt-2 lg:hidden">
        {[...LINKS, "contact" as const].map((id) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 text-lg text-white">
            {t.nav[id]}
          </a>
        ))}
      </nav>
      <motion.div aria-hidden style={{ scaleX: progress }} className="absolute inset-x-0 -bottom-px h-px origin-left bg-gradient-to-r from-blue to-pink" />
    </header>
  );
}
