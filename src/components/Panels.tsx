import { type FormEvent, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Lock, Loader2 } from "lucide-react";
import profile from "../assets/profile.webp";
import {
  EXPERIENCE,
  FUN,
  PRINCIPLES,
  PROCESS,
  PROFILE,
  PROJECTS,
  SERVICES,
  SKILLS,
  STATS,
} from "../data/portfolio";

const Kicker = ({ children }: { children: React.ReactNode }) => (
  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-hot">{children}</p>
);
const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-2 text-4xl font-extrabold leading-[0.95] tracking-[-0.04em] sm:text-5xl">{children}</h2>
);
const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex rounded-full border-2 border-ink px-3 py-1 text-xs font-bold">{children}</span>
);

/* ---------------------------------------------------------------- projects */

export function ProjectsPanel() {
  const [openId, setOpenId] = useState<string | null>(null);
  const p = PROJECTS.find((x) => x.id === openId);

  if (p) {
    return (
      <div>
        <button type="button" onClick={() => setOpenId(null)} className="mb-6 inline-flex items-center gap-2 text-sm font-bold">
          <ArrowLeft className="h-4 w-4" /> All projects
        </button>
        <Kicker>{p.category}</Kicker>
        <H>{p.title}</H>
        <p className="mt-4 text-lg leading-snug text-ink/75">{p.summary}</p>
        <img src={p.image} alt={p.imageAlt} className="mt-6 w-full rounded-2xl border-2 border-ink object-cover object-top" />
        <div className="mt-6 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>
        <dl className="mt-8 space-y-5">
          {[
            ["The challenge", p.challenge],
            ["What I did", p.solution],
            ["The result", p.outcome],
          ].map(([k, v]) => (
            <div key={k} className="border-l-4 border-hot pl-4">
              <dt className="font-extrabold">{k}</dt>
              <dd className="mt-1 leading-relaxed text-ink/75">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-sm font-bold uppercase tracking-wide text-ink/50">Highlights · {p.role}</p>
        <ul className="mt-3 space-y-2">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 leading-snug">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-hot" strokeWidth={3} /> {h}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          {p.links
            .filter((l) => l.url.startsWith("http"))
            .map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="btn-ink">
                {l.label} <ArrowUpRight className="h-4 w-4" />
              </a>
            ))}
          {p.note && (
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-ink/40 px-4 py-2 text-sm font-bold text-ink/60">
              <Lock className="h-4 w-4" /> {p.note}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <Kicker>On the laptop</Kicker>
      <H>Things I&apos;ve built</H>
      <p className="mt-4 text-ink/70">Tap a project for the full story: the problem, what I did and how it turned out.</p>
      <ul className="mt-8 space-y-4">
        {PROJECTS.map((x, i) => (
          <li key={x.id}>
            <button
              type="button"
              onClick={() => setOpenId(x.id)}
              className="group grid w-full grid-cols-[96px_1fr] gap-4 rounded-2xl border-2 border-ink bg-white p-3 text-left shadow-[4px_4px_0_#141418] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#ff6a2b] sm:grid-cols-[140px_1fr]"
            >
              <img src={x.image} alt="" className="aspect-[4/3] h-full w-full rounded-lg object-cover object-top" />
              <span className="min-w-0 py-1">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-hot">
                  {String(i + 1).padStart(2, "0")} · {x.category}
                </span>
                <span className="mt-1 block text-lg font-extrabold leading-tight tracking-tight">{x.title}</span>
                <span className="mt-1 line-clamp-2 block text-sm text-ink/65">{x.summary}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------------------------------------- about */

export function AboutPanel() {
  return (
    <div>
      <img src={profile} alt="Portrait of Michaela Joyce Raquin" className="aspect-[4/5] w-44 rounded-2xl border-2 border-ink object-cover object-top shadow-[5px_5px_0_#ff6a2b]" />
      <div className="mt-6">
        <Kicker>The photo on the wall</Kicker>
        <H>
          Hi, I&apos;m Micha. <span className="text-hot">I build things that work.</span>
        </H>
      </div>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/80">
        <p>
          I&apos;m <strong>{PROFILE.name}</strong>, a full-stack developer and Computer Engineering graduate from Cavite,
          Philippines.
        </p>
        <p>
          I like taking messy, manual processes and turning them into clean, reliable software. During my internship I
          built ERP modules used by a whole school and rebuilt its website. On my own I build full-stack apps with payments,
          auth and automation.
        </p>
        <p>I use AI tools every day to move faster, but I always own the decisions and the quality of what I ship.</p>
      </div>
      <div className="mt-8 grid gap-3">
        {PRINCIPLES.map((p) => (
          <div key={p.title} className="rounded-2xl border-2 border-ink bg-white p-4">
            <p className="font-extrabold">{p.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-ink/70">{p.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- skills */

export function SkillsPanel() {
  return (
    <div>
      <Kicker>From the bookshelf</Kicker>
      <H>Skills & experience</H>
      <dl className="mt-8 grid grid-cols-2 gap-3">
        {STATS.map((s) => (
          <div key={s.label} className="rounded-2xl border-2 border-ink bg-white p-4">
            <dt className="sr-only">{s.label}</dt>
            <dd className="text-3xl font-extrabold tracking-tight">{s.value}</dd>
            <dd className="mt-1 text-xs leading-snug text-ink/60">{s.label}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-10 text-xl font-extrabold">Experience</h3>
      <ol className="mt-4 space-y-4">
        {EXPERIENCE.map((e) => (
          <li key={e.title} className="rounded-2xl border-2 border-ink bg-white p-5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-hot">{e.period}</p>
            <p className="mt-1 text-lg font-extrabold leading-tight">{e.title}</p>
            <p className="text-sm text-ink/60">{e.org}</p>
            {e.points.length > 0 && (
              <ul className="mt-3 space-y-1.5 text-sm text-ink/80">
                {e.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="text-hot">▸</span>
                    {pt}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>

      <h3 className="mt-10 text-xl font-extrabold">Tech stack</h3>
      <div className="mt-4 space-y-5">
        {SKILLS.map((g) => (
          <div key={g.group}>
            <p className="text-xs font-bold uppercase tracking-widest text-ink/50">{g.group}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {g.items.map((it) => (
                <Chip key={it}>{it}</Chip>
              ))}
            </div>
          </div>
        ))}
      </div>
      <a href={PROFILE.resume} download className="btn-ink mt-10">
        Download résumé <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}

/* ---------------------------------------------------------------- services as quests */

export function QuestsPanel({ onAccept }: { onAccept: (serviceId: string) => void }) {
  const [sel, setSel] = useState(SERVICES[1].id);
  const s = SERVICES.find((x) => x.id === sel)!;
  const proof = PROJECTS.find((p) => p.id === s.proofId);
  return (
    <div>
      <Kicker>Player 2 has joined</Kicker>
      <H>Choose your quest</H>
      <p className="mt-4 text-ink/70">Pick what you need built. I&apos;ll bring the skills; you bring the mission.</p>

      <div role="tablist" aria-label="Services" className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {SERVICES.map((x, i) => {
          const on = x.id === sel;
          return (
            <button
              key={x.id}
              role="tab"
              aria-selected={on}
              onClick={() => setSel(x.id)}
              className={`flex items-center gap-3 rounded-xl border-2 border-ink px-4 py-3 text-left font-extrabold transition ${
                on ? "bg-ink text-cream shadow-[4px_4px_0_#ff6a2b]" : "bg-white hover:-translate-y-0.5"
              }`}
            >
              <span className={`font-mono text-xs ${on ? "text-hot" : "text-ink/40"}`}>{on ? "▶" : String(i + 1).padStart(2, "0")}</span>
              {x.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="mt-6 rounded-2xl border-2 border-ink bg-white p-6">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-hot">Quest brief</p>
        <p className="mt-2 text-2xl font-extrabold leading-tight tracking-tight">{s.headline}</p>
        <p className="mt-3 leading-relaxed text-ink/75">{s.pitch}</p>
        <p className="mt-3 text-sm text-ink/60">
          <strong className="text-ink">Best for:</strong> {s.forWho}
        </p>
        <p className="mt-5 text-xs font-bold uppercase tracking-widest text-ink/50">Rewards</p>
        <ul className="mt-2 space-y-1.5">
          {s.deliverables.map((d) => (
            <li key={d} className="flex gap-2 text-sm">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-hot" strokeWidth={3} /> {d}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs font-bold uppercase tracking-widest text-ink/50">Gear</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {s.stack.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>
        {proof && <p className="mt-5 text-sm text-ink/60">Already cleared: <strong className="text-ink">{proof.title}</strong></p>}
        <button type="button" onClick={() => onAccept(s.id)} className="btn-hot mt-6">
          Accept quest <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <h3 className="mt-10 text-xl font-extrabold">How the game is played</h3>
      <ol className="mt-4 grid gap-3 sm:grid-cols-2">
        {PROCESS.map((p, i) => (
          <li key={p.step} className="rounded-2xl border-2 border-ink bg-white p-4">
            <p className="font-mono text-xs font-bold text-hot">LEVEL {i + 1}</p>
            <p className="mt-1 font-extrabold">{p.step}</p>
            <p className="mt-1 text-sm leading-relaxed text-ink/70">{p.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------------------------------------------------------------- fun */

export function FunPanel() {
  return (
    <div>
      <Kicker>Snack break</Kicker>
      <H>When I&apos;m not coding…</H>
      <div className="mt-8 space-y-4">
        {FUN.map((f) => (
          <div key={f.title} className="flex gap-4 rounded-2xl border-2 border-ink bg-white p-5 shadow-[4px_4px_0_#141418]">
            <span className="text-4xl" aria-hidden="true">
              {f.emoji}
            </span>
            <div>
              <p className="text-xl font-extrabold">{f.title}</p>
              <p className="mt-1 leading-relaxed text-ink/70">{f.text}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-8 rounded-2xl bg-ink p-5 font-mono text-sm text-cream">
        <span className="text-hot">$</span> fun-fact --random
        <br />
        &gt; This whole room is built in code with Three.js. No 3D models downloaded, just shapes and math.
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------- contact */

const WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/28702908/4hhwmm2/";
const NEEDS = [...SERVICES.map((s) => ({ id: s.id, label: s.label })), { id: "job", label: "Full-time role" }];
type Status = "idle" | "sending" | "sent" | "error";

export function ContactPanel({ need, setNeed }: { need: string | null; setNeed: (id: string | null) => void }) {
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });
  const [status, setStatus] = useState<Status>("idle");
  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (form.company) {
      setStatus("sent"); // honeypot: bots fill the hidden field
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

  const field = "w-full rounded-xl border-2 border-ink bg-white px-4 py-3 outline-none transition focus:shadow-[4px_4px_0_#ff6a2b]";

  if (status === "sent") {
    return (
      <div role="status" className="py-10">
        <p className="text-6xl">📲</p>
        <H>Message sent!</H>
        <p className="mt-4 text-lg text-ink/70">Thanks for reaching out. I&apos;ll get back to you soon.</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-ink mt-8">
          Send another
        </button>
      </div>
    );
  }

  return (
    <div>
      <Kicker>The phone is ringing</Kicker>
      <H>Let&apos;s build something.</H>
      <p className="mt-4 text-ink/70">
        Tell me about your project or role. Or email me at{" "}
        <a href={`mailto:${PROFILE.email}`} className="font-bold text-ink underline decoration-hot decoration-2 underline-offset-4">
          {PROFILE.email}
        </a>
        .
      </p>
      <form onSubmit={onSubmit} className="mt-8 space-y-5">
        <fieldset>
          <legend className="mb-3 text-sm font-extrabold">I&apos;m looking for</legend>
          <div className="flex flex-wrap gap-2">
            {NEEDS.map((n) => {
              const on = need === n.id;
              return (
                <button
                  key={n.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setNeed(on ? null : n.id)}
                  className={`rounded-full border-2 border-ink px-3.5 py-1.5 text-sm font-bold transition ${on ? "bg-hot" : "bg-white hover:-translate-y-0.5"}`}
                >
                  {n.label}
                </button>
              );
            })}
          </div>
        </fieldset>
        <label className="block">
          <span className="mb-1.5 block text-sm font-extrabold">Name</span>
          <input required autoComplete="name" value={form.name} onChange={(e) => set("name")(e.target.value)} className={field} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-extrabold">Email</span>
          <input required type="email" autoComplete="email" value={form.email} onChange={(e) => set("email")(e.target.value)} className={field} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-extrabold">Message</span>
          <textarea required rows={4} value={form.message} onChange={(e) => set("message")(e.target.value)} placeholder="What are you building, and when do you need it?" className={`${field} resize-none`} />
        </label>
        <label className="hidden" aria-hidden="true">
          Company
          <input tabIndex={-1} autoComplete="off" value={form.company} onChange={(e) => set("company")(e.target.value)} />
        </label>
        {status === "error" && (
          <p role="alert" className="rounded-xl border-2 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-700">
            That didn&apos;t send. Please try again or email me directly.
          </p>
        )}
        <button type="submit" disabled={status === "sending"} className="btn-hot w-full justify-center disabled:opacity-60">
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send message <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn-ink">
          LinkedIn <ArrowUpRight className="h-4 w-4" />
        </a>
        <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn-ink">
          GitHub <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
