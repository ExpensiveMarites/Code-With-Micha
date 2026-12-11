import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Code2, LayoutDashboard, Layers, Globe, Workflow } from "lucide-react";
import { EXPERIENCE, PROCESS, PROJECTS, SERVICES, SKILLS, STATS } from "../data/portfolio";
import { Pill, Reveal, Section } from "./ui";

export function About() {
  return (
    <Section id="about" index="01" label="About">
      <Reveal className="space-y-4 leading-relaxed">
        <p>
          I&apos;m a <span className="font-medium text-text">full-stack developer</span> and Computer
          Engineering graduate from Cavite, Philippines. I enjoy figuring out what people actually need and
          turning it into software that is <span className="font-medium text-text">clear to use and easy to maintain</span>.
        </p>
        <p>
          During my internship at <span className="font-medium text-text">Elizabeth Seton School</span>, I
          built modules for a school-wide ERP with React, ASP.NET Core and SQL Server, and rebuilt the
          school&apos;s website, which I also deployed on AWS. On my own I&apos;ve built a registration
          platform with <span className="font-medium text-text">Stripe payments and Supabase</span>, a movie
          discovery app, and the automation behind this site&apos;s contact form.
        </p>
        <p>
          I use AI tools every day to move faster, but I always own the decisions and the quality of what
          I ship.
        </p>
      </Reveal>

      <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.05} className="bg-bg p-4">
            <dt className="sr-only">{s.label}</dt>
            <dd className="text-2xl font-bold tracking-tight text-text">{s.value}</dd>
            <dd className="mt-1 text-xs leading-snug text-dim">{s.label}</dd>
          </Reveal>
        ))}
      </dl>

      <div className="mt-10 space-y-5">
        {SKILLS.map((g) => (
          <div key={g.group}>
            <p className="font-mono text-xs uppercase tracking-wider text-dim">{g.group}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {g.items.map((it) => (
                <li key={it}>
                  <Pill>{it}</Pill>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

const ICONS: Record<string, typeof Globe> = {
  website: Globe,
  webapp: Layers,
  system: LayoutDashboard,
  automation: Workflow,
  frontend: Code2,
};

export function Services({ onPick }: { onPick: (serviceId: string) => void }) {
  const [openId, setOpenId] = useState<string>(SERVICES[1].id);

  return (
    <Section id="services" index="02" label="What I offer">
      <Reveal>
        <p className="mb-8 leading-relaxed">
          Here&apos;s how I can help. Open a service to see what you get, then start a project with one click.
        </p>
      </Reveal>

      <ul className="space-y-3">
        {SERVICES.map((s, i) => {
          const Icon = ICONS[s.id] ?? Globe;
          const open = openId === s.id;
          const proof = PROJECTS.find((p) => p.id === s.proofId);
          return (
            <Reveal key={s.id} delay={i * 0.04}>
              <li
                className={`rounded-xl border transition-colors ${
                  open ? "border-accent/40 bg-panel" : "border-line hover:border-dim/60 hover:bg-panel/60"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`svc-${s.id}`}
                  onClick={() => setOpenId(open ? "" : s.id)}
                  className="flex w-full items-center gap-4 p-5 text-left"
                >
                  <span
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg border ${
                      open ? "border-accent/40 bg-accent-deep text-accent" : "border-line text-soft"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-text">{s.label}</span>
                    <span className="mt-0.5 block truncate text-sm text-dim">{s.headline}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`font-mono text-lg text-dim transition-transform duration-300 ${open ? "rotate-45 text-accent" : ""}`}
                  >
                    +
                  </span>
                </button>

                {open && (
                  <div id={`svc-${s.id}`} className="border-t border-line px-5 pb-6 pt-5">
                    <p className="leading-relaxed">{s.pitch}</p>
                    <p className="mt-3 text-sm">
                      <span className="font-medium text-text">Great for:</span> {s.forWho}
                    </p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex gap-2 text-sm leading-snug">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          {d}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {s.stack.map((t) => (
                        <li key={t}>
                          <Pill>{t}</Pill>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <button
                        type="button"
                        onClick={() => onPick(s.id)}
                        className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-bg transition hover:brightness-110"
                      >
                        Start this project <ArrowRight className="h-4 w-4" />
                      </button>
                      {proof && (
                        <a href={`#project-${proof.id}`} className="group inline-flex items-center gap-1.5 text-sm font-medium text-text hover:text-accent">
                          See proof: {proof.title}
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </li>
            </Reveal>
          );
        })}
      </ul>

      <div className="mt-14">
        <p className="font-mono text-xs uppercase tracking-wider text-dim">How we&apos;ll work together</p>
        <ol className="mt-5 grid gap-6 sm:grid-cols-2">
          {PROCESS.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.05}>
              <li className="flex gap-4">
                <span className="font-mono text-sm text-accent">0{i + 1}</span>
                <div>
                  <p className="font-semibold text-text">{p.step}</p>
                  <p className="mt-1 text-sm leading-relaxed">{p.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" index="04" label="Experience">
      <ol className="group/list space-y-4">
        {EXPERIENCE.map((e, i) => (
          <Reveal key={e.title} delay={i * 0.05}>
            <li className="grid gap-2 rounded-xl p-0 transition sm:grid-cols-8 sm:gap-6 lg:p-5 lg:hover:bg-panel lg:group-hover/list:opacity-60 lg:hover:!opacity-100">
              <p className="mt-1 font-mono text-xs uppercase tracking-wide text-dim sm:col-span-2">{e.period}</p>
              <div className="sm:col-span-6">
                <h3 className="font-semibold leading-snug text-text">{e.title}</h3>
                <p className="text-sm text-soft">{e.org}</p>
                {e.points.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <span aria-hidden="true" className="text-accent">▹</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
      <a
        href="/michaela-resume.pdf"
        download
        className="group mt-10 inline-flex items-center gap-1.5 font-semibold text-text hover:text-accent"
      >
        Download full résumé
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </Section>
  );
}
