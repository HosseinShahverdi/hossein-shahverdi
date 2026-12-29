import { cn } from "@/lib/utils";

/** A motion signal, the kind a phone's sensors record, drawn in a 600 x 440 box. */
export const SIGNAL =
  "M0 250 L20 250 Q34 250 38 237 L54 183 Q58 170 60 184 L84 316 Q86 330 88 316 L114 110 Q116 96 118 110 L148 342 Q150 356 152 342 L184 144 Q186 130 189 144 L217 286 Q220 300 225 287 L255 203 Q260 190 266 203 L294 267 Q300 280 305 267 L335 193 Q340 180 344 193 L376 297 Q380 310 383 296 L413 134 Q416 120 418 134 L448 336 Q450 350 452 336 L482 104 Q484 90 486 104 L512 312 Q514 326 517 312 L539 196 Q542 182 547 195 L561 237 Q566 250 580 250 H600";

/** The signal as a pink neon tube, with a charge of light running along it. `id` keeps the filters unique per page. */
export default function NeonSign({ id, className }: { id: string; className?: string }) {
  return (
    <div aria-hidden className={cn("neon relative", className)}>
      <svg viewBox="0 0 600 440" className="overflow-visible">
      <defs>
        <filter id={`${id}-wide`} x="-20%" y="-30%" width="140%" height="160%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <filter id={`${id}-near`} x="-10%" y="-20%" width="120%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" className="text-pink" stroke="currentColor">
        <path d={SIGNAL} strokeWidth="26" opacity=".5" filter={`url(#${id}-wide)`} />
        <path d={SIGNAL} strokeWidth="11" opacity=".85" filter={`url(#${id}-near)`} />
        <path d={SIGNAL} strokeWidth="6" />
        <path d={SIGNAL} strokeWidth="2" stroke="#ffd9ec" />
      </g>
    </svg>
      <svg viewBox="0 0 600 440" className="absolute inset-0 overflow-visible will-change-transform">
        <path d={SIGNAL} pathLength={100} fill="none" strokeWidth="7" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" className="neon-charge" />
      </svg>
    </div>
  );
}
