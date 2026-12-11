import { type FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Loader2 } from "lucide-react";
import profile from "../assets/profile.webp";
import { EXPERIENCE, PRINCIPLES, PROCESS, PROFILE, PROJECTS, SERVICES, SKILLS, STATS } from "../data/portfolio";
import { FadeUp, GitHubIcon, LinkedInIcon, TextReveal } from "./ui";

/* ------------------------------------------------------------------ Services */

export function Services({ onPick }: { onPick: (id: string) => void }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="services" className="relative z-10 bg-ink px-5 py-28 md:px-10 md:py-40">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-mono text-xs uppercase tracking-widest text-mute">(What I offer)</p>
          <h2 className="mt-4 text-5xl font-semibold tracking-[-0.04em] md:text-6xl">
            <TextReveal inView lines={["How I can", <span className="font-serif font-normal italic text-hot">help you</span>]} />
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-mute">
            Pick what you need to see what you get. One click starts the conversation.
          </p>
        </div>

        <ul className="border-t border-line md:col-span-8">
          {SERVICES.map((s, i) => {
            const open = openId === s.id;
            const proof = PROJECTS.find((p) => p.id === s.proofId);
            return (
              <li key={s.id} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : s.id)}
                  aria-expanded={open}
                  aria-controls={`svc-${s.id}`}
                  className="group flex w-full items-baseline gap-5 py-6 text-left md:py-8"
                >
                  <span className="w-8 font-mono text-xs text-mute">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className={`flex-1 text-3xl font-semibold tracking-[-0.03em] transition-all duration-500 md:text-5xl ${
                      open ? "text-hot" : "group-hover:translate-x-3"
                    }`}
                  >
                    {s.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`text-3xl font-light transition-transform duration-500 ${open ? "rotate-45 text-hot" : ""}`}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={`svc-${s.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-8 pb-10 pl-13 md:grid-cols-2 md:pl-13">
                        <div>
                          <p className="text-xl leading-snug">{s.pitch}</p>
                          <p className="mt-4 text-sm text-mute">
                            <span className="text-paper">Great for:</span> {s.forWho}
                          </p>
                          <button
                            type="button"
                            onClick={() => onPick(s.id)}
                            className="mt-8 inline-flex items-center gap-2 rounded-full bg-hot px-6 py-3 font-medium text-ink transition hover:brightness-110"
                          >
                            Start this project <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                        <div>
                          <ul className="space-y-2.5">
                            {s.deliverables.map((d) => (
                              <li key={d} className="flex gap-3 text-paper/85">
                                <Check className="mt-1 h-4 w-4 shrink-0 text-hot" /> {d}
                              </li>
                            ))}
                          </ul>
                          <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-mute">{s.stack.join(" · ")}</p>
                          {proof && (
                            <a href={`#project-${proof.id}`} className="group mt-4 inline-flex items-center gap-1.5 text-sm">
                              <span className="border-b border-paper/30 group-hover:border-paper">Proof: {proof.title}</span>
                              <ArrowUpRight className="h-4 w-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-28 grid gap-10 md:grid-cols-12">
        <p className="font-mono text-xs uppercase tracking-widest text-mute md:col-span-4">(How we&apos;ll work)</p>
        <ol className="grid gap-10 sm:grid-cols-2 md:col-span-8 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <FadeUp key={p.step} delay={i * 0.08}>
              <li>
                <p className="font-serif text-5xl italic text-hot">{i + 1}</p>
                <p className="mt-3 text-xl font-semibold">{p.step}</p>
                <p className="mt-2 text-sm leading-relaxed text-mute">{p.text}</p>
              </li>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ About */

export function About() {
  const skills = SKILLS.flatMap((g) => g.items);
  return (
    <section id="about" className="relative z-10 overflow-hidden bg-paper text-ink">
      <div className="border-b border-ink/10 py-6">
        <div className="flex w-max animate-marquee gap-10 motion-reduce:animate-none" aria-hidden="true">
          {[...skills, ...skills].map((s, i) => (
            <span key={i} className="flex items-center gap-10 text-4xl font-semibold tracking-[-0.03em] md:text-6xl">
              {s}
              <span className="font-serif text-hot italic">✳</span>
            </span>
          ))}
        </div>
        <p className="sr-only">Skills: {skills.join(", ")}</p>
      </div>

      <div className="grid gap-12 px-5 py-28 md:grid-cols-12 md:px-10 md:py-40">
        <div className="md:col-span-4">
          <p className="font-mono text-xs uppercase tracking-widest text-ink/50">(About me)</p>
          <FadeUp className="mt-6">
            <img
              src={profile}
              alt="Black and white portrait of Michaela Joyce Raquin"
              width={640}
              height={800}
              loading="lazy"
              className="aspect-[4/5] w-full max-w-sm rounded-2xl object-cover object-top"
            />
          </FadeUp>
        </div>
        <div className="md:col-span-8">
          <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.035em] md:text-6xl">
            <TextReveal
              inView
              lines={[
                "I'm Micha, a developer",
                <>
                  who likes turning <span className="font-serif font-normal italic text-hot">messy</span>
                </>,
                "problems into clean,",
                "useful software.",
              ]}
            />
          </h2>
          <FadeUp className="mt-10 grid gap-6 text-lg leading-relaxed text-ink/75 md:grid-cols-2">
            <p>
              I&apos;m a Computer Engineering graduate from Cavite, Philippines. During my internship I built ERP
              modules used by a whole school and rebuilt its website. On my own, I build full-stack apps with
              payments, auth and automation.
            </p>
            <p>
              I care about responsive design, clean architecture and clear communication. I use AI tools every day to
              move faster, but I always own the decisions and the quality.
            </p>
          </FadeUp>

          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-ink/10 md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-paper p-5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-4xl font-semibold tracking-[-0.03em]">{s.value}</dd>
                <dd className="mt-1 text-sm leading-snug text-ink/60">{s.label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-20">
            <p className="font-mono text-xs uppercase tracking-widest text-ink/50">(Experience)</p>
            <ol className="mt-6 border-t border-ink/15">
              {EXPERIENCE.map((e) => (
                <li key={e.title} className="grid gap-3 border-b border-ink/15 py-7 md:grid-cols-12">
                  <p className="font-mono text-xs uppercase tracking-wider text-ink/50 md:col-span-3">{e.period}</p>
                  <div className="md:col-span-9">
                    <h3 className="text-2xl font-semibold tracking-[-0.02em]">{e.title}</h3>
                    <p className="text-ink/60">{e.org}</p>
                    {e.points.length > 0 && (
                      <ul className="mt-4 space-y-1.5 text-ink/75">
                        {e.points.map((pt) => (
                          <li key={pt} className="flex gap-3">
                            <span aria-hidden="true" className="text-hot">↳</span>
                            {pt}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-20 grid gap-8 sm:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <FadeUp key={p.title} delay={i * 0.08}>
                <p className="font-serif text-2xl italic text-hot">({i + 1})</p>
                <p className="mt-2 text-lg font-semibold">{p.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink/65">{p.text}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Contact */

const WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/28702908/4hhwmm2/";
const NEEDS = [...SERVICES.map((s) => ({ id: s.id, label: s.label })), { id: "job", label: "Full-time role" }];
type Status = "idle" | "sending" | "sent" | "error";

export function Contact({ need, setNeed }: { need: string | null; setNeed: (id: string | null) => void }) {
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });
  const [status, setStatus] = useState<Status>("idle");
  const set = (key: keyof typeof form) => (value: string) => setForm((f) => ({ ...f, [key]: value }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Hidden "company" field catches bots; real visitors never fill it in.
    if (form.company) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    const needLabel = NEEDS.find((n) => n.id === need)?.label ?? "";
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: needLabel ? `[Looking for: ${needLabel}]\n\n${form.message.trim()}` : form.message.trim(),
          service: needLabel,
        }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("sent");
      setForm({ name: "", email: "", message: "", company: "" });
      setNeed(null);
    } catch (err) {
      console.error("Contact form error:", err);
      setStatus("error");
    }
  }

  const field =
    "w-full border-b border-line bg-transparent py-4 text-xl text-paper outline-none transition placeholder:text-mute/60 focus:border-hot";

  return (
    <section id="contact" className="relative z-10 bg-ink px-5 pb-10 pt-28 md:px-10 md:pt-40">
      <p className="font-mono text-xs uppercase tracking-widest text-mute">(Contact)</p>
      <h2 className="mt-4 text-[17vw] font-semibold leading-[0.85] tracking-[-0.05em] md:text-[11vw]">
        <TextReveal inView lines={["Let's", <span className="font-serif font-normal italic text-hot">talk.</span>]} />
      </h2>

      <div className="mt-16 grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <a
            href={`mailto:${PROFILE.email}`}
            className="group inline-flex items-center gap-2 break-all text-2xl font-medium md:text-3xl"
          >
            <span className="border-b border-paper/30 transition group-hover:border-hot group-hover:text-hot">{PROFILE.email}</span>
            <ArrowUpRight className="h-6 w-6 shrink-0" />
          </a>
          <p className="mt-6 max-w-sm leading-relaxed text-mute">
            Have a project or a role in mind? Tell me about it and I&apos;ll get back to you.
          </p>
          <div className="mt-8 flex gap-3">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition hover:border-paper">
              <GitHubIcon className="h-4 w-4" /> GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition hover:border-paper">
              <LinkedInIcon className="h-4 w-4" /> LinkedIn
            </a>
            <a href={PROFILE.resume} download className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition hover:border-paper">
              Résumé ↓
            </a>
          </div>
        </div>

        <div className="md:col-span-7">
          {status === "sent" ? (
            <div role="status" className="flex min-h-[360px] flex-col justify-center">
              <p className="font-serif text-6xl italic text-hot">Thank you.</p>
              <p className="mt-4 text-xl">Your message is on its way. I&apos;ll reply to your email soon.</p>
              <button type="button" onClick={() => setStatus("idle")} className="mt-8 w-max border-b border-paper/40 text-sm">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-8">
              <fieldset>
                <legend className="mb-4 font-mono text-xs uppercase tracking-widest text-mute">I&apos;m looking for</legend>
                <div className="flex flex-wrap gap-2">
                  {NEEDS.map((n) => {
                    const on = need === n.id;
                    return (
                      <button
                        key={n.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setNeed(on ? null : n.id)}
                        className={`rounded-full border px-4 py-2 text-sm transition ${
                          on ? "border-hot bg-hot text-ink" : "border-line text-paper/80 hover:border-paper"
                        }`}
                      >
                        {n.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <div className="grid gap-8 sm:grid-cols-2">
                <label className="block">
                  <span className="sr-only">Name</span>
                  <input required autoComplete="name" value={form.name} onChange={(e) => set("name")(e.target.value)} placeholder="Your name *" className={field} />
                </label>
                <label className="block">
                  <span className="sr-only">Email</span>
                  <input required type="email" autoComplete="email" value={form.email} onChange={(e) => set("email")(e.target.value)} placeholder="Your email *" className={field} />
                </label>
              </div>
              <label className="block">
                <span className="sr-only">Message</span>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => set("message")(e.target.value)}
                  placeholder="Tell me about your project *"
                  className={`${field} resize-none`}
                />
              </label>
              <label className="hidden" aria-hidden="true">
                Company
                <input tabIndex={-1} autoComplete="off" value={form.company} onChange={(e) => set("company")(e.target.value)} />
              </label>
              {status === "error" && (
                <p role="alert" className="text-red-400">
                  Something went wrong. Please try again or email me at{" "}
                  <a className="underline" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.
                </p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="group inline-flex items-center gap-3 rounded-full bg-paper px-8 py-4 text-lg font-medium text-ink transition hover:bg-hot disabled:opacity-60"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    Send message <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      <footer className="mt-32 flex flex-col gap-3 border-t border-line pt-6 font-mono text-xs uppercase tracking-wider text-mute md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} {PROFILE.name}</p>
        <p>Full-stack developer · {PROFILE.location}</p>
        <a href="#top" className="hover:text-paper">Back to top ↑</a>
      </footer>
    </section>
  );
}
