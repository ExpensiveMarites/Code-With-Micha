import { useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import profile from "../assets/profile.webp";
import { PROFILE, PROJECTS } from "../data/portfolio";
import { Device, TextReveal } from "./ui";

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
      <div className="flex items-center justify-between px-5 py-5 text-paper md:px-10">
        <a href="#top" className="font-medium tracking-tight">
          Micha Raquin<span className="font-mono text-xs align-super"> ©{new Date().getFullYear()}</span>
        </a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-8 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="group relative">
                  {n.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-current transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="hidden items-center gap-2 text-sm md:flex">
          <span className="h-2 w-2 animate-pulse rounded-full bg-paper" /> Available for work
        </p>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="font-mono text-sm uppercase md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="px-5 pb-6 text-paper md:hidden">
          <ul className="space-y-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block text-4xl font-semibold tracking-tight">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 160]);
  const screens = PROJECTS.filter((p) => p.device === "laptop").map((p) => p.image);

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden pt-28 md:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_40%,rgba(255,106,43,0.14),transparent_70%)]" />

      <div className="relative z-10 px-5 md:px-10">
        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-mute"
        >
          <img src={profile} alt="" className="h-9 w-9 rounded-full object-cover object-top grayscale" />
          {PROFILE.name} — Full-stack developer, {PROFILE.location}
        </motion.p>

        <h1 className="max-w-[14ch] text-[13vw] font-semibold leading-[0.88] tracking-[-0.045em] md:text-[8.6vw]">
          <TextReveal
            lines={[
              "I design",
              <>
                &amp; build <span className="font-serif font-normal italic tracking-normal text-hot">things</span>
              </>,
              "for the web.",
            ]}
            delay={0.1}
          />
        </h1>
      </div>

      <motion.div style={{ y }} className="relative z-0 -mt-[6vw] h-[52vh] w-full md:absolute md:right-0 md:top-[14vh] md:mt-0 md:h-[78vh] md:w-[62vw]">
        <Device kind="laptop" screens={screens} tint="#ff6a2b" alt="3D laptop showing Micha's projects" className="h-full w-full" />
      </motion.div>

      <div className="relative z-10 flex flex-col gap-8 px-5 pb-10 md:absolute md:inset-x-0 md:bottom-0 md:flex-row md:items-end md:justify-between md:px-10">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="max-w-md text-lg leading-snug text-paper/80"
        >
          Websites, web apps and automations, from the first idea to launch day. React, ASP.NET Core, SQL, and a lot of care
          for the details.
        </motion.p>
        <motion.a
          href="#work"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest"
        >
          <span className="grid h-12 w-12 place-items-center rounded-full border border-paper/30 transition group-hover:bg-paper group-hover:text-ink">
            <ArrowDown className="h-4 w-4" />
          </span>
          Selected work
        </motion.a>
      </div>
    </section>
  );
}
