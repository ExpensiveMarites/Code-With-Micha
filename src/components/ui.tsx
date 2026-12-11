import { lazy, Suspense, useContext, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ThreeContext } from "../lib/three-context";

const DeviceView = lazy(() => import("../three/DeviceView"));

const EASE = [0.22, 1, 0.36, 1] as const;

/** Each line slides up from behind a mask. The trigger sits on the wrapper, so clipped lines still animate. */
export function TextReveal({
  lines,
  className = "",
  delay = 0,
  inView = false,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  inView?: boolean;
}) {
  const reduce = useReducedMotion();
  const line = {
    hidden: { y: "110%" },
    show: (i: number) => ({ y: "0%", transition: { duration: 1, ease: EASE, delay: delay + i * 0.08 } }),
  };
  return (
    <motion.span
      className={`block ${className}`}
      initial={reduce ? "show" : "hidden"}
      {...(inView ? { whileInView: "show", viewport: { once: true, amount: 0.3 } } : { animate: "show" })}
    >
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span className="block" variants={line} custom={i}>
            {l}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export function FadeUp({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Round, slowly spinning text badge with an arrow in the middle. */
export function Stamp({
  text,
  onClick,
  color = "#0a0a0b",
  bg = "#f2f0eb",
  size = 132,
  label,
}: {
  text: string;
  onClick?: () => void;
  color?: string;
  bg?: string;
  size?: number;
  label: string;
}) {
  const id = `stamp-${text.replace(/\W/g, "")}`;
  const content = `${text} • ${text} • `;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="group relative grid shrink-0 place-items-center rounded-full transition-transform duration-500 hover:scale-110"
      style={{ width: size, height: size, background: bg, color }}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden="true">
        <defs>
          <path id={id} d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text fontSize="8.6" fontFamily="JetBrains Mono, monospace" fill="currentColor">
          <textPath href={`#${id}`} textLength="230" lengthAdjust="spacing">
            {content.toUpperCase()}
          </textPath>
        </text>
      </svg>
      <svg viewBox="0 0 24 24" className="h-7 w-7 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true">
        <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

/** Static stand-in for the 3D devices (no WebGL / reduced motion / while loading). */
function DeviceFallback({ kind, screens, alt }: { kind: string; screens: string[]; alt: string }) {
  if (kind === "flow") {
    return (
      <div className="flex h-full items-center justify-center">
        <ol className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs">
          {["Contact form", "Webhook", "Google Sheets", "AI draft", "Email"].map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <span className="rounded-full border border-white/30 px-3 py-1.5">{s}</span>
              {i < 4 && <span aria-hidden="true">→</span>}
            </li>
          ))}
        </ol>
      </div>
    );
  }
  return (
    <div className="flex h-full items-center justify-center p-6">
      <img
        src={screens[0]}
        alt={alt}
        loading="lazy"
        className={`rounded-2xl border border-white/15 object-cover object-top shadow-2xl ${
          kind === "phone" ? "aspect-[9/18] h-[85%] w-auto" : "aspect-[16/10] w-[92%]"
        }`}
      />
    </div>
  );
}

export function Device({
  kind,
  screens,
  tint,
  alt,
  className = "",
}: {
  kind: "laptop" | "phone" | "flow";
  screens: string[];
  tint?: string;
  alt: string;
  className?: string;
}) {
  const live = useContext(ThreeContext);
  if (!live) {
    return (
      <div className={className}>
        <DeviceFallback kind={kind} screens={screens} alt={alt} />
      </div>
    );
  }
  return (
    <div className={`relative ${className}`} role="img" aria-label={alt}>
      <Suspense fallback={null}>
        <DeviceView kind={kind} screens={screens} tint={tint} className="absolute inset-0" />
      </Suspense>
    </div>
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
