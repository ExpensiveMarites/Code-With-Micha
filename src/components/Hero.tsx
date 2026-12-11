import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import profile from "../assets/profile.webp";
import { PROFILE } from "../data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./ui";

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: "easeOut" as const },
        };

  return (
    <section id="top" className="px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <motion.p
            {...fade(0)}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 text-xs font-medium text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {PROFILE.available}
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="mt-6 font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl"
          >
            Hi, I&apos;m Micha.
            <br />
            <span className="font-serif text-[1.08em] font-normal italic text-accent">
              Full-stack
            </span>{" "}
            developer.
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            {PROFILE.intro}
          </motion.p>

          <motion.div
            {...fade(0.24)}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-85"
            >
              See my work
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.resume}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3 text-sm font-medium transition-colors hover:border-ink"
            >
              <Download className="h-4 w-4" />
              Résumé
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-full p-2.5 text-muted transition-colors hover:text-ink"
              >
                <GitHubIcon />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-full p-2.5 text-muted transition-colors hover:text-ink"
              >
                <LinkedInIcon />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div {...fade(0.2)} className="md:col-span-5">
          <figure className="mx-auto max-w-[300px] md:max-w-sm">
            <div className="overflow-hidden rounded-[2rem] border border-line bg-card">
              <img
                src={profile}
                alt="Portrait of Michaela Joyce Raquin"
                width={800}
                height={800}
                className="aspect-square w-full object-cover"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-sm text-muted">
              <span className="font-medium text-ink">{PROFILE.name}</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                Cavite, PH
              </span>
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  );
}
