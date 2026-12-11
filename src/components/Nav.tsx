import { useState } from "react";
import { Menu, X } from "lucide-react";
import { PROFILE } from "../data/portfolio";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-5 md:px-6">
      <nav
        aria-label="Main"
        className="pop mx-auto flex max-w-6xl items-center justify-between rounded-full bg-cream py-2 pl-2 pr-2 md:pl-3"
      >
        <a href="#top" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-coral font-display text-lg font-extrabold">
            M
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight">
            {PROFILE.brand}
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-4 py-2 text-[15px] font-medium transition-colors hover:bg-sun"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="pop-sm pop-hover hidden rounded-full bg-sky px-5 py-2.5 text-[15px] font-bold text-white md:inline-flex"
        >
          Let&apos;s talk ✦
        </a>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-sun md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="pop mx-auto mt-3 max-w-6xl rounded-3xl bg-cream p-3 md:hidden">
          <ul className="grid grid-cols-2 gap-2">
            {[...LINKS, { href: "#contact", label: "Contact" }].map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-2xl border-2 border-ink px-4 py-3 font-display text-lg font-bold ${
                    ["bg-sun", "bg-mint", "bg-pink", "bg-lilac", "bg-coral", "bg-cream"][i]
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={PROFILE.resume}
                download
                className="block rounded-2xl border-2 border-ink bg-sky px-4 py-3 font-display text-lg font-bold text-white"
              >
                Résumé ↓
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
