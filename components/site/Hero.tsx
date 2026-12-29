"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { profile } from "@/lib/data";
import NeonSign from "./Neon";
import Robot from "./Robot";
import { usePointer } from "./motion";
import { Out } from "./ui";

export default function Hero() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const { x, y } = usePointer();
  const { scrollY } = useScroll();
  // the wall behind the robot moves less than the robot, and both sink a little as you scroll away
  const signX = useTransform(x, [-1, 1], [16, -16]);
  const signY = useTransform(y, [-1, 1], [8, -8]);
  const sink = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 110]);
  return (
    <section id="top" className="grain relative overflow-hidden pt-16">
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
        <motion.div style={{ y: sink }} className="relative mx-auto h-[330px] w-full max-w-[460px] sm:h-[440px] lg:h-[560px] lg:max-w-none">
          <motion.div style={{ x: signX, y: signY }} className="absolute left-[-8%] top-[4%] w-[116%] sm:left-[-14%] sm:w-[128%] lg:left-[-4%] lg:w-[114%]">
            <NeonSign id="hero" />
          </motion.div>
          <div className="absolute inset-x-0 bottom-0 top-[4%] flex justify-center">
            <Robot x={x} y={y} label={t.hero.robot} className="h-full w-auto" />
          </div>
        </motion.div>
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
