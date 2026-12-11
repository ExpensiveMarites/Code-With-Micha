import { EXPERIENCE, SKILLS } from "../data/portfolio";
import { Reveal, SectionHeader } from "./ui";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-line px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="02"
          label="Experience"
          title={
            <>
              Where I&apos;ve{" "}
              <span className="font-serif font-normal italic text-accent">
                worked & studied
              </span>
            </>
          }
        />
        <div className="grid gap-6 md:grid-cols-12">
          <ol className="md:col-span-9 md:col-start-4">
            {EXPERIENCE.map((e, i) => (
              <li
                key={e.title}
                className="border-t border-line py-8 first:border-t-0 first:pt-0"
              >
                <Reveal
                  delay={i * 0.05}
                  className="grid gap-2 sm:grid-cols-12 sm:gap-6"
                >
                  <p className="text-sm text-faint sm:col-span-3">{e.period}</p>
                  <div className="sm:col-span-9">
                    <h3 className="font-display text-lg font-semibold tracking-tight">
                      {e.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted">{e.org}</p>
                    {e.points.length > 0 && (
                      <ul className="mt-4 space-y-2">
                        {e.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex gap-3 leading-relaxed text-muted"
                          >
                            <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-line" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-line px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="03"
          label="Skills"
          title={
            <>
              Tools I{" "}
              <span className="font-serif font-normal italic text-accent">
                work with
              </span>
            </>
          }
          intro="The technologies I've used in real projects, grouped by where they sit in the stack."
        />
        <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((s, i) => (
            <Reveal key={s.group} delay={i * 0.05} className="bg-card p-7">
              <h3 className="font-display font-semibold">{s.group}</h3>
              <ul className="mt-4 space-y-2">
                {s.items.map((it) => (
                  <li key={it} className="text-sm text-muted">
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
