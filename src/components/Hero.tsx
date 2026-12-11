import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download, MapPin } from "lucide-react";
import profile from "../assets/profile.webp";
import { PROFILE, SKILLS } from "../data/portfolio";
import { GitHubIcon, LinkedInIcon, Mark, Star, Sticker } from "./ui";

export default function Hero() {
  const reduce = useReducedMotion();
  const pop = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 30, scale: 0.96 },
          animate: { opacity: 1, y: 0, scale: 1 },
          transition: { type: "spring" as const, stiffness: 160, damping: 14, delay },
        };

  const marquee = SKILLS.flatMap((s) => s.items);

  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      {/* background blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-pink/60 blur-2xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-sun/50 blur-2xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 md:grid-cols-12 md:px-6 md:pb-24">
        <div className="md:col-span-7">
          <motion.p
            {...pop(0)}
            className="pop-sm inline-flex items-center gap-2 rounded-full bg-mint px-4 py-1.5 text-sm font-bold"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ink" />
            </span>
            {PROFILE.available}
          </motion.p>

          <motion.h1
            {...pop(0.08)}
            className="mt-7 font-display text-[3.4rem] font-extrabold leading-[0.92] tracking-tight sm:text-8xl"
          >
            Hi! I&apos;m <Mark color="bg-sun">Micha</Mark>,
            <br />a <Mark color="bg-coral" tilt="rotate-1">full-stack</Mark>
            <br />
            developer.
          </motion.h1>

          <motion.p {...pop(0.16)} className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            {PROFILE.intro}
          </motion.p>

          <motion.div {...pop(0.24)} className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              className="pop pop-hover inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-bold text-cream"
            >
              See my work <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.resume}
              download
              className="pop pop-hover inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 font-bold"
            >
              <Download className="h-4 w-4" /> Résumé
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="pop-sm pop-hover grid h-12 w-12 place-items-center rounded-full bg-lilac"
            >
              <GitHubIcon />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="pop-sm pop-hover grid h-12 w-12 place-items-center rounded-full bg-sky text-white"
            >
              <LinkedInIcon />
            </a>
          </motion.div>
        </div>

        <motion.div {...pop(0.2)} className="relative mx-auto w-full max-w-[290px] sm:max-w-[340px] md:col-span-5 md:max-w-[400px]">
          <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rotate-6 rounded-[2.5rem] border-[2.5px] border-ink bg-sky" />
          <div className="pop relative -rotate-3 overflow-hidden rounded-[2.5rem] bg-sun p-3">
            <img
              src={profile}
              alt="Portrait of Michaela Joyce Raquin"
              width={800}
              height={800}
              className="aspect-[4/5] w-full rounded-[1.9rem] border-[2.5px] border-ink bg-white object-cover object-top"
            />
          </div>
          <Sticker className="-left-4 top-8 -rotate-12 bg-coral md:-left-10">
            React · .NET · SQL
          </Sticker>
          <Sticker className="-right-3 bottom-16 rotate-6 bg-mint md:-right-8">
            <MapPin className="h-4 w-4" /> Cavite, PH
          </Sticker>
          <Star className="absolute -right-6 -top-8 h-16 w-16 animate-wiggle text-pink md:h-20 md:w-20" />
          <Star className="absolute -bottom-8 left-6 h-10 w-10 animate-wiggle text-sun [animation-delay:-1.2s]" />
        </motion.div>
      </div>

      {/* skills marquee */}
      <div className="relative -rotate-1 border-y-[2.5px] border-ink bg-ink py-4 text-cream">
        <div className="flex w-max animate-marquee gap-8 motion-reduce:animate-none" aria-hidden="true">
          {[...marquee, ...marquee].map((s, i) => (
            <span key={i} className="flex items-center gap-8 font-display text-2xl font-bold whitespace-nowrap">
              {s}
              <span className={["text-sun", "text-coral", "text-mint", "text-pink"][i % 4]}>✦</span>
            </span>
          ))}
        </div>
        <p className="sr-only">Skills: {marquee.join(", ")}</p>
      </div>
    </section>
  );
}
