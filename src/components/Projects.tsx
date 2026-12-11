import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Lock, X } from "lucide-react";
import { PROJECTS, type Project } from "../data/portfolio";
import { Pill, Reveal, Section } from "./ui";

export default function Projects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = PROJECTS.find((p) => p.id === openId) ?? null;

  return (
    <Section id="projects" index="03" label="Projects">
      <ul className="group/list space-y-4">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.04}>
            <li id={`project-${p.id}`} className="scroll-mt-28">
              <button
                type="button"
                onClick={() => setOpenId(p.id)}
                className="group grid w-full gap-4 rounded-xl p-0 text-left transition sm:grid-cols-8 sm:gap-6 lg:p-5 lg:hover:bg-panel lg:group-hover/list:opacity-60 lg:hover:!opacity-100"
              >
                <div className="order-2 sm:order-1 sm:col-span-3">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full rounded-lg border border-line object-cover object-top"
                  />
                </div>
                <div className="order-1 sm:order-2 sm:col-span-5">
                  <p className="font-mono text-xs uppercase tracking-wide text-dim">{p.category}</p>
                  <h3 className="mt-1 inline-flex items-baseline gap-1 font-semibold leading-snug text-text group-hover:text-accent">
                    {p.title}
                    <ArrowUpRight className="h-4 w-4 shrink-0 translate-y-0.5" />
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed">{p.summary}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {p.tech.slice(0, 5).map((t) => (
                      <li key={t}>
                        <Pill>{t}</Pill>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs font-medium text-accent">Read case study →</p>
                </div>
              </button>
            </li>
          </Reveal>
        ))}
      </ul>

      <AnimatePresence>
        {open && <CaseStudy key={open.id} project={open} onClose={() => setOpenId(null)} />}
      </AnimatePresence>
    </Section>
  );
}

function CaseStudy({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        onClick={(e) => e.stopPropagation()}
        initial={reduce ? false : { y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={reduce ? { opacity: 0 } : { y: 30, opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl border border-line bg-panel sm:rounded-2xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-line bg-bg/80 text-text backdrop-blur transition hover:border-accent hover:text-accent"
        >
          <X className="h-5 w-5" />
        </button>

        <img src={p.image} alt={p.imageAlt} className="aspect-[16/8] w-full border-b border-line object-cover object-top" />

        <div className="p-6 sm:p-9">
          <p className="font-mono text-xs uppercase tracking-wide text-accent">{p.category}</p>
          <h3 id="case-title" className="mt-2 text-3xl font-bold tracking-tight text-text">
            {p.title}
          </h3>
          <p className="mt-3 leading-relaxed">{p.summary}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {p.tech.map((t) => (
              <li key={t}>
                <Pill>{t}</Pill>
              </li>
            ))}
          </ul>

          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["01 · Challenge", p.challenge],
              ["02 · What I did", p.solution],
              ["03 · Result", p.outcome],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-line bg-bg p-5">
                <dt className="font-mono text-xs uppercase tracking-wide text-accent">{k}</dt>
                <dd className="mt-2 text-sm leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 grid gap-6 sm:grid-cols-5">
            <div className="sm:col-span-2">
              <p className="font-mono text-xs uppercase tracking-wide text-dim">My role</p>
              <p className="mt-1 font-semibold text-text">{p.role}</p>
            </div>
            <div className="sm:col-span-3">
              <p className="font-mono text-xs uppercase tracking-wide text-dim">Highlights</p>
              <ul className="mt-2 space-y-2 text-sm leading-relaxed">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span aria-hidden="true" className="text-accent">▹</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {p.links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                onClick={l.url.startsWith("#") ? onClose : undefined}
                {...(l.url.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-bg transition hover:brightness-110"
              >
                {l.label} <ArrowUpRight className="h-4 w-4" />
              </a>
            ))}
            {p.note && (
              <span className="inline-flex items-center gap-1.5 text-sm text-dim">
                <Lock className="h-4 w-4" /> {p.note}
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
