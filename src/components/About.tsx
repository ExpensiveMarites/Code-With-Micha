import { PRINCIPLES } from "../data/portfolio";
import { Reveal, SectionHeader } from "./ui";

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-line px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="04"
          label="About"
          title={
            <>
              Software that feels{" "}
              <span className="font-serif font-normal italic text-accent">
                effortless
              </span>
            </>
          }
        />
        <div className="grid gap-6 md:grid-cols-12">
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted md:col-span-7 md:col-start-4">
            <p>
              I&apos;m a Computer Engineering graduate from Cavite, Philippines.
              I got into development because I like understanding what people
              need and turning it into tools that are simple to use.
            </p>
            <p>
              My work spans React, ASP.NET Core, SQL Server, Supabase and
              WordPress. I care about responsive design, clean architecture, and
              the small details that make a product feel finished without
              overbuilding it.
            </p>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-12">
          <div className="grid gap-8 sm:grid-cols-3 md:col-span-9 md:col-start-4">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <p className="font-serif text-3xl italic text-accent">
                  0{i + 1}
                </p>
                <h3 className="mt-3 font-display font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {p.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
