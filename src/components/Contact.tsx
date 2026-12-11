import { type FormEvent, useEffect, useState } from "react";
import { ArrowUpRight, Loader2, Mail, PartyPopper, Send } from "lucide-react";
import { PROFILE, SERVICES } from "../data/portfolio";
import { PREFILL_EVENT } from "../lib/prefill";
import { GitHubIcon, LinkedInIcon, Mark, Reveal } from "./ui";

const WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/28702908/4hhwmm2/";

const NEEDS = [
  ...SERVICES.map((s) => ({ id: s.id, label: `${s.emoji} ${s.label}` })),
  { id: "job", label: "💼 A full-time hire" },
];

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });
  const [need, setNeed] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const onPrefill = (e: Event) => {
      setNeed((e as CustomEvent<string>).detail);
      setStatus("idle");
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  const set = (key: keyof typeof form) => (value: string) => setForm((f) => ({ ...f, [key]: value }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Hidden "company" field catches bots; real visitors never fill it in.
    if (form.company) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    const needLabel = NEEDS.find((n) => n.id === need)?.label.replace(/^\S+\s/, "");
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: needLabel ? `[Looking for: ${needLabel}]\n\n${form.message.trim()}` : form.message.trim(),
          service: needLabel ?? "",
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
    "w-full rounded-2xl border-[2.5px] border-ink bg-white px-4 py-3 text-base outline-none transition-shadow placeholder:text-muted/60 focus:shadow-[4px_4px_0_#1b1a1f]";

  return (
    <section id="contact" className="border-t-[2.5px] border-ink bg-coral px-5 py-20 md:px-6 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <span className="pop-sm inline-block -rotate-2 rounded-full bg-sun px-4 py-1.5 text-sm font-bold">
            Say hello 👋
          </span>
          <h2 className="mt-5 font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl">
            Got an idea? <br />
            Let&apos;s <Mark color="bg-sun">build it.</Mark>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed">
            Tell me what you have in mind. I usually reply within a day, and every message gets a real
            answer, not a template.
          </p>

          <ul className="mt-8 space-y-3">
            {[
              { href: `mailto:${PROFILE.email}`, label: PROFILE.email, icon: <Mail className="h-5 w-5" />, c: "bg-cream" },
              { href: PROFILE.linkedin, label: "Connect on LinkedIn", icon: <LinkedInIcon />, c: "bg-sky text-white" },
              { href: PROFILE.github, label: "See my code on GitHub", icon: <GitHubIcon />, c: "bg-lilac" },
            ].map((c) => (
              <li key={c.href}>
                <a
                  href={c.href}
                  {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className={`pop-sm pop-hover flex items-center justify-between gap-3 rounded-2xl px-5 py-4 font-bold ${c.c}`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    {c.icon}
                    <span className="truncate">{c.label}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="md:col-span-7">
          <div className="pop rounded-[2rem] bg-cream p-6 sm:p-9">
            {status === "sent" ? (
              <div role="status" className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <span className="pop grid h-20 w-20 place-items-center rounded-full bg-mint">
                  <PartyPopper className="h-9 w-9" />
                </span>
                <h3 className="mt-6 font-display text-3xl font-extrabold">Message sent!</h3>
                <p className="mt-2 max-w-xs text-muted">Thanks for reaching out. I&apos;ll get back to you soon.</p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 font-bold underline decoration-2 underline-offset-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-6">
                <fieldset>
                  <legend className="mb-3 font-display text-lg font-extrabold">What do you need?</legend>
                  <div className="flex flex-wrap gap-2">
                    {NEEDS.map((n) => {
                      const on = need === n.id;
                      return (
                        <button
                          key={n.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setNeed(on ? null : n.id)}
                          className={`rounded-full border-2 border-ink px-3.5 py-1.5 text-sm font-bold transition-all ${
                            on ? "-rotate-2 bg-sun shadow-[3px_3px_0_#1b1a1f]" : "bg-white hover:-translate-y-0.5"
                          }`}
                        >
                          {n.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block font-display font-extrabold">Your name</span>
                    <input required autoComplete="name" value={form.name} onChange={(e) => set("name")(e.target.value)} placeholder="Juan Dela Cruz" className={field} />
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-display font-extrabold">Email</span>
                    <input required type="email" autoComplete="email" value={form.email} onChange={(e) => set("email")(e.target.value)} placeholder="you@company.com" className={field} />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-2 block font-display font-extrabold">Tell me about it</span>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => set("message")(e.target.value)}
                    placeholder="What are you building, who is it for, and when do you need it?"
                    className={`${field} resize-none`}
                  />
                </label>
                <label className="hidden" aria-hidden="true">
                  Company
                  <input tabIndex={-1} autoComplete="off" value={form.company} onChange={(e) => set("company")(e.target.value)} />
                </label>

                {status === "error" && (
                  <p role="alert" className="rounded-2xl border-2 border-ink bg-pink px-4 py-3 text-sm font-medium">
                    Oops, that didn&apos;t send. Please try again or email me at{" "}
                    <a className="font-bold underline" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="pop pop-hover inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-lg font-bold text-cream disabled:opacity-60"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      Send message <Send className="h-5 w-5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
