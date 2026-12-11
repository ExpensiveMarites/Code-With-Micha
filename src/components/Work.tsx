import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Lock, Plus, X } from "lucide-react";
import { PROJECTS, type Project } from "../data/portfolio";
import { Mark, Reveal, SectionTitle } from "./ui";

// Bento layout: [grid classes, tilt on hover]
const LAYOUT = [
  "md:col-span-4 md:row-span-2",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-3",
  "md:col-span-3",
];

export default function Work() {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = PROJECTS.find((p) => p.id === openId) ?? null;

  return (
    <section id="work" className="border-y-[2.5px] border-ink bg-sky px-5 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          kicker="Selected work"
          kickerColor="bg-sun"
          light
          intro="Real projects, from client websites to full-stack platforms. Tap any card to read the story behind it."
        >
          Stuff I&apos;ve <Mark color="bg-pink" tilt="rotate-1"><span className="text-ink">shipped</span></Mark>
        </SectionTitle>

        <div className="grid auto-rows-auto gap-5 md:grid-cols-6 md:gap-6">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05} className={LAYOUT[i] ?? "md:col-span-3"}>
              <ProjectTile project={p} big={i === 0} onOpen={() => setOpenId(p.id)} />
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && <CaseStudy key={open.id} project={open} onClose={() => setOpenId(null)} />}
      </AnimatePresence>
    </section>
  );
}

function ProjectTile({ project: p, big, onOpen }: { project: Project; big: boolean; onOpen: () => void }) {
  return (
    <article
      id={`project-${p.id}`}
      className={`pop pop-hover group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[1.75rem] ${p.color}`}
    >
      <button type="button" onClick={onOpen} className={`block text-left ${big ? "md:flex md:flex-1 md:flex-col" : ""}`} aria-label={`Read the ${p.title} case study`}>
        <div className={`overflow-hidden border-b-[2.5px] border-ink bg-white ${big ? "md:flex-1" : ""}`}>
          <img
            src={p.image}
            alt={p.imageAlt}
            loading="lazy"
            className={`w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04] ${
              big ? "aspect-[16/10] md:aspect-auto md:h-full md:min-h-[340px] md:object-left-top" : "aspect-[16/10]"
            }`}
          />
        </div>
      </button>
      <div className={`flex flex-col p-5 sm:p-6 ${big ? "" : "flex-1"}`}>
        <p className="text-xs font-bold uppercase tracking-wider">{p.category}</p>
        <h3 className={`mt-2 font-display font-extrabold leading-tight tracking-tight ${big ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
          {p.title}
        </h3>
        <p className={`mt-2 leading-relaxed ${big ? "text-lg" : "text-[15px]"}`}>{p.summary}</p>
        {big && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {p.tech.map((t) => (
              <li key={t} className="rounded-full border-2 border-ink bg-white/70 px-2.5 py-0.5 text-xs font-bold">
                {t}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-ink px-4 py-2 text-sm font-bold text-cream transition-transform hover:-rotate-2"
          >
            <Plus className="h-4 w-4" /> Case study
          </button>
          {p.links.map((l) => (
            <a
              key={l.url}
              href={l.url}
              {...(l.url.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-bold transition-transform hover:rotate-2"
            >
              {l.label} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))}
          {p.note && (
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-dashed border-ink px-3 py-1.5 text-sm font-medium">
              <Lock className="h-3.5 w-3.5" /> {p.note}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

function CaseStudy({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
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
        initial={reduce ? false : { y: 80, rotate: 2, scale: 0.96 }}
        animate={{ y: 0, rotate: 0, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { y: 60, opacity: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        className="pop relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[2rem] bg-cream sm:rounded-[2rem]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="pop-sm absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-sun transition-transform hover:rotate-90"
        >
          <X className="h-5 w-5" />
        </button>

        <div className={`border-b-[2.5px] border-ink ${p.color} p-4 pb-0 sm:p-6 sm:pb-0`}>
          <img
            src={p.image}
            alt={p.imageAlt}
            className="aspect-[16/9] w-full rounded-t-2xl border-[2.5px] border-b-0 border-ink object-cover object-top"
          />
        </div>

        <div className="p-6 sm:p-9">
          <p className="text-xs font-bold uppercase tracking-wider text-muted">{p.category}</p>
          <h3 id="case-title" className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {p.title}
          </h3>
          <p className="mt-3 text-lg leading-relaxed text-muted">{p.summary}</p>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {p.tech.map((t) => (
              <span key={t} className="rounded-full border-2 border-ink bg-white px-2.5 py-0.5 text-xs font-bold">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["The challenge", p.challenge, "bg-pink"],
              ["What I did", p.solution, "bg-mint"],
              ["The result", p.outcome, "bg-sun"],
            ].map(([k, v, c], i) => (
              <div
                key={k}
                className={`pop-sm rounded-2xl p-5 ${c} ${["-rotate-1", "rotate-1", "-rotate-1"][i]}`}
              >
                <p className="font-display text-lg font-extrabold">{k}</p>
                <p className="mt-2 text-[15px] leading-relaxed">{v}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-5">
            <div className="sm:col-span-2">
              <p className="text-xs font-bold uppercase tracking-wider text-muted">My role</p>
              <p className="mt-1 font-display text-lg font-bold">{p.role}</p>
            </div>
            <div className="sm:col-span-3">
              <p className="text-xs font-bold uppercase tracking-wider text-muted">Highlights</p>
              <ul className="mt-2 space-y-2">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 leading-relaxed">
                    <span className="mt-1 text-coral" aria-hidden="true">✦</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {p.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {p.links.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  onClick={l.url.startsWith("#") ? onClose : undefined}
                  {...(l.url.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="pop-sm pop-hover inline-flex items-center gap-1.5 rounded-full bg-sky px-5 py-2.5 font-bold text-white"
                >
                  {l.label} <ArrowUpRight className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
