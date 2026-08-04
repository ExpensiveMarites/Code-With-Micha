import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import profileImage from '../assets/Profile.png';

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleCtaClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-20 px-4 md:px-8 overflow-hidden bg-mesh-grid"
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-0"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(139, 92, 246, 0.16), rgba(6, 182, 212, 0.10) 40%, transparent 80%)`
        }}
      />

      <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] rounded-full bg-indigo-500/10 blur-[130px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] rounded-full bg-purple-500/10 blur-[150px] animate-pulse pointer-events-none" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 relative">
        <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1"
          >
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Available for full-time & freelance opportunities
            </span>
          </motion.div>

          <div className="flex flex-col gap-3">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="font-mono text-xs uppercase tracking-[0.35em] text-cyan-400"
            >
              Code With Micha
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.05, ease: 'easeOut' }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.2rem] font-display font-extrabold tracking-[-0.025em] text-white leading-[0.9]"
            >
              Michela 
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-500 bg-clip-text text-transparent">
                Joyce Raquin
              </span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
          >
            I build modern web applications with React, ASP.NET Core, SQL Server, and responsive user interfaces that feel polished from the first click.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.35 }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => handleCtaClick('projects')}
              className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.35)]"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="/michaela-resume.pdf"
              download="michaela-resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/10"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </motion.div>
        </div>

        <div className="lg:col-span-5 relative flex min-h-[470px] items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.25 }}
            className="relative w-full max-w-[440px] rounded-[2rem] border border-white/10 bg-[#07111d]/80 p-4 shadow-[0_0_60px_rgba(34,211,238,0.15)] backdrop-blur-xl"
          >
            <div className="mb-4 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[10px] uppercase tracking-[0.3em] text-slate-400">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
              <span>Developer portrait & stack snapshot</span>
            </div>
            <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-[#04070f] p-3">
              <img
                src={profileImage}
                alt="Portrait of Michaela Joyce Raquin"
                className="w-full rounded-[1.2rem] object-cover"
              />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-cyan-500/15 bg-cyan-500/10 p-3">
                <p className="text-[10px] uppercase tracking-[0.3em] text-cyan-300">Focus</p>
                <p className="mt-1 text-sm font-semibold text-white">Modern full-stack products</p>
              </div>
              <div className="rounded-2xl border border-fuchsia-500/15 bg-fuchsia-500/10 p-3">
                <p className="text-[10px] uppercase tracking-[0.3em] text-fuchsia-300">Approach</p>
                <p className="mt-1 text-sm font-semibold text-white">Thoughtful UI & scalable code</p>
              </div>
            </div>
          </motion.div>

          {/* {TECH_BADGES.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: [0, -8, 0] }}
                transition={{ duration: 3 + index * 0.4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.15 }}
                className="absolute hidden rounded-full border border-white/10 bg-[#08101b]/90 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-200 shadow-[0_0_20px_rgba(34,211,238,0.12)] sm:flex"
                style={{
                  top: ['20%', '12%', '24%', '18%', '12%', '22%'][index],
                  left: ['8%', '74%', '68%', '8%', '76%', '24%'][index]
                }}
              >
                <div className="mr-2 flex items-center">
                  <Icon className={`h-3.5 w-3.5 ${badge.tint}`} />
                </div>
                {badge.name}
              </motion.div>
            );
          })} */}
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 overflow-hidden">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="h-full w-full fill-[#020205]">
          <path d="M0,192L80,186.7C160,181,320,171,480,181.3C640,192,800,224,960,229.3C1120,235,1280,213,1360,202.7L1440,192L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z" />
        </svg>
      </div>
    </section>
  );
}
