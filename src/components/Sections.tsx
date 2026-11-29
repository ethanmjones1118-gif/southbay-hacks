import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { StickerArt, type StickerKind } from "./Stickers";
import { DURATION, EASE_OUT, SPRING_UI, reveal, revealDelay } from "../motion";

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-6 px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.header {...reveal} className="mb-10 max-w-2xl sm:mb-14">
          <p className="mb-4 font-mono text-xs font-medium tracking-[0.2em] text-butter uppercase">{eyebrow}</p>
          <h2 className="text-4xl leading-[0.95] font-extrabold text-balance tracking-[-0.045em] text-ink sm:text-6xl">
            {title}
          </h2>
          {intro && <p className="mt-5 text-lg leading-relaxed text-pretty text-sage">{intro}</p>}
        </motion.header>
        {children}
      </div>
    </section>
  );
}

function Badge({ kind, rot, className = "" }: { kind: StickerKind; rot: number; className?: string }) {
  return (
    <motion.div
      aria-hidden
      className={`shrink-0 ${className}`}
      initial={{ rotate: rot }}
      whileHover={{ rotate: rot + 8, scale: 1.06 }}
      transition={SPRING_UI}
    >
      <StickerArt kind={kind} />
    </motion.div>
  );
}

const Dot = () => <span className="text-butter">.</span>;

/* ------------------------------------------------------------------ */
/* Why Come                                                            */
/* ------------------------------------------------------------------ */

const WHY = [
  {
    n: "01",
    tag: "Kickoff Workshop",
    title: "Zero-to-Live-App in 30 Minutes",
    body: "Start the morning with a hands-on walkthrough showing how to go from an idea to a live website using modern AI tools and starter templates.",
    sticker: "terminal",
    rot: -8,
  },
  {
    n: "02",
    tag: "Beginner-Only Prize",
    title: "Best First-Time Hack",
    body: "Our headline prize is strictly reserved for teams new to hackathons.",
    sticker: "firstHack",
    rot: 10,
  },
  {
    n: "03",
    tag: "Local Impact",
    title: "Real Community Problems",
    body: "Build apps for local nonprofits, food pantries, schools, sustainability, or accessibility.",
    sticker: "sprout",
    rot: -6,
  },
  {
    n: "04",
    tag: "Zero Cost",
    title: "Free Food, Swag & 1-on-1 Mentors",
    body: "Free pizza lunch, snacks, custom die-cut laptop stickers, and mentors all day.",
    sticker: "pizza",
    rot: 12,
  },
] satisfies { n: string; tag: string; title: string; body: string; sticker: StickerKind; rot: number }[];

export function WhyCome() {
  return (
    <Section
      id="why-come"
      eyebrow="Why come"
      title={
        <>
          Built for first-timers
          <Dot />
        </>
      }
      intro="Never been to a hackathon? Never written a line of code? Perfect. Every part of the day is designed so your first project actually ships."
    >
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
        {WHY.map((item, i) => (
          <motion.article
            key={item.n}
            {...reveal}
            transition={revealDelay(i % 2)}
            className="card-hover group relative flex gap-5 overflow-hidden rounded-[1.75rem] border border-line bg-card p-6 sm:p-8"
          >
            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs tracking-[0.16em] text-sage uppercase">
                <span className="text-butter">{item.n} /</span> {item.tag}
              </p>
              <h3 className="mt-3 text-2xl leading-tight font-extrabold tracking-[-0.035em] text-ink sm:text-[1.7rem]">
                {item.title}
              </h3>
              <p className="mt-3 leading-relaxed text-sage">{item.body}</p>
            </div>
            <Badge kind={item.sticker} rot={item.rot} className="h-20 w-20 sm:h-24 sm:w-24" />
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Tracks                                                              */
/* ------------------------------------------------------------------ */

const TRACKS = [
  {
    title: "Best First-Time Hack",
    flag: "Headline Prize",
    body: "Reserved exclusively for teams where members have never competed in a hackathon before.",
    sticker: "trophy",
    rot: -10,
    featured: true,
  },
  {
    title: "Best AI for Social Good",
    body: "Most impactful, practical project solving a real community, school, or nonprofit challenge.",
    sticker: "bot",
    rot: 8,
  },
  {
    title: "Best Design & UX",
    body: "Cleanest, most intuitive, and thoughtful user experience.",
    sticker: "pencil",
    rot: 0,
  },
] satisfies {
  title: string;
  flag?: string;
  body: string;
  sticker: StickerKind;
  rot: number;
  featured?: boolean;
}[];

export function Tracks() {
  return (
    <Section
      id="tracks"
      eyebrow="Prize tracks"
      title={
        <>
          Three ways to win
          <Dot />
        </>
      }
      intro="Judging rewards impact and care, not years of experience."
    >
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
        {TRACKS.map((t, i) => {
          const featured = "featured" in t && t.featured;
          return (
            <motion.article
              key={t.title}
              {...reveal}
              transition={revealDelay(i)}
              className={`card-hover relative flex flex-col rounded-[1.75rem] border p-7 sm:p-8 ${
                featured ? "border-butter/60 bg-[#262F22]" : "border-line bg-card"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <Badge kind={t.sticker} rot={t.rot} className="h-20 w-20" />
                {"flag" in t && (
                  <span className="rounded-full bg-butter px-3 py-1 font-mono text-[0.65rem] font-bold tracking-[0.14em] text-bg uppercase">
                    {t.flag}
                  </span>
                )}
              </div>
              <h3 className="mt-6 text-2xl font-extrabold tracking-[-0.035em] text-ink">{t.title}</h3>
              <p className="mt-3 leading-relaxed text-sage">{t.body}</p>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Schedule                                                            */
/* ------------------------------------------------------------------ */

const SCHEDULE = [
  {
    time: "9:30 AM",
    title: "Check-In, Morning Snacks & Low-Pressure Team Mixer",
    note: "Teams of 1–4; solo signups welcome.",
  },
  { time: "10:00 AM", title: "Opening & “Zero-to-Live-App” Beginner Workshop" },
  { time: "10:45 AM", title: "Hacking Begins", note: "1-on-1 mentor check-ins all day." },
  { time: "1:00 PM", title: "Free Pizza Lunch Break" },
  {
    time: "4:45 PM",
    title: "Casual Table Demos",
    note: "Science-fair style — no stressful stage pitch required for everyone.",
  },
  { time: "5:30 PM", title: "Finalist Showcase & Awards", highlight: true },
];

export function Schedule() {
  return (
    <Section
      id="schedule"
      eyebrow="Sample day schedule"
      title={
        <>
          One Saturday, start to ship
          <Dot />
        </>
      }
    >
      <motion.div {...reveal} className="rounded-[1.75rem] border border-line bg-card p-3 sm:p-5">
        <div className="flex items-center justify-between px-3 pt-2 pb-4 font-mono text-[0.68rem] tracking-[0.16em] text-sage uppercase sm:px-4">
          <span>Saturday · Spring 2027</span>
          <span className="hidden sm:inline">Times subject to change</span>
        </div>
        <ol className="relative">
          {SCHEDULE.map((row, i) => (
            <motion.li
              key={row.time}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: DURATION.base, ease: EASE_OUT, delay: 0.1 + i * 0.06 }}
              className="grid grid-cols-[5.25rem_1fr] items-baseline gap-x-4 border-t border-line px-3 py-5 sm:grid-cols-[8rem_1fr] sm:gap-x-8 sm:px-4"
            >
              <time className="font-mono text-sm font-bold text-butter tabular-nums sm:text-base">{row.time}</time>
              <div>
                <p
                  className={`text-lg font-bold tracking-[-0.02em] sm:text-xl ${row.highlight ? "text-butter" : "text-ink"}`}
                >
                  {row.title}
                </p>
                {row.note && <p className="mt-1 text-sage">{row.note}</p>}
              </div>
            </motion.li>
          ))}
        </ol>
      </motion.div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

const FAQS = [
  {
    q: "Do I need to know how to code?",
    a: "Not at all. We start with a beginner workshop, provide starter templates, and help you build your first working app from scratch.",
  },
  {
    q: "How much does it cost?",
    a: "$0. Admission, workshops, lunch, snacks, and stickers are 100% free.",
  },
  {
    q: "Do I need a team beforehand?",
    a: "No — sign up solo and match with teammates during our morning mixer, or bring up to 3 friends.",
  },
  {
    q: "Who can attend?",
    a: "South Bay high schoolers (grades 9–12) — no experience needed.",
  },
];

function FaqItem({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div
      className={`rounded-3xl border bg-card transition-colors duration-300 ${open ? "border-white/15" : "border-line hover:border-white/10"}`}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="group flex w-full items-center justify-between gap-4 rounded-3xl px-6 py-5 text-left sm:px-7 sm:py-6"
      >
        <span className="text-lg font-bold tracking-[-0.02em] text-ink sm:text-xl">{q}</span>
        <motion.span
          aria-hidden
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: DURATION.fast + 0.05, ease: EASE_OUT }}
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
            open ? "bg-butter text-bg" : "bg-white/5 text-ink group-hover:bg-white/10"
          }`}
        >
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
          >
            <path d="M8 2.5v11M2.5 8h11" />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: "auto",
              opacity: 1,
              transition: { height: { duration: 0.4, ease: EASE_OUT }, opacity: { duration: 0.3, delay: 0.08 } },
            }}
            exit={{
              height: 0,
              opacity: 0,
              transition: { height: { duration: 0.32, ease: EASE_OUT }, opacity: { duration: 0.15 } },
            }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 leading-relaxed text-sage sm:px-7">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Faq({ contactEmail }: { contactEmail: string }) {
  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title={
        <>
          Questions, answered
          <Dot />
        </>
      }
    >
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-6">
        <div className="grid gap-3">
          {FAQS.map((f, i) => (
            <motion.div key={f.q} {...reveal} transition={revealDelay(i)}>
              <FaqItem q={f.q} a={f.a} defaultOpen={i === 0} />
            </motion.div>
          ))}
        </div>
        <motion.aside
          {...reveal}
          transition={revealDelay(2)}
          className="relative overflow-hidden rounded-3xl border border-line bg-card p-7"
        >
          <Badge kind="bot" rot={-8} className="h-20 w-20" />
          <p className="mt-5 text-xl font-extrabold tracking-[-0.03em] text-ink">Still have questions?</p>
          <p className="mt-2 leading-relaxed text-sage">Parents, teachers and students — we're happy to help.</p>
          <a
            href={`mailto:${contactEmail}`}
            className="mt-5 inline-block font-mono text-sm font-bold break-all text-butter underline decoration-butter/40 decoration-2 underline-offset-4 transition-colors hover:decoration-butter"
          >
            {contactEmail}
          </a>
        </motion.aside>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Sponsors                                                            */
/* ------------------------------------------------------------------ */

export function Sponsors({ sponsorEmail, prospectusUrl }: { sponsorEmail: string; prospectusUrl: string }) {
  const mailto = `mailto:${sponsorEmail}?subject=Sponsoring%20SouthBay%20Hacks`;
  return (
    <section id="sponsors" className="scroll-mt-6 px-4 py-20 sm:px-8 sm:py-28">
      <motion.div
        {...reveal}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-butter p-7 text-bg sm:rounded-[2.5rem] sm:p-14"
      >
        <div aria-hidden className="pointer-events-none absolute -top-6 -right-6 hidden h-40 w-40 rotate-12 sm:block">
          <StickerArt kind="heart" />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute right-28 -bottom-8 hidden h-32 w-32 -rotate-12 md:block"
        >
          <StickerArt kind="rocket" />
        </div>

        <p className="font-mono text-xs font-bold tracking-[0.2em] uppercase">Sponsors</p>
        <h2 className="mt-4 max-w-3xl text-4xl leading-[0.95] font-extrabold text-balance tracking-[-0.045em] sm:text-6xl">
          Help keep it 100% free.
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-bg/80">
          Every dollar goes straight to the day: lunch and snacks, swag and die-cut stickers, prizes for first-time
          builders, and venue costs — so 30–50 South Bay high schoolers can build their first project without paying a cent.
        </p>

        <div className="mt-8 max-w-3xl rounded-2xl bg-bg/90 p-5 text-sm leading-relaxed text-ink sm:p-6 sm:text-base">
          <p>
            Fiscally sponsored by <strong className="font-bold">The Hack Foundation (d.b.a. Hack Club)</strong>, a
            501(c)(3) nonprofit (EIN: <span className="font-mono">81-2908499</span>) via HCB—all contributions are
            100% tax-deductible.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <a
            href={mailto}
            className="btn-press btn-press-soft inline-flex items-center justify-center rounded-full bg-bg px-6 py-3.5 font-extrabold text-butter"
          >
            Request Sponsorship Prospectus →
          </a>
          <a href={mailto} className="font-mono text-sm font-bold break-all underline decoration-2 underline-offset-4">
            {sponsorEmail}
          </a>
          {prospectusUrl && (
            <a
              href={prospectusUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm font-bold text-bg/70 underline decoration-1 underline-offset-4 hover:text-bg"
            >
              View prospectus (PDF)
            </a>
          )}
        </div>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export function Footer({ waitlistUrl, sponsorEmail }: { waitlistUrl: string; sponsorEmail: string }) {
  return (
    <footer className="px-4 pt-10 pb-32 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          {...reveal}
          className="flex flex-col items-start justify-between gap-6 border-t border-line pt-12 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-3xl font-extrabold tracking-[-0.045em] sm:text-5xl">
              Ready to build something that helps
              <Dot />
            </p>
            <p className="mt-3 text-sage">
              Spots are limited — join the waitlist to hear first when registration opens.
            </p>
          </div>
          <a
            href={waitlistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press shrink-0 rounded-full bg-butter px-7 py-3.5 font-extrabold text-bg"
          >
            Join Waitlist
          </a>
        </motion.div>
        <div className="mt-14 flex flex-col justify-between gap-3 font-mono text-xs text-sage sm:flex-row">
          <span>
            <span className="font-display text-base font-extrabold tracking-[-0.05em] text-ink">
              southbay
              <Dot />
            </span>{" "}
            © {new Date().getFullYear()} SouthBay Hacks · A Hack Club event
          </span>
          <a href={`mailto:${sponsorEmail}`} className="hover:text-ink">
            {sponsorEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
