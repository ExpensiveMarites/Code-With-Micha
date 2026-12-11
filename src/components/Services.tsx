import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { PROJECTS, SERVICES } from "../data/portfolio";
import { Mark, Reveal, SectionTitle } from "./ui";
import { startProject } from "../lib/prefill";

export default function Services() {
  const [activeId, setActiveId] = useState(SERVICES[1].id);
  const reduce = useReducedMotion();
  const active = SERVICES.find((s) => s.id === activeId)!;
  const proof = PROJECTS.find((p) => p.id === active.proofId);

  return (
    <section id="services" className="px-5 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          kicker="What I offer"
          kickerColor="bg-coral"
          intro="Pick what you're looking for. You'll see what I deliver, the tools I use, and a real project that proves I've done it before."
        >
          What do you need <Mark color="bg-mint">built?</Mark>
        </SectionTitle>

        {/* picker */}
        <Reveal>
          <div role="tablist" aria-label="Services" className="flex flex-wrap gap-3">
            {SERVICES.map((s) => {
              const on = s.id === activeId;
              return (
                <button
                  key={s.id}
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={on}
                  aria-controls="service-panel"
                  onClick={() => setActiveId(s.id)}
                  className={`pop-sm rounded-full px-5 py-3 font-display text-lg font-bold transition-all duration-300 ${
                    on
                      ? `${s.color} -translate-y-1 -rotate-2 shadow-[5px_5px_0_#1b1a1f]`
                      : "bg-cream hover:-translate-y-0.5 hover:bg-white"
                  }`}
                >
                  <span aria-hidden="true" className="mr-2">
                    {s.emoji}
                  </span>
                  {s.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* panel */}
        <div
          id="service-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="mt-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={reduce ? false : { opacity: 0, y: 24, rotate: -1 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="pop grid overflow-hidden rounded-[2rem] bg-white md:grid-cols-12"
            >
              <div className={`p-7 sm:p-10 md:col-span-7 ${active.color}`}>
                <p aria-hidden="true" className="text-5xl">
                  {active.emoji}
                </p>
                <h3 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                  {active.headline}
                </h3>
                <p className="mt-4 max-w-lg text-lg leading-relaxed">{active.pitch}</p>
                <p className="mt-5 text-sm font-bold uppercase tracking-wider">
                  Great for
                </p>
                <p className="mt-1 max-w-lg">{active.forWho}</p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {active.deliverables.map((d) => (
                    <li key={d} className="flex gap-2.5 rounded-2xl border-2 border-ink bg-white/70 p-3 text-[15px] font-medium leading-snug">
                      <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={3} />
                      {d}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => startProject(active.id)}
                  className="pop pop-hover mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-bold text-cream"
                >
                  Start this project <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-col border-t-[2.5px] border-ink p-7 sm:p-10 md:col-span-5 md:border-l-[2.5px] md:border-t-0">
                <p className="text-sm font-bold uppercase tracking-wider text-muted">Tools I use</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {active.stack.map((t) => (
                    <li key={t} className="rounded-full border-2 border-ink bg-cream px-3 py-1 text-sm font-medium">
                      {t}
                    </li>
                  ))}
                </ul>

                {proof && (
                  <>
                    <p className="mt-8 text-sm font-bold uppercase tracking-wider text-muted">
                      Proof I&apos;ve done it
                    </p>
                    <a
                      href={`#project-${proof.id}`}
                      className="group mt-3 block overflow-hidden rounded-2xl border-[2.5px] border-ink bg-cream transition-transform duration-300 hover:-rotate-1"
                    >
                      <img
                        src={proof.image}
                        alt={proof.imageAlt}
                        loading="lazy"
                        className="aspect-[16/9] w-full border-b-[2.5px] border-ink object-cover object-top"
                      />
                      <div className="flex items-center justify-between gap-3 p-4">
                        <div>
                          <p className="font-display text-lg font-bold leading-tight">{proof.title}</p>
                          <p className="mt-0.5 text-sm text-muted">{proof.category}</p>
                        </div>
                        <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                      </div>
                    </a>
                  </>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
