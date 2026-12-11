import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function Reveal({
  children,
  delay = 0,
  className,
  rotate = 0,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  rotate?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 40, rotate: rotate - 4 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: "spring", stiffness: 140, damping: 14, delay }}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({
  kicker,
  kickerColor = "bg-sun",
  children,
  intro,
  light = false,
}: {
  kicker: string;
  kickerColor?: string;
  children: ReactNode;
  intro?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <span
        className={`pop-sm inline-block -rotate-2 rounded-full px-4 py-1.5 text-sm font-bold text-ink ${kickerColor}`}
      >
        {kicker}
      </span>
      <h2
        className={`mt-5 max-w-4xl font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl ${
          light ? "text-cream" : "text-ink"
        }`}
      >
        {children}
      </h2>
      {intro && (
        <p
          className={`mt-5 max-w-2xl text-lg leading-relaxed ${
            light ? "text-cream/85" : "text-muted"
          }`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}

/** A word with a chunky colored highlight block behind it. */
export function Mark({
  children,
  color = "bg-sun",
  tilt = "-rotate-1",
}: {
  children: ReactNode;
  color?: string;
  tilt?: string;
}) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span
        aria-hidden="true"
        className={`absolute inset-x-[-0.12em] bottom-[0.06em] top-[0.18em] -z-10 rounded-xl border-[2.5px] border-ink ${color} ${tilt}`}
      />
      {children}
    </span>
  );
}

export function Sticker({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`pop-sm absolute z-20 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-bold whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <path
        d="M50 4 C54 36 64 46 96 50 C64 54 54 64 50 96 C46 64 36 54 4 50 C36 46 46 36 50 4Z"
        fill="currentColor"
        stroke="#1b1a1f"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GitHubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
