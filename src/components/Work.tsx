import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Lock, Plus } from "lucide-react";
import { PROJECTS, type Project } from "../data/portfolio";
import { Reveal, SectionHeader, Tag } from "./ui";

export default function Work() {
  return (
    <section
      id="work"
      className="border-t border-line px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="01"
          label="Selected work"
          title={
            <>
              Projects I&apos;ve{" "}
              <span className="font-serif font-normal italic text-accent">
                built
              </span>
            </>
          }
          intro="A mix of personal projects and production work from my internship. Open any project for the full story."
        />
        <div className="flex flex-col gap-8 md:gap-10">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project: p,
  index,
}: {
  project: Project;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const flip = index % 2 === 1;
  const detailsId = `${p.id}-details`;

  return (
    <Reveal>
      <article className="overflow-hidden rounded-[1.75rem] border border-line bg-card">
        <div className="grid md:grid-cols-12">
          <div
            className={`relative overflow-hidden border-line bg-paper md:col-span-7 ${
              flip ? "md:order-2 md:border-l" : "md:border-r"
            } border-b md:border-b-0`}
          >
            <img
              src={p.image}
              alt={p.imageAlt}
              loading="lazy"
              className="aspect-[16/10] h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>

          <div className="flex flex-col p-6 sm:p-8 md:col-span-5">
            <p className="text-xs font-medium uppercase tracking-wider text-faint">
              {p.category}
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
              {p.title}
            </h3>
            <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>

            <ul
              className="mt-5 flex flex-wrap gap-1.5"
              aria-label="Technologies"
            >
              {p.tech.map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-7">
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls={detailsId}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink"
              >
                <Plus
                  className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
                />
                {open ? "Hide details" : "Case study"}
              </button>
              {p.links.map((l) => {
                const external = l.url.startsWith("http");
                return (
                  <a
                    key={l.url}
                    href={l.url}
                    {...(external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="inline-flex items-center gap-1 text-sm font-medium text-accent underline-offset-4 hover:underline"
                  >
                    {l.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                );
              })}
              {p.note && (
                <span className="inline-flex items-center gap-1.5 text-sm text-faint">
                  <Lock className="h-3.5 w-3.5" />
                  {p.note}
                </span>
              )}
            </div>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={detailsId}
              key="details"
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="overflow-hidden border-t border-line"
            >
              <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-12">
                <div className="md:col-span-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-faint">
                    My role
                  </p>
                  <p className="mt-2 font-medium">{p.role}</p>
                  <p className="mt-6 text-xs font-medium uppercase tracking-wider text-faint">
                    Highlights
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {p.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex gap-3 text-sm leading-relaxed text-muted"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <dl className="space-y-5 md:col-span-7">
                  {[
                    ["The challenge", p.challenge],
                    ["What I did", p.solution],
                    ["The result", p.outcome],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-display font-semibold">{k}</dt>
                      <dd className="mt-1.5 leading-relaxed text-muted">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </Reveal>
  );
}
