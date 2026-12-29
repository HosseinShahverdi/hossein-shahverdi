"use client";

import { motion, useTransform } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { profile } from "@/lib/data";
import NeonSign from "./Neon";
import Crew from "./Crew";
import { useCurtain, usePointer } from "./motion";
import { Out } from "./ui";

export default function Hero() {
  const { t } = useI18n();
  const { x, y } = usePointer();
  const signX = useTransform(x, [-1, 1], [14, -14]);
  const signY = useTransform(y, [-1, 1], [8, -8]);
  const hero = useCurtain();
  return (
    <section ref={hero} className="grain curtain overflow-hidden pt-16">
      {/* spotlight from the upper left, violet haze on the right */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_80%_at_78%_30%,rgb(74_36_140/0.55),transparent_70%),linear-gradient(118deg,rgb(var(--blue)/0.20),transparent_38%)]" />
      <div className="container-x relative grid items-end gap-x-10 pt-14 sm:pt-20 lg:grid-cols-[1.15fr_1fr]">
        <div className="relative z-10 pb-12 lg:pb-20">
          <h1 className="font-display text-[clamp(2.9rem,8.2vw,5.6rem)] font-bold leading-[0.98] text-white">
            <span className="rise block">
              <span>{profile.first}</span>
            </span>{" "}
            <span className="rise block [--delay:90ms]">
              <span>{profile.last}</span>
            </span>
          </h1>
          <p className="mt-7 max-w-[34ch] text-[clamp(1.25rem,2.3vw,1.6rem)] leading-snug text-ink">{t.hero.lead}</p>
          <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-muted">{t.hero.status}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#research" className="btn btn-main">{t.hero.research}</a>
            <a href="#software" className="btn btn-line">{t.hero.software}</a>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
            <Out href={profile.links.scholar}>{t.contact.links.scholar}</Out>
            <Out href={profile.links.github}>{t.contact.links.github}</Out>
            <Out href={profile.links.linkedin}>{t.contact.links.linkedin}</Out>
          </div>
        </div>
        <div className="relative -mx-2 h-[272px] sm:mx-0 sm:h-[440px] lg:-ml-12 lg:-mr-[clamp(0px,calc(50vw-560px),70px)] lg:h-[560px]">
          <motion.div style={{ x: signX, y: signY }} className="absolute left-[14%] top-[4%] w-[72%] sm:left-[16%] sm:w-[68%] lg:left-[10%] lg:w-[82%]">
            <NeonSign id="hero" />
          </motion.div>
          <div className="relative h-full">
            <Crew />
          </div>
        </div>
      </div>
      <div className="relative border-t border-line/60 bg-night/60">
        <dl className="container-x grid gap-x-10 gap-y-5 py-7 sm:grid-cols-3">
          {t.facts.map((f) => (
            <div key={f.value}>
              <dt className="text-[17px] font-semibold text-white">{f.value}</dt>
              <dd className="text-[15px] text-muted">{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
