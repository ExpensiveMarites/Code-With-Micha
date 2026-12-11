import { EXPERIENCE, PRINCIPLES, PROCESS, SKILLS, STATS } from "../data/portfolio";
import { Mark, Reveal, SectionTitle, Star } from "./ui";

export function Stats() {
  return (
    <section aria-label="Highlights" className="px-5 pb-6 pt-16 md:px-6 md:pt-20">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06} rotate={i % 2 ? 1.5 : -1.5}>
            <div className={`pop pop-hover h-full rounded-3xl p-5 sm:p-6 ${s.color}`}>
              <p className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm font-medium leading-snug sm:text-[15px]">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="px-5 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          kicker="How we'll work"
          kickerColor="bg-lilac"
          intro="No mystery, no disappearing for weeks. Here's what working with me looks like."
        >
          Simple, <Mark color="bg-sun">friendly</Mark> process
        </SectionTitle>
        <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* dashed connector */}
          <div aria-hidden="true" className="absolute left-8 right-8 top-10 hidden border-t-[3px] border-dashed border-ink lg:block" />
          {PROCESS.map((p, i) => (
            <li key={p.step}>
              <Reveal delay={i * 0.08} rotate={[-2, 1.5, -1, 2][i]}>
                <div className={`pop pop-hover relative h-full rounded-3xl p-6 ${p.color}`}>
                  <span className="grid h-12 w-12 place-items-center rounded-full border-[2.5px] border-ink bg-cream font-display text-xl font-extrabold">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-extrabold">{p.step}</h3>
                  <p className="mt-2 leading-relaxed">{p.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="px-5 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle kicker="Experience" kickerColor="bg-mint">
          Where I&apos;ve <Mark color="bg-coral" tilt="rotate-1">learned</Mark> & worked
        </SectionTitle>
        <div className="grid gap-6 md:grid-cols-12">
          {EXPERIENCE.map((e, i) => {
            const main = e.points.length > 0;
            return (
              <Reveal
                key={e.title}
                delay={i * 0.06}
                className={main ? "md:col-span-7 md:row-span-2" : "md:col-span-5"}
              >
                <div
                  className={`pop h-full rounded-3xl p-6 sm:p-8 ${
                    main ? "bg-white" : i === 1 ? "bg-sun" : "bg-pink"
                  }`}
                >
                  <span className="inline-block rounded-full border-2 border-ink bg-cream px-3 py-1 text-sm font-bold">
                    {e.period}
                  </span>
                  <h3 className={`mt-4 font-display font-extrabold tracking-tight ${main ? "text-3xl" : "text-2xl"}`}>
                    {e.title}
                  </h3>
                  <p className="mt-1 font-medium text-muted">{e.org}</p>
                  {main && (
                    <ul className="mt-6 space-y-3">
                      {e.points.map((pt, j) => (
                        <li key={pt} className="flex gap-3 leading-relaxed">
                          <span
                            aria-hidden="true"
                            className={`mt-1 h-4 w-4 shrink-0 rounded-full border-2 border-ink ${["bg-coral", "bg-mint", "bg-sun", "bg-lilac"][j % 4]}`}
                          />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="border-y-[2.5px] border-ink bg-ink px-5 py-20 text-cream md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          kicker="Toolbox"
          kickerColor="bg-pink"
          light
          intro="The tools I reach for, all used in real projects."
        >
          My <Mark color="bg-sky" tilt="rotate-1">tech stack</Mark>
        </SectionTitle>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((s, i) => (
            <Reveal key={s.group} delay={i * 0.06} rotate={[-1.5, 1, -1, 1.5][i]}>
              <div className={`h-full rounded-3xl border-[2.5px] border-cream p-6 text-ink shadow-[5px_5px_0_#fff4e4] ${s.color}`}>
                <h3 className="font-display text-2xl font-extrabold">{s.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((it) => (
                    <li
                      key={it}
                      className="rounded-full border-2 border-ink bg-cream px-3 py-1 text-sm font-bold text-ink transition-transform hover:-rotate-3 hover:scale-105"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="relative overflow-hidden px-5 py-20 md:px-6 md:py-28">
      <Star className="absolute right-[8%] top-16 hidden h-16 w-16 animate-wiggle text-coral md:block" />
      <div className="mx-auto max-w-6xl">
        <SectionTitle kicker="About me" kickerColor="bg-sun">
          A bit about <Mark color="bg-lilac">me</Mark>
        </SectionTitle>
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="space-y-5 text-xl leading-relaxed md:col-span-7">
            <p>
              I&apos;m Micha, a Computer Engineering graduate from Cavite, Philippines. I got into
              development because I love figuring out what people actually need and turning it into
              something that just <em className="font-display font-bold not-italic text-coral">works</em>.
            </p>
            <p className="text-muted">
              During my internship I built ERP modules and rebuilt a school website used by students,
              parents and staff every day. That taught me to care about clean code, clear
              communication and the small details that make software feel finished.
            </p>
            <p className="text-muted">
              I also use AI tools every day to move faster, but I always own the decisions and the quality.
            </p>
          </Reveal>
          <div className="space-y-5 md:col-span-5">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} rotate={i % 2 ? 1.5 : -1.5}>
                <div className={`pop pop-hover rounded-3xl p-5 ${["bg-mint", "bg-pink", "bg-sun"][i]}`}>
                  <h3 className="font-display text-xl font-extrabold">{p.title}</h3>
                  <p className="mt-1.5 leading-relaxed">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
