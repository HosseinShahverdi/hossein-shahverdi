"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { Dict } from "@/lib/i18n/dict";
import { aiSkills, engineeringSkills, profile, publications, type OngoingProject, type Project, type TimelineItem, type Tier } from "@/lib/data";
import { cn } from "@/lib/utils";
import Figure from "./Figure";
import NeonSign from "./Neon";
import Peek, { useGaze } from "./Peek";
import Sprite, { type SpriteName } from "./Sprite";
import { Lean, Reveal, Spot } from "./motion";
import { Out, Section } from "./ui";

const H3 = "hyphens-auto break-words font-display text-2xl font-bold text-white";

/* ---------------------------------------------------------- research */

/** Which character looks over which card. */
const HOST: Record<string, SpriteName> = { "lite-transformer": "pip", "csi-har": "wave", "dual-cyclegan": "nori", "reliable-uncertainty": "iris", "consistent-faults": "sat" };

function Study({ p }: { p: Project }) {
  const { t } = useI18n();
  return (
    <article>
      {p.figure && (
        <Spot className="rounded-lg">
          {HOST[p.id] && <Peek name={HOST[p.id]} className="right-6" />}
          <Figure name={p.figure} />
        </Spot>
      )}
      <h3 className="mt-5 text-xl font-semibold leading-snug text-white">{p.title}</h3>
      <p className="mt-2 leading-relaxed text-muted">{p.description}</p>
      <p className="mt-3 text-[15px] text-ink">{p.tags.join(", ")}</p>
      <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
        {p.paper && <Out href={p.paper} about={p.title}>{t.software.paper}</Out>}
        {p.github && <Out href={p.github} about={p.title}>{t.software.code}</Out>}
      </p>
    </article>
  );
}

export function Research() {
  const { t, content } = useI18n();
  return (
    <Section id="research" title={t.research.title} description={t.research.description}>
      <div className="mt-20 grid gap-x-10 gap-y-24 md:grid-cols-2">{content.researchProjects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 110}>
            <Study p={p} />
          </Reveal>
        ))}</div>
      <p className="mt-10 text-[15px] text-muted">{t.research.sketch}</p>
    </Section>
  );
}

/* --------------------------------------- interests, ongoing projects */

function Tags({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {items.map((i) => (
        <li key={i} className="rounded-md border border-line px-2.5 py-1 text-[14px] text-ink">
          {i}
        </li>
      ))}
    </ul>
  );
}

export function Interests() {
  const { t, content } = useI18n();
  return (
    <Section id="interests" title={t.interests.title}>
      <Tags items={content.researchInterests} className="mt-8" />
      {content.interestDetails.map((i) => (
        <div key={i.id} className="mt-10 max-w-[68ch]">
          <h3 className={H3}>{i.title}</h3>
          <p className="mt-3 text-lg leading-relaxed text-muted">{i.text}</p>
        </div>
      ))}
    </Section>
  );
}

function OngoingCard({ p }: { p: OngoingProject }) {
  const { t } = useI18n();
  return (
    <article className="relative rounded-lg border border-line bg-panel/60 p-6 sm:p-8">
      <p className="text-[15px] font-semibold text-amber">{t.ongoing.label}</p>
      <h3 className={cn("mt-2 leading-snug", H3)}>{p.title}</h3>
      <p className="mt-3 text-ink">
        {t.ongoing.collaborator}: {p.collaborator}
      </p>
      <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>
      <Tags items={p.keywords} className="mt-5" />
      <details className="group mt-5">
        <summary className="inline-flex min-h-[44px] cursor-pointer list-none items-center gap-1.5 text-blue hover:text-white [&::-webkit-details-marker]:hidden">
          <span className="underline decoration-blue/40 underline-offset-4 group-open:hidden">{t.ongoing.more}</span>
          <span className="hidden underline decoration-blue/40 underline-offset-4 group-open:inline">{t.ongoing.less}</span>
          <span className="sr-only">: {p.title}</span>
          <ChevronDown size={18} aria-hidden className="transition-transform group-open:rotate-180" />
        </summary>
        <div className="mt-2 space-y-4 leading-relaxed text-muted">
          {p.description.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </details>
    </article>
  );
}

export function Ongoing() {
  const { t, content } = useI18n();
  return (
    <Section id="ongoing" title={t.ongoing.title}>
      <div className="mt-20 grid items-start gap-x-8 gap-y-20 lg:grid-cols-2">{content.ongoingProjects.map((p, i) => (
          <Reveal key={p.id} delay={i * 110}>
            <Spot className="rounded-lg">
              {HOST[p.id] && <Peek name={HOST[p.id]} className="right-8" />}
              <OngoingCard p={p} />
            </Spot>
          </Reveal>
        ))}</div>
    </Section>
  );
}

/* ------------------------------------------------------ publications */

const ME = `${profile.last}, H.`;

export function Papers() {
  const { t } = useI18n();
  return (
    <Section id="papers" title={t.papers.title} className="bg-panel/40">
      <ol className="mt-10">
        {publications.map((p) => {
          const [before, after] = p.authors.split(ME);
          return (
            <li key={p.title} className="paper grid gap-x-8 gap-y-1 border-t border-line py-6 sm:grid-cols-[4rem_1fr]">
              <p className="text-lg tabular-nums text-muted">{p.year}</p>
              <div>
                <h3 className="max-w-[62ch] text-lg font-medium leading-snug">{p.url ? <Out href={p.url}>{p.title}</Out> : p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {before}
                  <strong className="font-semibold text-white">{ME}</strong>
                  {after}
                </p>
                <p className="mt-1 text-[15px] text-ink">
                  {t.papers.types[p.type]}, {p.venue}
                  {before === "" && <span className="text-pink">. {t.papers.first}</span>}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="border-t border-line pt-6">
        <Out href={profile.links.scholar}>{t.papers.scholar}</Out>
      </p>
    </Section>
  );
}

/* ---------------------------------------------------------- software */

function Product({ p }: { p: Project }) {
  const { t } = useI18n();
  const store = p.demo?.includes("cafebazaar");
  return (
    <article className={p.image ? "grid items-center gap-x-12 gap-y-6 lg:grid-cols-[1.35fr_1fr]" : "border-t border-line pt-10"}>
      {p.image && (
        <Lean>
          <Spot className="rounded-lg shadow-[0_30px_80px_-40px_rgb(var(--blue)/0.7)]">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export has no image optimiser */}
            <img src={p.image.src} width={p.image.width} height={p.image.height} alt={`${p.title}: ${p.tagline}`} loading="lazy" className="h-auto w-full rounded-lg border border-line" />
          </Spot>
        </Lean>
      )}
      <div className="max-w-[60ch]">
        <h3 className={H3}>{p.title}</h3>
        <p className="mt-2 text-lg leading-snug text-ink">{p.tagline}</p>
        <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
        <p className="mt-3 text-[15px] text-ink">{p.tags.join(", ")}</p>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {p.demo && <Out href={p.demo} about={p.title}>{store ? t.software.store : t.software.demo}</Out>}
          {p.github && <Out href={p.github} about={p.title}>{t.software.source}</Out>}
        </p>
      </div>
    </article>
  );
}

export function Software() {
  const { t, content } = useI18n();
  const done = content.engineeringProjects.filter((p) => p.demo || p.github).sort((a, b) => Number(!!b.image) - Number(!!a.image));
  const next = content.engineeringProjects.filter((p) => !p.demo && !p.github).sort((a, b) => a.status.localeCompare(b.status));
  return (
    <Section id="software" title={t.software.title} description={t.software.description}>
      <div className="mt-12 space-y-16">{done.map((p) => (
          <Reveal key={p.id}>
            <Product p={p} />
          </Reveal>
        ))}</div>

      <h3 className={`mt-20 ${H3}`}>{t.software.nextTitle}</h3>
      <p className="mt-2 text-muted">{t.software.nextText}</p>
      <ul className="mt-6">
        {next.map((p) => (
          <li key={p.id} className="grid gap-x-8 gap-y-1 border-t border-line py-4 sm:grid-cols-[11rem_1fr_auto]">
            <span className="font-semibold text-white">{p.title}</span>
            <span className="text-muted">{p.tagline}</span>
            <span className={p.status === "Building" ? "text-amber" : "text-muted"}>{t.status[p.status]}</span>
          </li>
        ))}
      </ul>
      <p className="border-t border-line pt-6">
        <Out href={profile.links.github}>{t.software.more}</Out>
      </p>
    </Section>
  );
}

/* -------------------------------------------------------- experience */

function Entries({ title, items }: { title: string; items: TimelineItem[] }) {
  return (
    <div>
      <h3 className={H3}>{title}</h3>
      <ol className="mt-6 space-y-9">
        {items.map((it) => (
          <li key={it.period + it.title + it.org}>
            <p className="text-[15px] tabular-nums text-blue">{it.period}</p>
            <h4 className="mt-1 text-lg font-semibold text-white">{it.title}</h4>
            <p className="text-ink">{it.org}</p>
            <p className="mt-2 max-w-[58ch] leading-relaxed text-muted">{it.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

type Item = { name: string; tier: Tier };

function Tools() {
  const { t } = useI18n();
  const web = (group: string): Item[] => engineeringSkills.filter((s) => s.group === group);
  const groups: [keyof typeof t.toolkit.groups, Item[]][] = [
    ["ml", aiSkills[0].items],
    ["signals", aiSkills[1].items],
    ["Frontend", web("Frontend")],
    ["Backend", web("Backend")],
    ["Data & infra", web("Data & infra")],
  ];
  const names = (items: Item[], learning: boolean) => items.filter((i) => (i.tier === "learning") === learning).map((i) => i.name).join(", ");
  return (
    <div>
      <h3 className={H3}>{t.toolkit.title}</h3>
      <dl className="mt-6">
        {groups.map(([key, items]) => (
          <div key={key} className="grid gap-x-8 gap-y-1 border-t border-line py-4 sm:grid-cols-[15rem_1fr]">
            <dt className="font-semibold text-white">{t.toolkit.groups[key]}</dt>
            <dd className="leading-relaxed text-muted">
              {names(items, false)}
              {names(items, true) && (
                <span className="block">
                  <span className="text-amber">{t.toolkit.learning}:</span> {names(items, true)}
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Experience() {
  const { t, content } = useI18n();
  return (
    <Section id="experience" title={t.experience.title} className="bg-panel/40">
      <div className="mt-12 grid gap-x-14 gap-y-14 lg:grid-cols-[1.3fr_1fr]">
        <Entries title={t.experience.work} items={content.engineeringTimeline} />
        <Entries title={t.experience.education} items={content.education} />
      </div>
      <div className="mt-20">
        <Tools />
      </div>
    </Section>
  );
}

/* ----------------------------------------------------------- contact */

type Reply = keyof Dict["contact"]["letty"];

export function Contact() {
  const { t } = useI18n();
  const letty = useGaze<HTMLButtonElement>();
  const timer = useRef(0);
  const [copied, setCopied] = useState(false);
  const [reply, setReply] = useState<Reply>("hello");
  /** Letty nods and answers, then goes back to waiting. */
  const agree = (r: Reply, ms = 3200) => {
    setReply(r);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setReply("hello"), ms);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      agree("copied");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  const invite = { onPointerEnter: () => agree("yes"), onFocus: () => agree("yes") };
  return (
    <Section id="contact" title={t.contact.title} description={t.contact.text} className="grain overflow-hidden bg-[radial-gradient(50%_90%_at_100%_100%,rgb(var(--pink)/0.18),transparent_70%),radial-gradient(60%_90%_at_0%_100%,rgb(var(--blue)/0.18),transparent_70%)]">
      <p className="relative z-10 mt-9">
        <a {...invite} onClick={() => agree("sent", 6000)} href={`mailto:${profile.email}`} className="break-words font-display text-[clamp(1.15rem,4.4vw,2.4rem)] font-bold text-white underline decoration-pink decoration-2 underline-offset-8 hover:text-blue">
          {profile.email}
        </a>
      </p>
      <button {...invite} type="button" onClick={copy} className="btn btn-line relative z-10 mt-8">
        <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
      </button>
      <div className="relative z-10 mt-12 flex flex-wrap gap-x-8 gap-y-3 lg:max-w-[60%]">
        {(["scholar", "github", "linkedin", "lab"] as const).map((k) => (
          <Out key={k} href={profile.links[k]}>{t.contact.links[k]}</Out>
        ))}
      </div>
      <p className="mt-6 text-muted">{t.contact.location}</p>
      <div className="relative mx-auto mt-14 w-[250px] lg:absolute lg:-bottom-10 lg:right-10 lg:mt-0 lg:w-[290px]">
        <NeonSign id="contact" className="pointer-events-none !absolute -left-[32%] bottom-[2%] w-[164%] opacity-50" />
        <p aria-hidden className="bubble bubble-still" key={reply}>
          {t.contact.letty[reply]}
        </p>
        <button ref={letty} type="button" onClick={() => agree("yes")} aria-label={t.contact.lettyLabel} data-mood={reply === "hello" ? "ok" : "happy"} data-yes={reply === "hello" ? undefined : ""} className="letty relative mx-auto block w-[200px] lg:w-[230px]">
          <Sprite name="letty" id="letty" />
        </button>
      </div>
    </Section>
  );
}
