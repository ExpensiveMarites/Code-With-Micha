import { type FormEvent, useState } from "react";
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { PROFILE, SERVICES } from "../data/portfolio";
import { Reveal, Section } from "./ui";

const WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/28702908/4hhwmm2/";

const NEEDS = [...SERVICES.map((s) => ({ id: s.id, label: s.label })), { id: "job", label: "Full-time role" }];

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact({ need, setNeed }: { need: string | null; setNeed: (id: string | null) => void }) {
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
    "w-full rounded-lg border border-line bg-bg px-4 py-3 text-text outline-none transition placeholder:text-dim focus:border-accent";

  return (
    <Section id="contact" index="05" label="Contact">
      <Reveal>
        <h3 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">Let&apos;s work together.</h3>
        <p className="mt-4 max-w-lg leading-relaxed">
          Have a project in mind or a role to fill? Send me a message and I&apos;ll get back to you. You can
          also email me directly at{" "}
          <a href={`mailto:${PROFILE.email}`} className="font-medium text-text underline decoration-accent underline-offset-4 hover:text-accent">
            {PROFILE.email}
          </a>
          .
        </p>
      </Reveal>

      <Reveal delay={0.06} className="mt-8 rounded-2xl border border-line bg-panel p-6 sm:p-8">
        {status === "sent" ? (
          <div role="status" className="flex min-h-[320px] flex-col items-center justify-center text-center">
            <CheckCircle2 className="h-10 w-10 text-accent" />
            <p className="mt-4 text-xl font-semibold text-text">Message sent</p>
            <p className="mt-1 max-w-xs">Thanks for reaching out. I&apos;ll reply to your email soon.</p>
            <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-medium text-accent hover:underline">
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-5">
            <fieldset>
              <legend className="mb-3 text-sm font-medium text-text">What are you looking for?</legend>
              <div className="flex flex-wrap gap-2">
                {NEEDS.map((n) => {
                  const on = need === n.id;
                  return (
                    <button
                      key={n.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setNeed(on ? null : n.id)}
                      className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                        on ? "border-accent bg-accent-deep text-accent" : "border-line text-soft hover:border-dim hover:text-text"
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
                <span className="mb-2 block text-sm font-medium text-text">Name</span>
                <input required autoComplete="name" value={form.name} onChange={(e) => set("name")(e.target.value)} placeholder="Your name" className={field} />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-text">Email</span>
                <input required type="email" autoComplete="email" value={form.email} onChange={(e) => set("email")(e.target.value)} placeholder="you@company.com" className={field} />
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-text">Message</span>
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
              <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                Something went wrong. Please try again or email me at{" "}
                <a className="font-semibold underline" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3.5 font-semibold text-bg transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                </>
              ) : (
                <>
                  Send message <Send className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        )}
      </Reveal>

      <p className="mt-6 inline-flex items-center gap-2 text-sm text-dim">
        <Mail className="h-4 w-4" /> Messages go straight to my inbox through the automation in my projects above.
      </p>
    </Section>
  );
}
