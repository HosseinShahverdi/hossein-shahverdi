"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import Sprite, { CREW, type SpriteName } from "./Sprite";

/** Where each one stands (share of the stage width) and how big it is (radius when the stage is 600px wide). */
const START: Record<SpriteName, { x: number; r: number }> = {
  pip: { x: 0.1, r: 49 },
  wave: { x: 0.29, r: 55 },
  iris: { x: 0.5, r: 60 },
  nori: { x: 0.71, r: 57 },
  sat: { x: 0.9, r: 52 },
};

/** The drawings stop a little above the bottom of their box. */
const FEET = 0.89;

type Mood = "ok" | "happy" | "held" | "ouch" | "dizzy" | "grumpy" | "sleep";
type Body = {
  name: SpriteName;
  el: HTMLElement;
  x: number; y: number; vx: number; vy: number;
  /** tilt and its speed */
  a: number; va: number;
  r: number;
  /** squash, a spring around 0: positive is flat, negative is tall */
  s: number; vs: number;
  grounded: boolean;
  mood: Mood; moodEnds: number; next?: Mood;
  hits: number; lastHit: number; hop: number;
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/**
 * Five characters with a little physics: they fall, bounce, bump into each other and get back on their feet.
 * Drag and throw them, swipe them with a fast pointer, or press them to make them hop and introduce themselves.
 * Left alone they fall asleep. With reduced motion they stand still and only introduce themselves.
 */
export default function Crew() {
  const { t } = useI18n();
  const stage = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const poke = useRef<(name: SpriteName) => void>(() => {});
  const speaking = useRef<SpriteName | null>(null);
  const [says, setSays] = useState<SpriteName | null>(null);
  const [met, setMet] = useState(false);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let quiet = 0;
    const speak = (name: SpriteName) => {
      speaking.current = name;
      setSays(name);
      setMet(true);
      window.clearTimeout(quiet);
      quiet = window.setTimeout(() => {
        speaking.current = null;
        setSays(null);
      }, 4200);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      poke.current = (name) => {
        speak(name);
        // the bubble's size is known once React has filled it
        requestAnimationFrame(() => {
          const b = bubble.current;
          const who = el.querySelector<HTMLElement>(`[data-name="${name}"]`);
          if (!b || !who) return;
          const mid = who.offsetLeft + who.offsetWidth / 2;
          const x = clamp(mid - b.offsetWidth / 2, 0, Math.max(0, el.clientWidth - b.offsetWidth));
          b.style.transform = `translate(${x}px,${who.offsetTop - b.offsetHeight - 14}px)`;
          b.style.setProperty("--tail", `${mid - x}px`);
        });
      };
      return () => window.clearTimeout(quiet);
    }

    let W = el.clientWidth;
    let H = el.clientHeight;
    let u = clamp(W / 600, 0.58, 1.15);
    const now = () => performance.now() / 1000;
    const bodies: Body[] = CREW.map((name, i) => {
      const node = el.querySelector<HTMLElement>(`[data-name="${name}"]`)!;
      const r = START[name].r * u;
      Object.assign(node.style, { left: "0", top: "0", bottom: "auto", width: `${2 * r}px` });
      // they say hello by hopping one after another
      return { name, el: node, x: START[name].x * W, y: H - r * FEET, vx: 0, vy: 0, a: 0, va: 0, r, s: 0, vs: 0, grounded: true, mood: "ok", moodEnds: 0, hits: 0, lastHit: 0, hop: now() + 1.3 + i * 0.16 };
    });

    const pointer = { x: W / 2, y: H / 2, vx: 0, vy: 0, t: 0, seen: now(), touch: window.matchMedia("(hover: none)").matches };
    let held: { b: Body; dx: number; dy: number; moved: number; id: number } | null = null;

    const setMood = (b: Body, mood: Mood, seconds = 0, next?: Mood) => {
      b.mood = mood;
      b.moodEnds = seconds ? now() + seconds : 0;
      b.next = next;
    };
    const hit = (b: Body, vx: number, vy: number) => {
      const time = now();
      b.hits = time - b.lastHit < 2.2 ? b.hits + 1 : 1;
      b.lastHit = time;
      b.vx += vx;
      b.vy = Math.min(b.vy, 0) + vy;
      b.va += vx / b.r;
      b.vs += 7;
      b.grounded = false;
      setMood(b, "ouch", 0.6, b.hits >= 3 ? "grumpy" : "ok");
    };
    poke.current = (name) => {
      const b = bodies.find((i) => i.name === name)!;
      pointer.seen = now();
      hit(b, (Math.random() - 0.5) * 160 * u, -760 * u);
      speak(name);
    };

    const local = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      return { x: e.clientX - box.left, y: e.clientY - box.top };
    };
    const down = (e: PointerEvent) => {
      const b = bodies.find((i) => i.el === (e.target as Element).closest("[data-name]"));
      if (!b || e.button) return;
      const p = local(e);
      held = { b, dx: p.x - b.x, dy: p.y - b.y, moved: 0, id: e.pointerId };
      b.el.setPointerCapture(e.pointerId);
      Object.assign(pointer, p, { vx: 0, vy: 0, t: e.timeStamp, seen: now() });
    };
    const move = (e: PointerEvent) => {
      const p = local(e);
      const dt = Math.max(0.004, (e.timeStamp - pointer.t) / 1000);
      const px = pointer.x;
      const py = pointer.y;
      if (dt < 0.12) {
        pointer.vx = pointer.vx * 0.4 + ((p.x - px) / dt) * 0.6;
        pointer.vy = pointer.vy * 0.4 + ((p.y - py) / dt) * 0.6;
      } else pointer.vx = pointer.vy = 0;
      Object.assign(pointer, p, { t: e.timeStamp, seen: now() });
      if (held) {
        held.moved += Math.hypot(p.x - px, p.y - py);
        if (held.moved > 6 && held.b.mood !== "held") {
          setMood(held.b, "held");
          setMet(true);
        }
        return;
      }
      // a fast swipe knocks them over
      if (e.pointerType !== "mouse" || e.buttons || Math.hypot(pointer.vx, pointer.vy) < 1500) return;
      for (const b of bodies) {
        const len = Math.hypot(p.x - px, p.y - py) || 1;
        const along = clamp(((b.x - px) * (p.x - px) + (b.y - py) * (p.y - py)) / (len * len), 0, 1);
        const near = Math.hypot(px + (p.x - px) * along - b.x, py + (p.y - py) * along - b.y);
        if (near < b.r * 0.85 && now() - b.lastHit > 0.4) hit(b, clamp(pointer.vx * 0.3, -850, 850) * u, (-260 + clamp(pointer.vy * 0.2, -400, 100)) * u);
      }
    };
    const up = (e: PointerEvent) => {
      if (!held || held.id !== e.pointerId) return;
      const { b, moved } = held;
      held = null;
      if (moved <= 6) {
        if (e.type === "pointerup") poke.current(b.name);
        return;
      }
      const speed = Math.hypot(b.vx, b.vy);
      const cap = Math.min(1, (1700 * u) / (speed || 1));
      b.vx *= cap;
      b.vy *= cap;
      b.va = b.vx / b.r;
      b.grounded = false;
      if (speed > 700 * u) setMood(b, "ouch", 0.8, "dizzy");
      else setMood(b, "happy", 1.8, "ok");
    };

    const step = (dt: number) => {
      for (const b of bodies) {
        if (held?.b === b && held.moved > 6) {
          b.vx = (pointer.x - held.dx - b.x) * 20;
          b.vy = (pointer.y - held.dy - b.y) * 20;
          b.va += ((clamp(b.vx / 1400, -0.7, 0.7) - b.a) * 90 - b.va * 9) * dt;
          b.vs += (-clamp(Math.abs(b.vy) / 6000, 0, 0.14) - b.s) * 160 * dt;
          b.grounded = false;
        } else {
          b.vy += 2300 * u * dt;
          if (b.grounded) {
            b.vx *= Math.exp(-7 * dt);
            b.a = Math.atan2(Math.sin(b.a), Math.cos(b.a));
            b.va += (-b.a * 130 - b.va * 13) * dt;
          }
        }
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.a += b.va * dt;
        b.vs += (-b.s * 330 - b.vs * 13) * dt;
        b.s = clamp(b.s + b.vs * dt, -0.3, 0.34);
        if (b.x < b.r || b.x > W - b.r) {
          b.x = clamp(b.x, b.r, W - b.r);
          b.vx *= -0.55;
          b.va *= -0.6;
        }
        if (b.y < -H * 0.25) {
          b.y = -H * 0.25;
          b.vy = Math.abs(b.vy) * 0.3;
        }
        const wasUp = !b.grounded;
        b.grounded = b.y >= H - b.r * FEET - 1;
        if (b.y > H - b.r * FEET) {
          b.y = H - b.r * FEET;
          if (b.vy > 130 * u) {
            b.vs += clamp(b.vy / 170, 0, 7);
            b.vy *= -0.42;
            b.vx *= 0.85;
            if (wasUp) b.grounded = false;
          } else b.vy = 0;
        }
      }
      for (let i = 0; i < bodies.length; i++)
        for (let j = i + 1; j < bodies.length; j++) {
          const p = bodies[i];
          const q = bodies[j];
          let nx = q.x - p.x;
          let ny = q.y - p.y;
          const d = Math.hypot(nx, ny) || 1;
          const deep = (p.r + q.r) * 0.92 - d;
          if (deep <= 0) continue;
          nx /= d;
          ny /= d;
          const mp = held?.b === p ? 0 : 1;
          const mq = held?.b === q ? 0 : 1;
          const share = mp + mq || 1;
          p.x -= (nx * deep * mp) / share;
          p.y -= (ny * deep * mp) / share;
          q.x += (nx * deep * mq) / share;
          q.y += (ny * deep * mq) / share;
          const closing = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
          if (closing >= 0) continue;
          const push = (-(closing * 1.45)) / share;
          p.vx -= push * nx * mp;
          p.vy -= push * ny * mp;
          q.vx += push * nx * mq;
          q.vy += push * ny * mq;
          if (closing < -420 * u) {
            for (const b of [p, q])
              if (held?.b !== b && b.mood !== "ouch" && b.mood !== "dizzy") {
                setMood(b, "ouch", 0.5, "ok");
                b.vs += 4;
              }
          }
          // nobody rests on a head: slide off to the side
          if (Math.abs(ny) > 0.7) (ny > 0 ? p : q).vx += (nx || 0.1) * (ny > 0 ? -1 : 1) * 14 * u;
        }
    };

    const draw = () => {
      const time = now();
      const idle = time - pointer.seen;
      for (const b of bodies) {
        if (b.moodEnds && time > b.moodEnds) setMood(b, b.next ?? "ok", b.next && b.next !== "ok" ? 1.9 : 0);
        if (b.mood === "ok" && idle > 16 && b.grounded) setMood(b, "sleep");
        else if (b.mood === "sleep" && idle < 1) {
          setMood(b, "ok");
          b.hop = time + Math.random() * 0.4;
        }
        if (b.mood === "ok" && b.grounded && time > b.hop && held?.b !== b) {
          b.vy = -(260 + Math.random() * 130) * u;
          b.vs -= 3;
          b.hop = time + 5 + Math.random() * 7;
        }
        let gx: number;
        let gy: number;
        if (pointer.touch && idle > 1.5) {
          gx = Math.sin(time * 0.7 + b.r);
          gy = Math.sin(time * 0.43 + b.r) * 0.4;
        } else {
          const d = Math.hypot(pointer.x - b.x, pointer.y - b.y) || 1;
          const pull = Math.min(1, d / 140);
          gx = ((pointer.x - b.x) / d) * pull;
          gy = ((pointer.y - b.y) / d) * pull;
        }
        if (b.name === "sat") {
          gx = -gx;
          gy = -gy;
        }
        const st = b.el.style;
        st.setProperty("--gx", gx.toFixed(2));
        st.setProperty("--gy", gy.toFixed(2));
        st.transform = `translate(${(b.x - b.r).toFixed(1)}px,${(b.y - b.r).toFixed(1)}px) rotate(${b.a.toFixed(3)}rad) translateY(${(b.s * b.r).toFixed(1)}px) scale(${(1 + b.s * 0.8).toFixed(3)},${(1 - b.s).toFixed(3)})`;
        st.zIndex = held?.b === b ? "3" : "1";
        if (b.el.dataset.mood !== b.mood) b.el.dataset.mood = b.mood;
        if (speaking.current === b.name && bubble.current) {
          const half = bubble.current.offsetWidth / 2;
          const x = clamp(b.x, half, Math.max(half, W - half));
          bubble.current.style.transform = `translate(${(x - half).toFixed(1)}px,${(b.y - b.r * 1.25 - bubble.current.offsetHeight - 10).toFixed(1)}px)`;
          bubble.current.style.setProperty("--tail", `${(b.x - x + half).toFixed(1)}px`);
        }
      }
    };

    let frame = 0;
    let last = 0;
    const loop = (ms: number) => {
      const dt = Math.min(0.034, (ms - last) / 1000);
      last = ms;
      for (let i = 0; i < 4; i++) step(dt / 4);
      draw();
      frame = requestAnimationFrame(loop);
    };
    // nothing runs while the stage is off screen
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    });
    visible.observe(el);

    const resize = new ResizeObserver(() => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || (w === W && h === H)) return;
      const u2 = clamp(w / 600, 0.58, 1.15);
      for (const b of bodies) {
        b.x *= w / W;
        b.y += h - H;
        b.r = START[b.name].r * u2;
        b.el.style.width = `${2 * b.r}px`;
      }
      W = w;
      H = h;
      u = u2;
    });
    resize.observe(el);

    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(quiet);
      visible.disconnect();
      resize.disconnect();
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div ref={stage} className="relative h-full w-full select-none">
      {CREW.map((name, i) => {
        const { x, r } = START[name];
        return (
          <button
            key={name}
            type="button"
            data-name={name}
            data-mood="ok"
            aria-label={t.crew[name]}
            // pointer presses are handled above, together with dragging; this is for the keyboard
            onClick={(e) => (e.detail === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) && poke.current(name)}
            className="crew absolute bottom-0 block translate-y-[5%] touch-none"
            style={{ left: `${(x * 600 - r) / 6}%`, width: `${r / 3}%`, "--blink": `${-i * 1.3}s` } as React.CSSProperties}
          >
            <Sprite name={name} id={`crew-${name}`} className="pointer-events-none" />
          </button>
        );
      })}
      <div ref={bubble} aria-hidden className="bubble" data-open={says ? "" : undefined}>
        {says && t.crew[says]}
      </div>
      <p className="crew-hint" data-met={met ? "" : undefined}>{t.crew.hint}</p>
    </div>
  );
}
