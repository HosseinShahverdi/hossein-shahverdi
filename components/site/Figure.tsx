import type { FigureName } from "@/lib/data";

/* Concept sketches: one per study, all drawn from the same few parts.
   Blue = what the model produces, white = the input, pink = the part to look at. */
const BLUE = "rgb(var(--blue))";
const PINK = "rgb(var(--pink))";
const TRUTH = "rgb(var(--text))";
const DIM = "rgb(var(--line))";

/** One scan contrast becomes another, and has to survive the way back. */
function Cycle() {
  const head = (x: number, on: boolean) => (
    <g>
      <rect x={x - 62} y={42} width={124} height={136} rx={6} fill="rgb(var(--night))" stroke={DIM} strokeWidth="2" />
      <ellipse cx={x} cy={110} rx={40} ry={50} fill={on ? BLUE : "none"} fillOpacity=".25" stroke={on ? BLUE : TRUTH} strokeWidth="2.5" />
      <path d={`M${x} 68V152M${x - 16} 92q-12 16 0 34M${x + 16} 92q12 16 0 34`} fill="none" stroke={on ? BLUE : TRUTH} strokeWidth="2" />
    </g>
  );
  return (
    <>
      {head(94, false)}
      {head(326, true)}
      <path d="M170 88Q210 66 250 88m-13 -2l13 2l-6 -12" fill="none" stroke={BLUE} strokeWidth="2.5" pathLength={1} className="draw" />
      <path d="M250 134Q210 156 170 134m13 2l-13 -2l6 12" fill="none" stroke={PINK} strokeWidth="2.5" pathLength={1} className="draw [--wait:700ms]" />
    </>
  );
}

/** Three phone sensor axes with the window the model reads. */
function Imu() {
  const line = (y: number, a: number, f: number, p: number) =>
    Array.from({ length: 98 }, (_, i) => {
      const x = 16 + i * 4;
      const move = 0.12 + 0.88 / (1 + Math.exp(-(x - 170) / 12));
      return `${i ? "L" : "M"}${x} ${(y + Math.sin(x * f + p) * a * move + Math.sin(x * f * 2.7 + p) * a * 0.35 * move).toFixed(1)}`;
    }).join("");
  return (
    <>
      <rect x={196} y={16} width={112} height={188} rx={6} fill={PINK} fillOpacity=".12" stroke={PINK} strokeWidth="2" className="appear [--wait:1100ms]" />
      <path d={line(54, 20, 0.17, 0)} fill="none" stroke={BLUE} strokeWidth="2.5" pathLength={1} className="draw" />
      <path d={line(110, 17, 0.17, 1.4)} fill="none" stroke={TRUTH} strokeWidth="2" opacity=".8" pathLength={1} className="draw [--wait:150ms]" />
      <path d={line(166, 20, 0.17, 2.6)} fill="none" stroke={BLUE} strokeWidth="2" opacity=".6" pathLength={1} className="draw [--wait:300ms]" />
    </>
  );
}

/** A Wi-Fi channel drawn as an image, with the edge a detector pulls out of it. */
function Csi() {
  const cols = 26;
  const rows = 12;
  const edge = (c: number) => 5.6 + 3.1 * Math.sin(c * 0.42) + 1.2 * Math.sin(c * 0.95 + 1);
  const x = (c: number) => 15 + c * 15;
  return (
    <>
      {Array.from({ length: cols * rows }, (_, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const d = r - edge(c);
        const speckle = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
        const v = d > 0 ? 0.45 + speckle * 0.4 : 0.05 + speckle * 0.2;
        return <rect key={i} x={x(c)} y={20 + r * 15} width={14} height={14} fill={BLUE} fillOpacity={v.toFixed(2)} />;
      })}
      <path d={`M${Array.from({ length: cols }, (_, c) => `${x(c) + 7} ${(20 + (edge(c) + 0.5) * 15).toFixed(1)}`).join("L")}`} fill="none" stroke={PINK} strokeWidth="3" strokeLinejoin="round" pathLength={1} className="draw [--wait:350ms]" />
    </>
  );
}

/** Feature contributions on the left become sentences on the right. */
function Report() {
  const bars = [92, 66, 48, -34, 24];
  return (
    <>
      <path d="M72 20V200" stroke={DIM} strokeWidth="2" />
      {bars.map((b, i) => (
        <rect key={i} x={b > 0 ? 72 : 72 + b} y={30 + i * 34} width={Math.abs(b)} height={20} rx={2} fill={b > 0 ? BLUE : PINK} className="grow" style={{ transformOrigin: "72px 0", "--wait": `${i * 90}ms` } as React.CSSProperties} />
      ))}
      <path d="M184 110H224m-10 -8l10 8l-10 8" fill="none" stroke={TRUTH} strokeWidth="2.5" />
      <rect x={244} y={20} width={156} height={180} rx={6} fill="rgb(var(--night))" stroke={DIM} strokeWidth="2" />
      {[112, 124, 92, 0, 124, 108, 60].map((w, i) =>
        w ? <rect key={i} x={260} y={40 + i * 21} width={w} height={8} rx={4} fill={TRUTH} fillOpacity={i === 0 ? 0.95 : 0.45} className="grow" style={{ transformOrigin: "260px 0", "--wait": `${650 + i * 110}ms` } as React.CSSProperties} /> : null,
      )}
    </>
  );
}

const FIGURES: Record<FigureName, () => React.ReactNode> = { cycle: Cycle, imu: Imu, csi: Csi, report: Report };

/** Decorative: the text next to each figure says the same thing in words. */
export default function Figure({ name }: { name: FigureName }) {
  const Draw = FIGURES[name];
  return (
    <svg viewBox="0 0 420 220" aria-hidden className="block w-full rounded-lg border border-line bg-panel/60">
      <Draw />
    </svg>
  );
}
