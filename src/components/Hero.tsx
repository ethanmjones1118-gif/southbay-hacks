import { useLayoutEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { StickerArt, type StickerKind } from "./Stickers";
import { useMediaQuery } from "../hooks";
import { DURATION, EASE_OUT, INTRO, SPRING_FOLLOW, SPRING_POP, SPRING_REPEL } from "../motion";

type StickerDef = {
  kind: StickerKind;
  /** Centre position, as % of the sticker stage (header → footer). */
  left: number;
  top: number;
  /** Desktop size in px. */
  size: number;
  /** Base rotation in degrees. */
  rot: number;
  /** Parallax depth, 0.2 (far) → 1.4 (near). */
  depth: number;
  /** Render above the headline. */
  front?: boolean;
  /** Mobile position; stickers without one are hidden on small screens. */
  m?: { left: number; top: number };
};

/*
 * Layout rules: stickers frame the headline and only kiss its corners —
 * nothing sits on top of the letters. Far stickers (low depth) are smaller
 * and sit behind; near ones are larger and in front.
 */
const STICKERS: StickerDef[] = [
  // top band
  { kind: "bubble", left: 24, top: 12, size: 74, rot: -8, depth: 0.45 },
  { kind: "bulb", left: 34, top: 20, size: 90, rot: -14, depth: 0.55, m: { left: 38, top: 21 } },
  { kind: "pizza", left: 46, top: 13, size: 80, rot: -18, depth: 0.85 },
  { kind: "bubble", left: 59, top: 18, size: 92, rot: 8, depth: 0.65, m: { left: 63, top: 27 } },
  { kind: "sparkle", left: 68, top: 11, size: 46, rot: 0, depth: 0.25 },
  { kind: "heart", left: 74, top: 27, size: 78, rot: 14, depth: 1.35, front: true, m: { left: 81, top: 38 } },
  { kind: "rocket", left: 86, top: 21, size: 132, rot: 0, depth: 1.3, front: true, m: { left: 87, top: 22 } },
  { kind: "sprout", left: 99, top: 57, size: 80, rot: 16, depth: 0.55 },
  // left edge
  { kind: "code", left: 9, top: 24, size: 124, rot: -12, depth: 1.1, m: { left: 13, top: 24 } },
  { kind: "aiGood", left: 15, top: 39, size: 122, rot: -14, depth: 1.25, front: true },
  { kind: "pencil", left: 3, top: 50, size: 108, rot: 0, depth: 0.8 },
  { kind: "terminal", left: 10, top: 72, size: 132, rot: 8, depth: 0.7, m: { left: 15, top: 76 } },
  { kind: "sparkle", left: 4, top: 91, size: 52, rot: 18, depth: 0.35 },
  // right edge
  { kind: "browser", left: 96, top: 37, size: 120, rot: -10, depth: 0.4 },
  { kind: "firstHack", left: 86, top: 52, size: 100, rot: 12, depth: 1.15, front: true },
  { kind: "trophy", left: 90, top: 70, size: 106, rot: 10, depth: 0.9, m: { left: 87, top: 71 } },
  { kind: "code", left: 96, top: 89, size: 86, rot: 14, depth: 0.55 },
  // bottom band
  { kind: "sprout", left: 25, top: 85, size: 96, rot: -6, depth: 1.2, front: true, m: { left: 41, top: 85 } },
  { kind: "bot", left: 40, top: 88, size: 92, rot: 10, depth: 1.05, front: true, m: { left: 66, top: 82 } },
  { kind: "sparkle", left: 52, top: 92, size: 58, rot: 0, depth: 0.3 },
  { kind: "heart", left: 62, top: 85, size: 56, rot: -12, depth: 0.75 },
  { kind: "laptop", left: 74, top: 86, size: 118, rot: -7, depth: 1.0 },
];

/** Intro order: stickers pop in radiating outward from the headline. */
const INTRO_RANK = (() => {
  const byDistance = STICKERS.map((s, i) => ({ i, d: Math.hypot(s.left - 50, (s.top - 50) * 0.8) })).sort(
    (a, b) => a.d - b.d,
  );
  const rank: number[] = [];
  byDistance.forEach((entry, r) => (rank[entry.i] = r));
  return rank;
})();

const TRAVEL = 30; // px of parallax travel at depth 1
const REPEL_FORCE = 38; // px of push with the cursor right on a sticker
const OFF = -10000;

type Pointer = {
  /** Smoothed pointer, normalised to -1…1 across the hero. */
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  /** Raw pointer in stage-local px (far away when outside). */
  px: MotionValue<number>;
  py: MotionValue<number>;
};

function FloatingSticker({
  def,
  index,
  pointer,
  scale,
  compact,
  still,
}: {
  def: StickerDef;
  index: number;
  pointer: Pointer;
  scale: number;
  compact: boolean;
  still: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const size = Math.round(def.size * scale);
  const pos = compact && def.m ? def.m : def;

  // Layout-space centre (ignores transforms). Re-measured on resize only.
  useLayoutEffect(() => {
    const measure = () => {
      const el = ref.current;
      if (!el) return;
      cx.set(el.offsetLeft + el.offsetWidth / 2);
      cy.set(el.offsetTop + el.offsetHeight / 2);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [cx, cy, size, pos.left, pos.top]);

  const { sx, sy, px, py } = pointer;
  const radius = 200 * scale;
  const strength = REPEL_FORCE * (0.65 + def.depth * 0.35);

  // Parallax: nearer stickers travel further, opposite the cursor.
  const parX = useTransform(sx, (v) => -v * def.depth * TRAVEL);
  const parY = useTransform(sy, (v) => -v * def.depth * TRAVEL * 0.7);

  // Repulsion with a smoothstep falloff, so there's no hard edge when the
  // cursor crosses the radius.
  const falloff = (d: number) => {
    if (d >= radius) return 0;
    const t = 1 - d / radius;
    return t * t * (3 - 2 * t);
  };
  const pushX = useTransform([px, py, cx, cy], ([x, y, ox, oy]: number[]) => {
    const dx = ox - x;
    const d = Math.hypot(dx, oy - y);
    return d < 1 ? 0 : (dx / d) * falloff(d) * strength;
  });
  const pushY = useTransform([px, py, cx, cy], ([x, y, ox, oy]: number[]) => {
    const dy = oy - y;
    const d = Math.hypot(ox - x, dy);
    return d < 1 ? 0 : (dy / d) * falloff(d) * strength;
  });
  const near = useTransform([px, py, cx, cy], ([x, y, ox, oy]: number[]) => falloff(Math.hypot(ox - x, oy - y)));

  const sPushX = useSpring(pushX, SPRING_REPEL);
  const sPushY = useSpring(pushY, SPRING_REPEL);
  const sNear = useSpring(near, SPRING_REPEL);

  const x = useTransform([parX, sPushX], ([a, b]: number[]) => a + b);
  const y = useTransform([parY, sPushY], ([a, b]: number[]) => a + b);
  const rotate = useTransform([sx, sPushX], ([v, p]: number[]) => def.rot + v * 3 * def.depth + p * 0.12);
  const tilt = Math.min(def.depth, 1);
  const rotateY = useTransform(sx, (v) => v * 10 * tilt);
  const rotateX = useTransform(sy, (v) => -v * 8 * tilt);
  const lift = useTransform(sNear, (n) => 1 + n * 0.06);

  const popDelay = INTRO.stickers + (INTRO_RANK[index] ?? index) * INTRO.stickerStagger;

  return (
    <motion.div
      ref={ref}
      className={`pointer-events-none absolute ${def.front ? "z-30" : "z-10"}`}
      style={{
        left: `${pos.left}%`,
        top: `${pos.top}%`,
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        x,
        y,
        rotate,
        rotateX,
        rotateY,
        scale: lift,
        transformPerspective: 800,
        willChange: "transform",
      }}
    >
      {/* Intro: slapped onto the page */}
      <motion.div
        className="h-full w-full"
        initial={still ? false : { opacity: 0, scale: 0.55 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          opacity: { duration: 0.2, delay: popDelay },
          scale: { ...SPRING_POP, delay: popDelay },
        }}
      >
        {/* Idle float: starts from rest, so there's no jump when it kicks in */}
        <motion.div
          className="h-full w-full"
          animate={still ? undefined : { y: [0, -5, 0, 5, 0] }}
          transition={{
            duration: 7 + (index % 5) * 0.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: popDelay + 0.6 + (index % 4) * 0.4,
          }}
        >
          <StickerArt kind={def.kind} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

const STATS = [
  { value: "30–50", label: "Students" },
  { value: "1 Day", label: "In-person" },
  { value: "$0", label: "Entry" },
  { value: "100%", label: "Beginner" },
];

const LINES = [
  <>Build something</>,
  <>
    that helps<span className="ml-[-0.07em] text-butter">.</span>
  </>,
];

export function Hero({ waitlistUrl }: { waitlistUrl: string }) {
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const compact = useMediaQuery("(max-width: 767px)");
  const mid = useMediaQuery("(max-width: 1199px)");
  const scale = compact ? 0.6 : mid ? 0.8 : 1;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useMotionValue(OFF);
  const py = useMotionValue(OFF);
  const sx = useSpring(mx, SPRING_FOLLOW);
  const sy = useSpring(my, SPRING_FOLLOW);
  const pointer: Pointer = { sx, sy, px, py };

  // Headline: 2D transforms only — 3D rasterises big type and makes it soft.
  const headRotate = useTransform(sx, (v) => -6 + v * 3);
  const headX = useTransform(sx, (v) => v * 24);
  const headY = useTransform(sy, (v) => v * 16);

  const onPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch" || reduce) return;
    const hero = ref.current;
    const stage = stageRef.current;
    if (!hero || !stage) return;
    const r = hero.getBoundingClientRect();
    const st = stage.getBoundingClientRect();
    mx.set(Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)));
    my.set(Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)));
    px.set(e.clientX - st.left);
    py.set(e.clientY - st.top);
  };
  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
    px.set(OFF);
    py.set(OFF);
  };

  const fadeUp = (delay: number, y = 16) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: DURATION.slow, ease: EASE_OUT, delay },
        };

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Ambient backdrop */}
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 -z-10" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-[42%] left-1/2 -z-10 h-[62vmin] w-[95vmin] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgb(244 211 94 / 0.10), transparent)" }}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, ease: EASE_OUT }}
      />

      {/* Stage: header → footer. Stickers live here so they never cover the stats. */}
      <div ref={stageRef} className="relative flex min-h-[460px] flex-1 flex-col sm:min-h-[540px]">
        <motion.header
          {...fadeUp(INTRO.header, -10)}
          className="relative z-40 mx-auto flex w-full max-w-7xl items-center justify-between px-4 pt-5 sm:px-8 sm:pt-7"
        >
          <a href="#home" className="text-2xl font-extrabold tracking-[-0.05em] text-ink sm:text-[1.7rem]">
            southbay<span className="text-butter">.</span>
          </a>
          <a
            href={waitlistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press rounded-full bg-butter px-5 py-2.5 text-sm font-extrabold text-bg sm:px-6 sm:text-[0.95rem]"
          >
            Join Waitlist
          </a>
        </motion.header>

        {STICKERS.map((def, i) =>
          compact && !def.m ? null : (
            <FloatingSticker
              key={i}
              def={def}
              index={i}
              pointer={pointer}
              scale={scale}
              compact={compact}
              still={reduce}
            />
          ),
        )}

        <div className="relative z-20 flex flex-1 items-center justify-center px-4 py-10">
          <motion.h1
            className="text-center leading-[0.9] font-extrabold tracking-[-0.055em] text-ink select-none"
            style={{
              fontSize: compact ? "clamp(2.4rem, 11.5vw, 10.5rem)" : "clamp(3rem, min(9vw, 16vh), 10.5rem)",
              rotate: headRotate,
              x: headX,
              y: headY,
            }}
          >
            {LINES.map((line, i) => (
              // Mask reveal: each line rises out of its own clip box.
              <span key={i} className="-my-[0.14em] block overflow-hidden px-[0.1em] py-[0.14em]">
                <motion.span
                  className="block whitespace-nowrap"
                  initial={reduce ? false : { y: "115%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.0, ease: EASE_OUT, delay: INTRO.headline + i * 0.1 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h1>
        </div>
      </div>

      {/* Footer controls */}
      <div className="relative z-40 mx-auto w-full max-w-3xl px-4 pb-28 sm:pb-32">
        <motion.p
          {...fadeUp(INTRO.footer)}
          className="mb-3 text-center font-mono text-[0.7rem] font-medium tracking-[0.18em] text-butter sm:text-xs"
        >
          SPRING 2027 • CAMPBELL / SAN JOSE, CA
        </motion.p>
        <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              {...fadeUp(INTRO.footer + 0.06 + i * 0.06)}
              className="flex flex-col-reverse rounded-2xl border border-white/10 bg-white/[0.045] px-3 py-3 text-center shadow-[inset_0_1px_0_0_rgb(255_255_255/0.06)] backdrop-blur-md sm:py-4"
            >
              <dt className="mt-1 font-mono text-[0.62rem] font-medium tracking-[0.2em] text-sage uppercase">
                {s.label}
              </dt>
              <dd className="font-mono text-xl font-bold tracking-tight text-ink tabular-nums sm:text-2xl">
                {s.value}
              </dd>
            </motion.div>
          ))}
        </dl>
        <motion.p
          {...fadeUp(INTRO.footer + 0.35, 8)}
          className="mt-4 text-center font-mono text-[0.62rem] leading-relaxed tracking-[0.14em] text-balance text-sage/80 sm:text-[0.68rem]"
        >
          SOUTHBAY HACKS • FREE AI FOR SOCIAL GOOD HACKATHON FOR SOUTH BAY HIGH SCHOOLERS{" "}
          <span className="whitespace-nowrap">(GRADES 9–12)</span>
        </motion.p>
      </div>
    </section>
  );
}
