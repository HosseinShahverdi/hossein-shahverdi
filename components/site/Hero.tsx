"use client";

import { useMotionValue } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { profile } from "@/lib/data";
import Robot from "./Robot";
import { Out } from "./ui";

/** A motion signal, bent into a neon tube. */
const SIGNAL =
  "M0 250 L20 250 Q34 250 38 237 L54 183 Q58 170 60 184 L84 316 Q86 330 88 316 L114 110 Q116 96 118 110 L148 342 Q150 356 152 342 L184 144 Q186 130 189 144 L217 286 Q220 300 225 287 L255 203 Q260 190 266 203 L294 267 Q300 280 305 267 L335 193 Q340 180 344 193 L376 297 Q380 310 383 296 L413 134 Q416 120 418 134 L448 336 Q450 350 452 336 L482 104 Q484 90 486 104 L512 312 Q514 326 517 312 L539 196 Q542 182 547 195 L561 237 Q566 250 580 250 H600";

function NeonSign() {
  return (
    <svg viewBox="0 0 600 440" aria-hidden className="neon absolute left-[-8%] top-[4%] w-[116%] sm:left-[-14%] sm:w-[128%] lg:left-[-4%] lg:w-[114%] overflow-visible">
      <defs>
        <filter id="neon-wide" x="-20%" y="-30%" width="140%" height="160%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <filter id="neon-near" x="-10%" y="-20%" width="120%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" className="text-pink" stroke="currentColor">
        <path d={SIGNAL} strokeWidth="26" opacity=".5" filter="url(#neon-wide)" />
        <path d={SIGNAL} strokeWidth="11" opacity=".85" filter="url(#neon-near)" />
        <path d={SIGNAL} strokeWidth="6" />
        <path d={SIGNAL} strokeWidth="2" stroke="#ffd9ec" />
      </g>
    </svg>
  );
}

export default function Hero() {
  const { t } = useI18n();
  const lit = useMotionValue(0.5);
  return (
    <section id="top" className="grain relative overflow-hidden pt-16">
      {/* spotlight from the upper left, violet haze on the right */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_80%_at_78%_30%,rgb(74_36_140/0.55),transparent_70%),linear-gradient(118deg,rgb(var(--blue)/0.20),transparent_38%)]" />
      <div className="container-x relative grid items-end gap-x-10 pt-14 sm:pt-20 lg:grid-cols-[1.15fr_1fr]">
        <div className="relative z-10 pb-12 lg:pb-20">
          <h1 className="font-display text-[clamp(2.9rem,8.2vw,5.6rem)] font-bold leading-[0.98] text-white">
            {profile.first}
            <br />
            {profile.last}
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
        <div className="relative mx-auto h-[330px] w-full max-w-[460px] sm:h-[440px] lg:h-[560px] lg:max-w-none">
          <NeonSign />
          <div className="absolute inset-x-0 bottom-0 top-[4%] flex justify-center">
            <Robot progress={lit} interactive label={t.hero.robot} className="h-full w-auto" />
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
