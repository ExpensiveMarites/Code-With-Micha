import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { PROFILE, SECTIONS, type SectionId } from "./data/portfolio";
import { use3D } from "./lib/use3d";
import { AboutPanel, ContactPanel, FunPanel, ProjectsPanel, QuestsPanel, SkillsPanel } from "./components/Panels";

const Scene = lazy(() => import("./room/Scene"));

function useCompact() {
  const [c, setC] = useState(() => window.matchMedia("(max-width: 767px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const on = () => setC(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return c;
}

export default function App() {
  const live = use3D();
  const compact = useCompact();
  const reduce = useReducedMotion();
  const [night, setNight] = useState(() => {
    const h = new Date().getHours();
    return h >= 18 || h < 6;
  });
  const [active, setActive] = useState<SectionId | null>(null);
  const [menu, setMenu] = useState(false);
  const [ready, setReady] = useState(false);
  const [need, setNeed] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const open = useCallback((id: SectionId) => {
    setMenu(false);
    setActive(id);
  }, []);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActive(null);
        setMenu(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (active) panelRef.current?.focus();
  }, [active]);

  const accept = (serviceId: string) => {
    setNeed(serviceId);
    setActive("contact");
  };

  const light = !night;
  const fg = light ? "text-ink" : "text-cream";

  return (
    <div className={`fixed inset-0 overflow-hidden ${light ? "bg-[#f6e7d3]" : "bg-[#0b0e1c]"}`}>
      {/* 3D room */}
      {live && (
        <div className="absolute inset-0" aria-hidden="true">
          <Suspense fallback={null}>
            <Scene night={night} active={active} onSelect={open} onReady={onReady} compact={compact} />
          </Suspense>
        </div>
      )}

      {/* loader */}
      <AnimatePresence>
        {live && !ready && (
          <motion.div
            className="absolute inset-0 z-40 grid place-items-center bg-ink text-cream"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center">
              <p className="text-5xl font-extrabold tracking-[-0.04em]">
                micha<span className="text-hot">.</span>
              </p>
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.3em] text-cream/60">setting up the room…</p>
              <div className="mx-auto mt-5 h-1 w-40 overflow-hidden rounded-full bg-cream/15">
                <div className="h-full w-1/2 animate-[load_1.1s_ease-in-out_infinite] rounded-full bg-hot" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* top bar */}
      <header className={`pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between gap-4 p-4 md:p-7 ${fg}`}>
        <motion.div
          className={`pointer-events-auto rounded-2xl border-2 px-4 py-3 md:px-5 md:py-4 ${
            light ? "border-ink bg-cream text-ink shadow-[5px_5px_0_#141418]" : "border-cream/80 bg-ink text-cream shadow-[5px_5px_0_#ff6a2b]"
          }`}
          initial={reduce ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h1 className="text-[1.9rem] font-extrabold leading-[0.9] tracking-[-0.045em] md:text-5xl">
            Micha
            <br />
            Raquin<span className="text-hot">.</span>
          </h1>
          <p className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] opacity-70 max-md:hidden md:text-xs">
            Full-stack developer · Cavite, PH
          </p>
          <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-hot px-3 py-1 text-xs font-extrabold text-ink md:mt-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-ink" /> <span className="md:hidden">Available for work</span>
            <span className="hidden md:inline">{PROFILE.available}</span>
          </p>
        </motion.div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setNight((n) => !n)}
            aria-label={night ? "Switch to day" : "Switch to night"}
            className={`grid h-11 w-11 place-items-center rounded-full border-2 transition hover:rotate-12 ${
              light ? "border-ink bg-cream" : "border-cream/70 bg-ink"
            }`}
          >
            {night ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-controls="site-menu"
            className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-ink bg-ink px-4 text-sm font-extrabold text-cream"
          >
            {menu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />} Menu
          </button>
        </div>
      </header>

      {/* menu / no-3D index */}
      <AnimatePresence>
        {(menu || !live) && (
          <motion.nav
            id="site-menu"
            aria-label="Sections"
            initial={live ? { opacity: 0, y: -10 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`absolute z-30 ${
              live ? "right-4 top-20 w-[min(92vw,340px)] md:right-7 md:top-24" : "inset-x-4 top-56 md:inset-x-auto md:left-7 md:top-64 md:w-[420px]"
            }`}
          >
            <ul className="overflow-hidden rounded-2xl border-2 border-ink bg-cream text-ink shadow-[6px_6px_0_#ff6a2b]">
              {SECTIONS.map((s, i) => (
                <li key={s.id} className="border-b-2 border-ink last:border-b-0">
                  <button type="button" onClick={() => open(s.id)} className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition hover:bg-hot">
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-ink/50">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-lg font-extrabold">{s.label}</span>
                    </span>
                    {live && <span className="text-xs font-bold text-ink/50">{s.object}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* bottom bar */}
      <footer className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 p-4 md:p-7 ${fg}`}>
        {live && !active && (
          <p className={`max-w-[16rem] rounded-full px-3 py-1.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.15em] max-md:hidden ${light ? "bg-cream/80" : "bg-ink/70"}`}>
            {compact ? "Drag to look around · tap the glowing dots" : "Drag to look around · click the glowing dots to explore"}
          </p>
        )}
        <div className="pointer-events-auto ml-auto flex gap-2 whitespace-nowrap">
          <a href={PROFILE.resume} download className={`btn-ghost ${light ? "" : "!border-cream/70 !text-cream"}`}>
            Résumé
          </a>
          <button type="button" onClick={() => open("contact")} className="btn-hot">
            Hire me
          </button>
        </div>
      </footer>

      {/* panel */}
      <AnimatePresence>
        {active && (
          <motion.aside
            key="panel"
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="false"
            aria-label={SECTIONS.find((s) => s.id === active)?.label}
            initial={compact ? { y: "100%" } : { x: "105%" }}
            animate={compact ? { y: 0 } : { x: 0 }}
            exit={compact ? { y: "100%" } : { x: "105%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="absolute z-50 overflow-y-auto border-ink bg-cream text-ink outline-none max-md:inset-x-0 max-md:bottom-0 max-md:h-[78svh] max-md:rounded-t-3xl max-md:border-t-2 md:bottom-4 md:right-4 md:top-4 md:w-[min(46vw,620px)] md:rounded-3xl md:border-2 md:shadow-[8px_8px_0_#ff6a2b]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b-2 border-ink bg-cream/95 px-6 py-3 backdrop-blur">
              <div className="flex gap-1.5 overflow-x-auto">
                {SECTIONS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActive(s.id)}
                    aria-current={active === s.id ? "page" : undefined}
                    className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-extrabold transition ${
                      active === s.id ? "bg-ink text-cream" : "hover:bg-ink/10"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => setActive(null)} aria-label="Close panel" className="ml-3 grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink transition hover:rotate-90 hover:bg-hot">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="px-6 pb-12 pt-8 sm:px-8">
              {active === "projects" && <ProjectsPanel />}
              {active === "about" && <AboutPanel />}
              {active === "skills" && <SkillsPanel />}
              {active === "quests" && <QuestsPanel onAccept={accept} />}
              {active === "contact" && <ContactPanel need={need} setNeed={setNeed} />}
              {active === "fun" && <FunPanel />}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
