import { useLayoutEffect, useRef, useState } from 'react';

/** An emerald screen that shrinks into the profile photo when the page opens. */
export default function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.location.hash.length > 1);

  useLayoutEffect(() => {
    const target = document.getElementById('profile-circle')?.getBoundingClientRect();
    if (!target || !ref.current) return;
    ref.current.style.setProperty('--x', `${target.left + target.width / 2}px`);
    ref.current.style.setProperty('--y', `${target.top + target.height / 2}px`);
    ref.current.style.setProperty('--r', `${target.width / 2}px`);
  }, []);

  if (done) return null;
  return (
    <div ref={ref} aria-hidden="true" onAnimationEnd={(e) => e.target === e.currentTarget && setDone(true)} className="intro pointer-events-none fixed inset-0 z-50 grid place-items-center bg-forest-800">
      <p className="flex overflow-hidden font-display text-[min(22vw,12rem)] font-bold leading-[1.1] text-gold-400">
        {[...'Micha'].map((letter, i) => (
          <span key={i} className="intro-letter" style={{ animationDelay: `${i * 60}ms` }}>
            {letter}
          </span>
        ))}
      </p>
    </div>
  );
}
