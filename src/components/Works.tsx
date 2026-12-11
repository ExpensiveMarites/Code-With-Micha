import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Lock, X } from "lucide-react";
import { PROJECTS, type Project } from "../data/portfolio";
import { Device, FadeUp, Stamp, TextReveal } from "./ui";

export default function Works() {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = PROJECTS.find((p) => p.id === openId) ?? null;

  return (
    <div id="work">
      <div className="px-5 pb-10 pt-24 md:px-10 md:pt-40">
        <p className="font-mono text-xs uppercase tracking-widest text-mute">(Selected work · {PROJECTS.length})</p>
        <h2 className="mt-4 text-5xl font-semibold tracking-[-0.04em] md:text-7xl">
          <TextReveal inView lines={[<>Things I&apos;ve <span className="font-serif font-normal italic">shipped</span></>]} />
        </h2>
      </div>
      {PROJECTS.map((p, i) => (
        <ProjectSection key={p.id} project={p} index={i} onOpen={() => setOpenId(p.id)} />
      ))}
      <AnimatePresence>{open && <CaseStudy key={open.id} project={open} onClose={() => setOpenId(null)} />}</AnimatePresence>
    </div>
  );
}

function ProjectSection({ project: p, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["12%", "-55%"]);
  const deviceY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -80]);
  const flip = index % 2 === 1;

  return (
    <section
      ref={ref}
      id={`project-${p.id}`}
      aria-labelledby={`${p.id}-title`}
      className="relative overflow-hidden"
      style={{ background: p.color }}
    >
      {/* giant sliding title */}
      <div className="pointer-events-none relative z-10 pt-16 md:pt-24" aria-hidden="true">
        <motion.p
          style={{ x }}
          className="whitespace-nowrap text-[22vw] font-semibold leading-[0.85] tracking-[-0.05em] text-paper/95 md:text-[15vw]"
        >
          {p.title} <span className="font-serif font-normal italic">—</span>
        </motion.p>
      </div>

      <div className="relative grid gap-6 px-5 pb-16 md:grid-cols-12 md:px-10 md:pb-24">
        <motion.div style={{ y: deviceY }} className={`h-[46vh] md:col-span-7 md:h-[70vh] ${flip ? "md:order-2" : ""}`}>
          <Device
            kind={p.device}
            screens={[p.image]}
            tint={p.color}
            alt={p.imageAlt}
            className="h-full w-full"
          />
        </motion.div>

        <div className={`relative z-10 flex flex-col justify-end md:col-span-5 ${flip ? "md:order-1" : ""}`}>
          <FadeUp>
            <p className="font-mono text-xs uppercase tracking-widest text-paper/70">
              {String(index + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")} · {p.category}
            </p>
            <h3 id={`${p.id}-title`} className="mt-3 text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
              {p.title}
            </h3>
            <p className="mt-4 max-w-md text-lg leading-snug text-paper/85">{p.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {p.tech.slice(0, 6).map((t) => (
                <li key={t} className="rounded-full border border-paper/30 px-3 py-1 font-mono text-[11px] uppercase tracking-wide">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Stamp text="View case study" label={`View the ${p.title} case study`} onClick={onOpen} />
              <div className="flex flex-col gap-2">
                {p.links
                  .filter((l) => l.url.startsWith("http"))
                  .map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1.5 text-sm font-medium"
                    >
                      <span className="border-b border-paper/40 group-hover:border-paper">{l.label}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ))}
                {p.note && (
                  <span className="inline-flex items-center gap-1.5 text-sm text-paper/70">
                    <Lock className="h-3.5 w-3.5" /> {p.note}
                  </span>
                )}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function CaseStudy({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("lenis-stopped");
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("lenis-stopped");
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-title"
      data-lenis-prevent
      className="fixed inset-0 z-[70] overflow-y-auto"
      style={{ background: p.color }}
      initial={reduce ? { opacity: 0 } : { clipPath: "inset(100% 0 0 0)" }}
      animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0 0 0)" }}
      exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="fixed right-5 top-5 z-10 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 font-mono text-xs uppercase tracking-widest text-ink md:right-10"
      >
        Close <X className="h-4 w-4" />
      </button>

      <div className="px-5 pb-24 pt-24 md:px-10">
        <p className="font-mono text-xs uppercase tracking-widest text-paper/70">{p.category}</p>
        <h2 id="case-title" className="mt-4 max-w-5xl text-6xl font-semibold leading-[0.9] tracking-[-0.045em] md:text-[8vw]">
          <TextReveal lines={[p.title]} delay={0.4} />
        </h2>
        <p className="mt-8 max-w-2xl text-xl leading-snug text-paper/85">{p.summary}</p>

        <img src={p.image} alt={p.imageAlt} className="mt-12 w-full rounded-2xl border border-paper/15 object-cover object-top shadow-2xl md:max-h-[80vh]" />

        <dl className="mt-16 grid gap-10 md:grid-cols-3">
          {[
            ["The challenge", p.challenge],
            ["What I did", p.solution],
            ["The result", p.outcome],
          ].map(([k, v], i) => (
            <div key={k} className="border-t border-paper/25 pt-5">
              <dt className="font-mono text-xs uppercase tracking-widest text-paper/70">
                {String(i + 1).padStart(2, "0")} — {k}
              </dt>
              <dd className="mt-4 text-xl leading-snug">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-10 md:grid-cols-3">
          <div className="border-t border-paper/25 pt-5">
            <p className="font-mono text-xs uppercase tracking-widest text-paper/70">Role</p>
            <p className="mt-4 text-xl">{p.role}</p>
          </div>
          <div className="border-t border-paper/25 pt-5 md:col-span-2">
            <p className="font-mono text-xs uppercase tracking-widest text-paper/70">Highlights</p>
            <ul className="mt-4 space-y-2 text-lg leading-snug">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span aria-hidden="true">↳</span>
                  {h}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li key={t} className="rounded-full border border-paper/30 px-3 py-1 font-mono text-[11px] uppercase tracking-wide">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap gap-3">
          {p.links.map((l) => (
            <a
              key={l.url}
              href={l.url}
              onClick={l.url.startsWith("#") ? onClose : undefined}
              {...(l.url.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 font-medium text-ink transition hover:opacity-85"
            >
              {l.label} <ArrowUpRight className="h-4 w-4" />
            </a>
          ))}
          {p.note && (
            <span className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-3 text-paper/80">
              <Lock className="h-4 w-4" /> {p.note}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
