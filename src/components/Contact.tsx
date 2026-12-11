import { type FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { GitHubIcon, LinkedInIcon, Reveal } from "./ui";

const WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/28702908/4hhwmm2/";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    company: "",
  });
  const [status, setStatus] = useState<Status>("idle");

  const update = (key: keyof typeof form) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Hidden "company" field catches bots; real visitors never fill it in.
    if (form.company) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("sent");
      setForm({ name: "", email: "", message: "", company: "" });
    } catch (err) {
      console.error("Contact form error:", err);
      setStatus("error");
    }
  }

  const field =
    "w-full rounded-xl border border-line bg-paper px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-faint focus:border-accent focus:bg-card";

  return (
    <section
      id="contact"
      className="border-t border-line px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="text-sm font-medium text-faint">
            <span className="text-accent">05</span> / Contact
          </p>
          <h2 className="mt-6 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Let&apos;s build{" "}
            <span className="font-serif font-normal italic text-accent">
              something good
            </span>{" "}
            together.
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted">
            I&apos;m open to full-time roles, freelance projects and
            collaborations. Send a message and I&apos;ll get back to you soon.
          </p>

          <ul className="mt-8 divide-y divide-line border-y border-line">
            {[
              {
                href: `mailto:${PROFILE.email}`,
                label: PROFILE.email,
                icon: <Mail className="h-4 w-4" />,
              },
              {
                href: PROFILE.linkedin,
                label: "LinkedIn",
                icon: <LinkedInIcon className="h-4 w-4" />,
              },
              {
                href: PROFILE.github,
                label: "GitHub",
                icon: <GitHubIcon className="h-4 w-4" />,
              },
            ].map((c) => (
              <li key={c.href}>
                <a
                  href={c.href}
                  {...(c.href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="group flex items-center justify-between py-4 text-sm"
                >
                  <span className="flex items-center gap-3 text-ink">
                    <span className="text-muted">{c.icon}</span>
                    {c.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="md:col-span-6 md:col-start-7">
          <div className="rounded-[1.75rem] border border-line bg-card p-6 sm:p-8">
            {status === "sent" ? (
              <div
                className="flex min-h-[360px] flex-col items-center justify-center text-center"
                role="status"
              >
                <CheckCircle2 className="h-10 w-10 text-accent" />
                <h3 className="mt-4 font-display text-xl font-semibold">
                  Message sent
                </h3>
                <p className="mt-2 max-w-xs text-muted">
                  Thanks for reaching out. I&apos;ll reply to your email soon.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-sm font-medium text-accent underline-offset-4 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium">Name</span>
                    <input
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => update("name")(e.target.value)}
                      placeholder="Your name"
                      className={field}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium">
                      Email
                    </span>
                    <input
                      required
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => update("email")(e.target.value)}
                      placeholder="you@company.com"
                      className={field}
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium">
                    Message
                  </span>
                  <textarea
                    required
                    rows={6}
                    value={form.message}
                    onChange={(e) => update("message")(e.target.value)}
                    placeholder="Tell me about the role or project."
                    className={`${field} resize-none`}
                  />
                </label>
                <label className="hidden" aria-hidden="true">
                  Company
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.company}
                    onChange={(e) => update("company")(e.target.value)}
                  />
                </label>

                {status === "error" && (
                  <p
                    role="alert"
                    className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    Something went wrong. Please try again, or email me at{" "}
                    <a
                      className="font-medium underline"
                      href={`mailto:${PROFILE.email}`}
                    >
                      {PROFILE.email}
                    </a>
                    .
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sm font-medium text-paper transition-opacity hover:opacity-85 disabled:opacity-60"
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
