"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { SIGNAL } from "./Neon";

/** Light from the two sides of the hero, matching the tokens in globals.css. */
const BLUE = "#2fa8f0";
const PINK = "#f0409a";

/** Centre and radius of the glowing ring on the face (SVG units). */
const RING = { x: 292, y: 256, r: 64 };

const HELMET =
  "M120 116 C147 58 220 26 300 25 C391 24 463 69 489 143 C507 194 501 269 485 331 C473 379 446 420 401 448 C363 472 307 481 251 464 C198 448 151 414 126 369 C105 332 91 259 94 205 C96 169 103 139 120 116Z";
const HOOD =
  "M180 448 Q145 459 128 500 L91 577 Q135 620 193 627 L240 543 Q286 579 346 558 Q391 543 426 576 L492 632 Q543 603 574 555 L549 488 Q526 447 475 438 L396 420 Q353 470 289 474 Q226 473 180 448Z";
const BODY =
  "M185 475 C145 494 105 525 72 570 C37 618 18 690 0 900 H612 C600 720 580 640 545 590 C522 562 500 543 476 528 C440 505 403 486 365 476 Z";

type Props = {
  /** Pointer position, -1..1 on each axis, already smoothed. */
  x: MotionValue<number>;
  y: MotionValue<number>;
  label: string;
  className?: string;
};

/**
 * A faceless black android with one glowing ring where a face would be. Pure SVG, one motion layer per
 * body part. The head follows the pointer, the ring blinks, and the dark visor reflects the neon sign.
 * A press makes it read the signal: the ring closes, the signal runs across the visor, the ring opens.
 */
export default function Robot({ x, y, label, className }: Props) {
  const reduce = useReducedMotion();
  const eye = useMotionValue(1);
  const reading = useMotionValue(0);
  const burst = useMotionValue(0);
  const wave = useMotionValue(0);
  const spin = useMotionValue(0);

  const read = async () => {
    if (reduce || reading.get() > 0) return;
    reading.set(0.001);
    animate(spin, spin.get() + 720, { duration: 2.6, ease: [0.22, 1, 0.36, 1] });
    await animate(eye, 0.03, { duration: 0.22, ease: "easeIn" });
    await animate(reading, 1, { duration: 1.7, ease: [0.5, 0, 0.3, 1] });
    reading.set(0);
    animate(eye, 1, { type: "spring", stiffness: 320, damping: 17 });
    animate(burst, [0, 1, 0], { duration: 1.1, times: [0, 0.2, 1], ease: "easeOut" });
    wave.set(0);
    animate(wave, 1, { duration: 1.5, ease: [0.22, 1, 0.36, 1] });
  };

  // each layer moves at its own depth
  const headRot = useTransform(x, (v) => v * 7);
  const headX = useTransform(x, [-1, 1], [-14, 14]);
  const headY = useTransform([y, burst] as MotionValue<number>[], ([v, b]: number[]) => v * 7 - b * 10);
  const hoodX = useTransform(x, [-1, 1], [5, -5]);
  const bodyY = useTransform(burst, (b) => b * 5);
  const sensorX = useTransform(x, [-1, 1], [-22, 16]);
  const sensorScale = useTransform(x, [-1, 1], [1.1, 0.7]);
  // the ring is "painted" on curved glass: it slides and squashes as the head turns
  const ringX = useTransform(x, [-1, 1], [-28, 28]);
  const ringY = useTransform(y, [-1, 1], [-14, 16]);
  const ringSquash = useTransform(x, (v) => 1 - Math.abs(v) * 0.16);
  const ringPop = useTransform(burst, [0, 1], [1, 1.14]);
  // reflections move against the head
  const reflectX = useTransform(x, [-1, 1], [30, -30]);
  const reflectY = useTransform(y, [-1, 1], [10, -10]);
  const scanOffset = useTransform(reading, [0, 1], [1.35, -1]);
  const scanOpacity = useTransform(reading, (v) => (v > 0 ? 1 : 0));
  const waveR = useTransform(wave, [0, 1], [RING.r, 330]);
  const waveO = useTransform(wave, [0, 0.08, 1], [0, 0.9, 0]);

  return (
    <button type="button" onClick={read} aria-label={label} className="block h-full cursor-pointer">
      <svg
        viewBox="0 0 600 780"
        aria-hidden
        className={className}
        overflow="visible"
        style={{ maskImage: "linear-gradient(to bottom, #000 74%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, #000 74%, transparent 100%)" }}
      >
        <defs>
          <linearGradient id="rb-helmet" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#263343" />
            <stop offset=".25" stopColor="#080d16" />
            <stop offset=".62" stopColor="#000207" />
            <stop offset="1" stopColor="#17212e" />
          </linearGradient>
          <linearGradient id="rb-hood" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#202a36" />
            <stop offset=".35" stopColor="#080d14" />
            <stop offset="1" stopColor="#020407" />
          </linearGradient>
          <linearGradient id="rb-fabric" x1="0" y1="0" x2=".85" y2="1">
            <stop offset="0" stopColor="#17212c" />
            <stop offset=".5" stopColor="#090e15" />
            <stop offset="1" stopColor="#030609" />
          </linearGradient>
          <radialGradient id="rb-lens">
            <stop offset="0" stopColor="#263747" />
            <stop offset=".38" stopColor="#080e17" />
            <stop offset=".78" stopColor="#000" />
            <stop offset="1" stopColor="#536476" />
          </radialGradient>
          <linearGradient id="rb-shine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e6f2ff" stopOpacity=".9" />
            <stop offset=".45" stopColor="#9db2c8" stopOpacity=".18" />
            <stop offset="1" stopColor="#dbeaff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="rb-back" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#4d7cff" stopOpacity=".5" />
            <stop offset="1" stopColor="#4d7cff" stopOpacity="0" />
          </radialGradient>
          {/* blue light from the left, pink neon from the right */}
          <linearGradient id="rb-rim" gradientUnits="userSpaceOnUse" x1="90" y1="300" x2="500" y2="200">
            <stop offset="0" stopColor={BLUE} />
            <stop offset=".3" stopColor={BLUE} stopOpacity="0" />
            <stop offset=".72" stopColor={PINK} stopOpacity="0" />
            <stop offset="1" stopColor={PINK} />
          </linearGradient>
          <linearGradient id="rb-rim-body" gradientUnits="userSpaceOnUse" x1="60" y1="560" x2="585" y2="540">
            <stop offset="0" stopColor={BLUE} stopOpacity=".9" />
            <stop offset=".35" stopColor={BLUE} stopOpacity="0" />
            <stop offset=".65" stopColor={PINK} stopOpacity="0" />
            <stop offset="1" stopColor={PINK} stopOpacity=".9" />
          </linearGradient>
          <clipPath id="rb-helm-clip">
            <path d={HELMET} />
          </clipPath>
          <filter id="rb-softGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <filter id="rb-tightGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="3.5" />
          </filter>
          <filter id="rb-wideGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>

        {/* cool backlight so the black can read against the scene */}
        <circle cx="300" cy="250" r="330" fill="url(#rb-back)" opacity=".4" />

        <g className="robot-float">
          {/* body */}
          <motion.g id="body" style={{ y: bodyY }}>
            <path d={BODY} fill="url(#rb-fabric)" stroke="#182330" strokeWidth="4" />
            <path d={BODY} fill="none" stroke="url(#rb-rim-body)" strokeWidth="3" opacity=".55" />
            <path d="M178 532 C123 578 91 654 75 900 M424 523 C488 585 533 683 552 900" fill="none" stroke="#273442" strokeWidth="3" opacity=".65" />
            <path d="M58 690 C112 657 155 646 205 650 M405 649 C462 646 511 671 565 711" fill="none" stroke="#111b27" strokeWidth="5" opacity=".8" />
          </motion.g>

          {/* neck */}
          <motion.g id="neck" style={{ y: bodyY }}>
            <path d="M224 390 L218 497 Q293 545 379 494 L367 382 Z" fill="#03070c" stroke="#273442" strokeWidth="4" />
            <path d="M241 421 Q294 453 355 418" fill="none" stroke="#334253" strokeWidth="3" opacity=".65" />
          </motion.g>

          {/* hood */}
          <motion.g id="hood" style={{ x: hoodX, y: bodyY }}>
            <path
              d={HOOD}
              fill="url(#rb-hood)"
              stroke="#263442"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path d={HOOD} fill="none" stroke="url(#rb-rim-body)" strokeWidth="4" strokeLinejoin="round" opacity=".85" />
            <path d="M183 480 Q221 530 244 570 M421 474 Q391 520 365 556" fill="none" stroke="#020509" strokeWidth="12" opacity=".85" />
            <path d="M246 543 Q293 581 348 558" fill="none" stroke="#4b5a68" strokeWidth="2" opacity=".45" />
          </motion.g>

          {/* collar: the inner collar picks up the ring's colour as a faint light */}
          <motion.g id="collar" style={{ y: bodyY }}>
            <path d="M214 500 Q251 546 292 552 Q337 552 372 504 L393 538 Q355 599 293 608 Q227 594 192 548Z" fill="#03070c" />
            <path d="M236 520 Q259 559 294 565 Q330 560 352 522 L363 544 Q338 585 295 588 Q252 581 225 544Z" fill="#e8edf0" />
            <motion.path d="M231 523 Q258 567 295 573 Q331 568 356 526" fill="none" stroke={BLUE} strokeWidth="3" />
          </motion.g>

          {/* head */}
          <motion.g id="head" style={{ rotate: headRot, x: headX, y: headY, originX: 0.5, originY: 0.9 }}>
            <path
              d={HELMET}
              fill="url(#rb-helmet)"
              stroke="#344253"
              strokeWidth="5"
            />
            <g clipPath="url(#rb-helm-clip)">
              <path d={HELMET} fill="none" stroke="url(#rb-rim)" strokeWidth="58" filter="url(#rb-wideGlow)" opacity=".75" />
              {/* the neon sign, reflected in the visor */}
              <motion.g style={{ x: reflectX, y: reflectY }} opacity=".34">
                <path d={SIGNAL} transform="translate(-60 232) scale(1.2 .56)" fill="none" stroke={PINK} strokeWidth="9" strokeLinejoin="round" filter="url(#rb-tightGlow)" />
              </motion.g>
            </g>
            <path d={HELMET} fill="none" stroke="url(#rb-rim)" strokeWidth="5" />
            <path d="M119 169 C143 89 221 47 302 48 C373 48 431 77 460 127 C418 100 366 88 315 91 C236 94 171 125 119 169Z" fill="url(#rb-shine)" opacity=".72" />
            <path d="M125 198 C162 132 244 100 321 105 C389 108 438 132 469 171 C447 139 396 125 347 126 C264 128 187 157 125 220Z" fill="#a8bfd5" opacity=".12" />
            <path d="M155 398 Q220 466 307 465 Q382 464 431 418" fill="none" stroke="#000" strokeWidth="9" opacity=".7" />
            <path d="M170 88 Q235 39 315 43 Q391 46 431 91 Q386 67 322 70 Q237 72 170 112Z" fill="#d7e7f7" opacity=".26" />

            {/* the glowing ring, centre of the face */}
            <g clipPath="url(#rb-helm-clip)">
              <motion.g style={{ x: ringX, y: ringY, scaleX: ringSquash, scale: ringPop, originX: 0.5, originY: 0.5 }}>
                <g className="neon">
                  <g className="robot-blink">
                    <motion.g style={{ scaleY: eye, originX: 0.5, originY: 0.5 }}>
                      <circle cx={RING.x} cy={RING.y} r={RING.r} fill="none" stroke={BLUE} strokeWidth="30" filter="url(#rb-softGlow)" opacity=".75" />
                      <circle cx={RING.x} cy={RING.y} r={RING.r - 6} fill={BLUE} filter="url(#rb-softGlow)" opacity=".08" />
                      <circle cx={RING.x} cy={RING.y} r={RING.r} fill="none" stroke={BLUE} strokeWidth="11" filter="url(#rb-tightGlow)" />
                      <circle cx={RING.x} cy={RING.y} r={RING.r} fill="none" stroke={BLUE} strokeWidth="9" />
                      <circle cx={RING.x} cy={RING.y} r={RING.r} fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="2.5" />
                    </motion.g>
                  </g>
                </g>
                {/* what the visor shows while it reads the signal */}
                <motion.g style={{ opacity: scanOpacity }} transform="translate(82 150) scale(.7 .46)" fill="none" stroke={BLUE} strokeLinecap="round" strokeLinejoin="round">
                  <motion.path d={SIGNAL} pathLength={1} strokeWidth="22" opacity=".6" strokeDasharray="1.35 3" filter="url(#rb-softGlow)" style={{ strokeDashoffset: scanOffset }} />
                  <motion.path d={SIGNAL} pathLength={1} strokeWidth="9" strokeDasharray="1.35 3" style={{ strokeDashoffset: scanOffset }} />
                  <motion.path d={SIGNAL} pathLength={1} strokeWidth="3" stroke="#e6f6ff" strokeDasharray="1.35 3" style={{ strokeDashoffset: scanOffset }} />
                </motion.g>
              </motion.g>
            </g>
          </motion.g>

          {/* click shockwave leaves the ring */}
          <motion.circle cx={RING.x} cy={RING.y} fill="none" stroke={BLUE} strokeWidth="2.5" style={{ r: waveR, opacity: waveO }} />

          {/* side sensor */}
          <motion.g id="sensor" style={{ x: sensorX, scaleX: sensorScale, y: headY, originX: 0.5, originY: 0.5 }}>
            <path d="M430 229 Q466 201 493 225 Q514 247 505 292 Q496 333 463 349 L432 326 Q447 291 430 229Z" fill="#03070d" stroke="#354455" strokeWidth="4" />
            <path d="M441 239 Q468 215 489 236" fill="none" stroke="#d5e2ef" strokeWidth="5" strokeLinecap="round" />
            <path d="M438 257 Q460 233 486 251" fill="none" stroke="#9eafc1" strokeWidth="3" strokeLinecap="round" />
            <circle cx="470" cy="286" r="30" fill="#050a11" stroke="#647588" strokeWidth="3" />
            <circle cx="470" cy="286" r="21" fill="url(#rb-lens)" stroke="#9aabba" strokeWidth="2" />
            <motion.g style={{ rotate: spin, originX: 0.5, originY: 0.5 }}>
              <motion.circle cx="470" cy="286" r="15" fill="none" stroke={BLUE} strokeWidth="2" strokeDasharray="20 14" />
            </motion.g>
            <circle cx="470" cy="286" r="9" fill="#02060b" stroke="#a9bdcf" strokeWidth="2" />
            <circle cx="467" cy="281" r="3" fill="#d7e7f5" />
            <path d="M448 316 Q465 329 485 312" fill="none" stroke="#263849" strokeWidth="3" />
          </motion.g>
        </g>
      </svg>
    </button>
  );
}
