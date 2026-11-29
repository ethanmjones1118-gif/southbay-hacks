import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE_OUT, INTRO, SPRING_UI } from "../motion";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "why-come", label: "Why Come" },
  { id: "tracks", label: "Tracks" },
  { id: "schedule", label: "Schedule" },
  { id: "faq", label: "FAQ" },
  { id: "sponsors", label: "Sponsors" },
] as const;

type NavId = (typeof NAV_ITEMS)[number]["id"];

/** Which section owns the reading line (40% down the viewport). */
function currentSection(): NavId {
  const line = window.innerHeight * 0.4;
  let current: NavId = "home";
  for (const item of NAV_ITEMS) {
    const el = document.getElementById(item.id);
    if (el && el.getBoundingClientRect().top <= line) current = item.id;
  }
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  return atBottom ? NAV_ITEMS[NAV_ITEMS.length - 1].id : current;
}

export function Dock({ waitlistUrl }: { waitlistUrl: string }) {
  const [active, setActive] = useState<NavId>("home");
  const reduce = useReducedMotion();
  // While a click-initiated smooth scroll is running, hold the highlight on
  // the target instead of flickering through every section on the way.
  const locked = useRef(false);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    let raf = 0;
    let unlockTimer = 0;
    const update = () => {
      raf = 0;
      if (locked.current) return;
      setActive(currentSection());
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onScrollEnd = () => {
      locked.current = false;
      onScroll();
    };
    // Fallback for browsers without `scrollend`.
    const onScrollIdle = () => {
      window.clearTimeout(unlockTimer);
      unlockTimer = window.setTimeout(onScrollEnd, 160);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scroll", onScrollIdle, { passive: true });
    window.addEventListener("scrollend", onScrollEnd);
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(unlockTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onScrollIdle);
      window.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Keep the active pill visible when the link row scrolls on small screens.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    const target = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
    list.scrollTo({ left: target, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: NavId) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    locked.current = true;
    setActive(id);
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", id === "home" ? window.location.pathname : `#${id}`);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center px-3 sm:bottom-5">
      <motion.nav
        aria-label="Sections"
        initial={reduce ? false : { y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: DURATION.slow, ease: EASE_OUT, delay: INTRO.dock }}
        className="pointer-events-auto flex max-w-full items-center gap-1 rounded-full border border-white/10 bg-dock/85 p-1.5 shadow-[0_18px_40px_-12px_rgb(0_0_0/0.65),inset_0_1px_0_0_rgb(255_255_255/0.05)] backdrop-blur-md"
      >
        <ul
          ref={listRef}
          className="no-scrollbar relative flex min-w-0 items-center gap-0.5 overflow-x-auto [mask-image:linear-gradient(to_right,black_calc(100%-24px),transparent)] sm:[mask-image:none]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  data-id={item.id}
                  onClick={(e) => go(e, item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative block rounded-full px-3 py-2 text-[0.8rem] font-semibold transition-colors duration-300 sm:px-4 sm:text-sm ${
                    isActive ? "text-ink" : "text-sage hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dock-active"
                      className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/10"
                      transition={SPRING_UI}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <a
          href={waitlistUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-full bg-butter px-4 py-2 text-[0.8rem] font-extrabold whitespace-nowrap text-bg transition-[filter,transform] duration-200 hover:brightness-105 active:scale-[0.96] sm:text-sm"
        >
          <span className="sm:hidden">Join</span>
          <span className="hidden sm:inline">Join Waitlist</span>
        </a>
      </motion.nav>
    </div>
  );
}
