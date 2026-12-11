import { useEffect, useState } from "react";
import { Download, Mail } from "lucide-react";
import profile from "../assets/profile.webp";
import { PROFILE } from "../data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./ui";

const NAV = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

function useActiveSection() {
  const [active, setActive] = useState("about");
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export default function Sidebar() {
  const active = useActiveSection();

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[46%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <div className="flex items-center gap-5">
          <img
            src={profile}
            alt="Portrait of Michaela Joyce Raquin"
            width={640}
            height={800}
            className="h-24 w-20 rounded-xl border border-line object-cover object-top sm:h-28 sm:w-24"
          />
          <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs font-medium text-soft">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {PROFILE.available}
          </p>
        </div>

        <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-text sm:text-5xl">
          <a href="#top">{PROFILE.name}</a>
        </h1>
        <p className="mt-3 text-lg font-medium tracking-tight text-text sm:text-xl">
          Full-Stack Developer
          <span className="mt-1 block font-mono text-base text-accent">React · ASP.NET Core · SQL</span>
        </p>
        <p className="mt-4 max-w-sm leading-normal">
          I build websites, web apps and automations that make work easier for the people who use them.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-bg transition hover:brightness-110"
          >
            <Mail className="h-4 w-4" /> Hire me
          </a>
          <a
            href={PROFILE.resume}
            download
            className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-semibold text-text transition hover:border-accent hover:text-accent"
          >
            <Download className="h-4 w-4" /> Résumé
          </a>
        </div>

        <nav aria-label="In-page" className="hidden lg:block">
          <ul className="mt-16 w-max">
            {NAV.map((n) => {
              const on = active === n.id;
              return (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="group flex items-center py-3" aria-current={on ? "true" : undefined}>
                    <span
                      className={`mr-4 h-px transition-all duration-300 group-hover:w-16 group-hover:bg-text ${
                        on ? "w-16 bg-text" : "w-8 bg-dim"
                      }`}
                    />
                    <span
                      className={`text-xs font-bold uppercase tracking-widest transition-colors group-hover:text-text ${
                        on ? "text-text" : "text-dim"
                      }`}
                    >
                      {n.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <ul className="mt-8 flex items-center gap-5" aria-label="Social media">
        <li>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="block hover:text-text">
            <GitHubIcon />
          </a>
        </li>
        <li>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="block hover:text-text">
            <LinkedInIcon />
          </a>
        </li>
        <li>
          <a href={`mailto:${PROFILE.email}`} aria-label="Email" className="block hover:text-text">
            <Mail className="h-6 w-6" />
          </a>
        </li>
        <li className="font-mono text-xs text-dim">{PROFILE.location}</li>
      </ul>
    </header>
  );
}
