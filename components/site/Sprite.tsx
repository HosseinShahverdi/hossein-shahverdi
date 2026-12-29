import { cn } from "@/lib/utils";

/**
 * The crew: five small characters, one per research topic.
 * Drawn in a box from -60 to 60, with the body inside a circle of radius 50.
 * The face is chosen by `data-mood` and the eyes follow --gx / --gy, both set on a parent (see .sprite in globals.css).
 */
export const CREW = ["pip", "wave", "iris", "nori", "sat"] as const;
export type CrewName = (typeof CREW)[number];
/** Letty the envelope lives in the contact section. */
export type SpriteName = CrewName | "letty";

const INK = "#1a1440";

/** Big glossy eyes at +-dx. Each mood group is always in the markup; CSS shows one. */
function Face({ dx = 15, y = 0, r = 8.5, blush = "#ff5f9f" }: { dx?: number; y?: number; r?: number; blush?: string }) {
  const sides = [-1, 1];
  return (
    <g transform={`translate(0 ${y})`} strokeLinecap="round" strokeLinejoin="round">
      {sides.map((s) => <ellipse key={s} cx={s * (dx + 11)} cy={r + 4} rx={6} ry={3.6} fill={blush} opacity=".55" />)}
      <g className="m-open">
        <g className="sprite-blink">
          {sides.map((s) => (
            <g key={s}>
              <ellipse cx={s * dx} cy={0} rx={r} ry={r * 1.28} fill={INK} />
              <g className="gaze">
                <circle cx={s * dx - r * 0.28} cy={-r * 0.48} r={r * 0.4} fill="#fff" />
                <circle cx={s * dx + r * 0.34} cy={r * 0.5} r={r * 0.2} fill="#fff" opacity=".85" />
              </g>
            </g>
          ))}
        </g>
      </g>
      <g className="m-happy" fill="none" stroke={INK} strokeWidth="4">
        {sides.map((s) => <path key={s} d={`M${s * dx - r} 2q${r} ${-r * 1.3} ${r * 2} 0`} />)}
      </g>
      <g className="m-sleep" fill="none" stroke={INK} strokeWidth="3.6">
        {sides.map((s) => <path key={s} d={`M${s * dx - r} 1q${r} ${r * 0.9} ${r * 2} 0`} />)}
      </g>
      <g className="m-ouch" fill="none" stroke={INK} strokeWidth="4">
        <path d={`M${-dx - r * 0.8} ${-r * 0.7}L${-dx + r * 0.7} 0L${-dx - r * 0.8} ${r * 0.7}M${dx + r * 0.8} ${-r * 0.7}L${dx - r * 0.7} 0L${dx + r * 0.8} ${r * 0.7}`} />
      </g>
      <Dizzy at={sides.map((s) => s * dx)} />
      <path className="m-grumpy" d={`M${-dx - r} ${-r * 1.7}L${-dx + r * 0.8} ${-r * 0.95}M${dx + r} ${-r * 1.7}L${dx - r * 0.8} ${-r * 0.95}`} stroke={INK} strokeWidth="4" fill="none" />
      <Mouth y={r + 5} />
    </g>
  );
}

function Dizzy({ at }: { at: number[] }) {
  return (
    <g className="m-dizzy" fill="none" stroke={INK} strokeWidth="3">
      {at.map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path className="sprite-spin" d="M0 0c2-3 6-1 5 3s-8 4-10 0s2-11 8-10s10 7 7 13" />
        </g>
      ))}
    </g>
  );
}

function Mouth({ y }: { y: number }) {
  return (
    <g fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" transform={`translate(0 ${y})`}>
      <path className="m-smile" d="M-5 0q2.5 4 5 0q2.5 4 5 0" />
      <path className="m-wide" d="M-7 -1h14q-1 10-7 10t-7-10z" fill="#c2255f" />
      <ellipse className="m-round" cx={0} cy={3} rx={4} ry={5} fill="#6b1840" />
      <path className="m-wobble" d="M-8 3q4-5 8 0t8 0" />
      <path className="m-frown" d="M-6 4q6-6 12 0" />
    </g>
  );
}

/** Two stubby feet, which kick while the character is held. */
function Feet({ y = 47, dx = 15, fill }: { y?: number; dx?: number; fill: string }) {
  return (
    <g fill={fill} stroke={INK} strokeWidth="3">
      <ellipse className="kick" cx={-dx} cy={y} rx={10} ry={6.5} />
      <ellipse className="kick kick-b" cx={dx} cy={y} rx={10} ry={6.5} />
    </g>
  );
}

const shine = (cx: number, cy: number, rx = 9, ry = 5) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fff" opacity=".6" transform={`rotate(-28 ${cx} ${cy})`} />;

/** Motion sensors: a bean with a spring on its head. */
function Pip({ g }: { g: string }) {
  return (
    <>
      <g className="sprite-antenna">
        <path d="M2 -33q9-3 5-7q-10-1-5-6q9 0 5-6" fill="none" stroke="#7cc8f2" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx={7} cy={-55} r={5.5} fill="#ff6fb0" stroke={INK} strokeWidth="3" />
      </g>
      <Feet fill="#1f86c9" />
      <path d="M0 -36C24 -36 38 -18 39 6C40 32 26 47 0 47C-26 47 -40 32 -39 6C-38 -18 -24 -36 0 -36Z" fill={`url(#${g})`} stroke={INK} strokeWidth="3.4" />
      {shine(-18, -20)}
      <Face y={4} />
    </>
  );
}

/** Wi-Fi: a round ghost whose hair is the signal. */
function Wave({ g }: { g: string }) {
  return (
    <>
      <g fill="none" stroke="#b9a8ff" strokeWidth="5" strokeLinecap="round">
        <path className="bar" d="M-10 -36q10-8 20 0" />
        <path className="bar bar-b" d="M-19 -44q19-15 38 0" />
        <path className="bar bar-c" d="M-28 -52q28-20 56 0" />
      </g>
      <path d="M0 -30C27 -30 43 -10 43 15V40Q43 50 34 45Q26 38 18 45Q9 52 0 45Q-9 38 -18 45Q-26 52 -34 45Q-43 40 -43 40V15C-43 -10 -27 -30 0 -30Z" fill={`url(#${g})`} stroke={INK} strokeWidth="3.4" strokeLinejoin="round" />
      {shine(-22, -12)}
      <Face y={9} dx={16} />
    </>
  );
}

/** Eye scans: one very big eye. */
function Iris({ g }: { g: string }) {
  return (
    <>
      <Feet fill="#e58fb4" />
      <path d="M-30 -36l-7-9M-14 -44l-3-11M30 -36l7-9M14 -44l3-11" stroke="#ff9cc4" strokeWidth="4" strokeLinecap="round" />
      <circle cx={0} cy={0} r={46} fill={`url(#${g})`} stroke={INK} strokeWidth="3.4" />
      <g fill="none" stroke="#ff8fb8" strokeWidth="2" strokeLinecap="round" opacity=".8">
        <path d="M-43 6q8 0 11 5M-40 -12q6-1 9 2M43 4q-8 1-10 6M39 -14q-6 0-8 4" />
      </g>
      <ellipse cx={-31} cy={24} rx={7} ry={4} fill="#ff5f9f" opacity=".55" />
      <ellipse cx={31} cy={24} rx={7} ry={4} fill="#ff5f9f" opacity=".55" />
      <g className="m-open">
        <g className="sprite-blink">
          <g className="gaze gaze-big">
            <circle cx={0} cy={-4} r={23} fill="#2fa8f0" stroke={INK} strokeWidth="3.4" />
            <path d="M0 -25V-19M0 17V11M-21 -4H-15M21 -4H15M-15 -19l4 4M15 -19l-4 4M-15 11l4-4M15 11l-4-4" stroke="#bfe6ff" strokeWidth="2.4" strokeLinecap="round" />
            <circle className="pupil" cx={0} cy={-4} r={12} fill={INK} />
            <circle cx={-7} cy={-12} r={6} fill="#fff" />
            <circle cx={7} cy={3} r={2.8} fill="#fff" opacity=".85" />
          </g>
        </g>
      </g>
      <g fill="none" stroke={INK} strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round">
        <path className="m-happy" d="M-20 2q20-24 40 0" />
        <path className="m-sleep" d="M-20 -4q20 16 40 0" />
        <path className="m-ouch" d="M-16 -16L14 -4L-16 8" />
        <path className="m-grumpy" d="M-22 -31L20 -25" />
      </g>
      <g transform="translate(0 -4) scale(1.7)"><Dizzy at={[0]} /></g>
      <g transform="translate(0 28)"><Mouth y={0} /></g>
    </>
  );
}

/** Brain scans: a soft two-lobed thinker. */
function Nori({ g }: { g: string }) {
  return (
    <>
      <Feet fill="#d94f8d" />
      <path d="M0 -38C10 -48 28 -45 32 -33C44 -31 51 -18 46 -7C53 4 49 20 38 25C36 39 20 46 8 41Q0 46 -8 41C-20 46 -36 39 -38 25C-49 20 -53 4 -46 -7C-51 -18 -44 -31 -32 -33C-28 -45 -10 -48 0 -38Z" fill={`url(#${g})`} stroke={INK} strokeWidth="3.4" strokeLinejoin="round" />
      <path d="M0 -37V-20M-12 -33q-9 3-7 11M-30 -24q9 0 9 8M12 -33q9 3 7 11M30 -24q-9 0-9 8M-41 -3q7-3 10 2M41 -3q-7-3-10 2" fill="none" stroke="#c93f80" strokeWidth="3" strokeLinecap="round" />
      {shine(-34, -20, 5, 3)}
      <Face y={7} dx={15} blush="#e8317d" />
    </>
  );
}

/** Satellite navigation: proud, helpful, and looking the wrong way. */
function Sat({ g }: { g: string }) {
  const panel = (s: number) => (
    <g key={s} className={s < 0 ? "flap" : "flap flap-b"}>
      <path d={`M${s * 28} 6H${s * 36}`} stroke={INK} strokeWidth="5" />
      <rect x={s < 0 ? -59 : 35} y={-11} width={24} height={34} rx={4} fill="#3f6fe0" stroke={INK} strokeWidth="3.4" />
      <path d={`M${s * 47} -10V22M${s < 0 ? -58 : 36} 6H${s < 0 ? -36 : 58}`} stroke="#a9c6ff" strokeWidth="2" />
    </g>
  );
  return (
    <>
      {[-1, 1].map(panel)}
      <path d="M0 -29V-42" stroke="#aebde8" strokeWidth="4" />
      <path d="M-15 -51Q0 -30 15 -51Z" fill="#fff" stroke={INK} strokeWidth="3.4" strokeLinejoin="round" />
      <circle className="lamp" cx={0} cy={-53} r={4} fill="#ffb067" stroke={INK} strokeWidth="2.4" />
      <Feet fill="#8fa2d6" y={44} dx={12} />
      <rect x={-31} y={-31} width={62} height={74} rx={27} fill={`url(#${g})`} stroke={INK} strokeWidth="3.4" />
      {shine(-17, -17, 7, 4)}
      <Face y={5} dx={13} r={7.6} />
    </>
  );
}

/** Contact: an open envelope. Its letter shows a tick when Letty agrees. */
function Letty({ g }: { g: string }) {
  return (
    <>
      <path d="M-40 -18L-6 -46Q0 -50 6 -46L40 -18Z" fill="#e58a4e" stroke={INK} strokeWidth="3.4" strokeLinejoin="round" />
      <g className="letter">
        <rect x={-27} y={-44} width={54} height={46} rx={4} fill="#fff" stroke={INK} strokeWidth="3.4" />
        <path className="letter-heart" d="M0 -24C-12 -31 -7 -40 0 -34C7 -40 12 -31 0 -24Z" fill="#f0409a" />
        <path className="letter-tick" d="M-11 -32L-3 -24L12 -39" fill="none" stroke="#1fa971" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
      </g>
      <Feet fill="#e58a4e" y={43} />
      <g fill="none" stroke={INK} strokeLinecap="round">
        <g className="arm arm-left"><path d="M-40 14L-54 20" strokeWidth="11" /><path d="M-40 14L-54 20" stroke="#ffc48a" strokeWidth="5" /></g>
        <g className="arm arm-right"><path d="M40 12L54 -2" strokeWidth="11" /><path d="M40 12L54 -2" stroke="#ffc48a" strokeWidth="5" /></g>
      </g>
      <path d="M-42 -14Q-42 -20 -36 -19L0 -5L36 -19Q42 -20 42 -14V32Q42 42 32 42H-32Q-42 42 -42 32Z" fill={`url(#${g})`} stroke={INK} strokeWidth="3.4" strokeLinejoin="round" />
      <path d="M-38 38L-22 24M38 38L22 24" stroke="#dd8a4c" strokeWidth="2.6" strokeLinecap="round" />
      <g className="nod-face"><Face y={13} dx={16} /></g>
    </>
  );
}

const SKIN: Record<SpriteName, [string, string]> = {
  pip: ["#8fdcff", "#2b9be6"],
  wave: ["#b6a6ff", "#6d55e8"],
  iris: ["#ffffff", "#ffd0e2"],
  nori: ["#ffabd0", "#f0589c"],
  sat: ["#f4f7ff", "#aebde8"],
  letty: ["#fff1d8", "#ffb877"],
};
const DRAW = { pip: Pip, wave: Wave, iris: Iris, nori: Nori, sat: Sat, letty: Letty };

/** `id` keeps the gradient unique when a character appears more than once on the page. */
export default function Sprite({ name, id, className }: { name: SpriteName; id: string; className?: string }) {
  const Draw = DRAW[name];
  const g = `sprite-${id}`;
  return (
    <svg viewBox="-60 -60 120 120" aria-hidden className={cn("sprite block overflow-visible", className)}>
      <defs>
        <radialGradient id={g} cx=".34" cy=".26" r=".85">
          <stop offset="0" stopColor={SKIN[name][0]} />
          <stop offset="1" stopColor={SKIN[name][1]} />
        </radialGradient>
      </defs>
      <Draw g={g} />
      <g className="m-sleep zzz" fill="none" stroke="#e6eefa" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M34 -38h9l-9 9h9" />
        <path d="M47 -54h7l-7 7h7" />
      </g>
    </svg>
  );
}
