import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Terminal, ArrowRight, Code, Cpu, Sparkles, Database, Layers } from 'lucide-react';

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHoveredCore, setIsHoveredCore] = useState(false);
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
      className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-16 px-4 md:px-8 overflow-hidden bg-mesh-grid"
    >
      {/* Dynamic spot gradient tracking cursor */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-0"
        style={{
          background: `radial-gradient(550px circle at ${mousePos.x}px ${mousePos.y}px, rgba(139, 92, 246, 0.12), rgba(6, 182, 212, 0.08) 40%, transparent 80%)`
        }}
      />

      {/* Extreme ambient backdrops */}
      <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] rounded-full bg-indigo-500/10 blur-[130px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] rounded-full bg-purple-500/10 blur-[150px] animate-pulse pointer-events-none" />

      {/* Main asymmetric 2-column container */}
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 relative">
        
        {/* Left Column: Story introduction & text block */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
          
          {/* Active status bubble */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full"
          >
            <span className="text-[10px] font-bold tracking-[0.3em] text-cyan-400 uppercase">SYSTEM STATE: ACTIVE IN HOST APPS</span>
          </motion.div>

          {/* Staggered text reveals */}
          <div className="flex flex-col gap-2">
            <motion.h4
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="text-xs md:text-sm font-mono tracking-[0.25em] text-cyan-400 uppercase font-semibold"
            >
              Computer Engineering Student & Frontend Artisan
            </motion.h4>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1, ease: 'easeOut' }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7.5xl font-display font-extrabold tracking-tighter text-white leading-[0.9] uppercase"
            >
              I build <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-500 drop-shadow-[0_0_15px_rgba(34,211,238,0.25)]">
                IMMERSIVE
              </span>
              <br />
              SENSORY WEB UI<span className="text-cyan-400">.</span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="text-gray-400 text-sm md:text-base max-w-xl leading-relaxed"
          >
            A passionate full-stack developer blending hardware execution logic with creative frontend design. Masters components, pipelines, databases, and orbital scroll animations.
          </motion.p>

          {/* Staggered Floating Hardware Logs inside terminal capsule */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.5 }}
            className="w-full max-w-lg bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md shadow-2xl font-mono text-xs text-purple-200.5 relative group"
          >
            <div className="flex items-center gap-1.5 border-b border-white/5 pb-2 mb-2">
              <div className="w-2.5 h-2.5 rounded-full bg-cyan-400/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-indigo-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-fuchsia-500/60" />
              <span className="ml-2 text-[10px] text-gray-500">mich_register.asm</span>
            </div>
            <div className="text-cyan-400 flex items-center gap-2">
              <span className="text-indigo-400">MICH$</span>
              <span className="text-white hover:text-cyan-300">cat core_capabilities.txt</span>
            </div>
            <div className="mt-1.5 text-[11px] text-gray-400 space-y-0.5">
              <p>&gt; <span className="text-cyan-300">React & .NET:</span> Fully synced state pipelines</p>
              <p>&gt; <span className="text-indigo-300">CE Hardware:</span> Custom logical decoder nodes</p>
              <p>&gt; <span className="text-fuchsia-300">Aesthetics:</span> Strict Awwwards interactive compositions</p>
            </div>
          </motion.div>

          {/* Interactive Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.6 }}
            className="flex flex-wrap items-center gap-4 mt-2"
          >
            {/* View Projects CTA */}
            <button
              onClick={() => handleCtaClick('projects')}
              className="px-8 py-4 bg-cyan-500 text-black font-extrabold text-xs tracking-widest rounded-sm hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:bg-cyan-400 transition-all duration-300 cursor-pointer uppercase font-mono"
            >
              VERIFY RELEASES
            </button>

            {/* Resume / Contact CTA */}
            <button
              onClick={() => handleCtaClick('contact')}
              className="px-8 py-4 bg-transparent border border-white/20 text-white font-extrabold text-xs tracking-widest rounded-sm hover:bg-white/5 transition-all duration-300 cursor-pointer uppercase font-mono"
            >
              LAUNCH PORTAL
            </button>
          </motion.div>
        </div>

        {/* Right Column: Interactive orbiting planetary tech core & floating cards */}
        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[450px]">
          
          {/* Cosmic Center Core server node */}
          <motion.div
            onMouseEnter={() => setIsHoveredCore(true)}
            onMouseLeave={() => setIsHoveredCore(false)}
            animate={{
              scale: isHoveredCore ? 1.05 : 1,
              rotate: [0, 360],
            }}
            transition={{
              scale: { duration: 0.3 },
              rotate: { repeat: Infinity, duration: 40, ease: 'linear' }
            }}
            className="w-48 h-48 bg-gradient-to-tr from-[#020205]/80 to-[#0a0a1a]/80 rounded-full border border-cyan-500/30 flex items-center justify-center relative cursor-help shadow-[0_0_50px_rgba(34,211,238,0.25)]"
          >
            <div className="absolute inset-2 border-2 border-dashed border-cyan-400/20 rounded-full animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-6 bg-white/5 backdrop-blur-md rounded-full border border-white/10 flex flex-col items-center justify-center p-4">
              <Cpu className="w-10 h-10 text-cyan-400 animate-pulse" />
              <span className="text-[10px] font-mono text-gray-400 uppercase mt-2 select-none tracking-widest text-center">
                MICH.ENG
              </span>
            </div>
          </motion.div>

          {/* Interactive Rotating Planetary orbit rings */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            
            {/* Orbit paths */}
            <div className="absolute w-[320px] h-[320px] rounded-full border border-purple-500/10 transform rotate-45" />
            <div className="absolute w-[420px] h-[400px] rounded-full border border-cyan-500/15 transform -rotate-12" />

            {/* Orbiting Tech Node 1: React */}
            <motion.div
              animate={{
                x: [130, -30, -130, 30, 130],
                y: [30, 130, 30, -130, 30],
                z: [0, 10, 0, -10, 0]
              }}
              transition={{ repeat: Infinity, duration: 12, ease: 'linear' }}
              className="absolute p-2.5 bg-[#0a0a1a]/80 border border-white/10 rounded-xl flex items-center gap-1.5 shadow-[0_0_15px_rgba(34,211,238,0.15)] pointer-events-auto cursor-pointer"
            >
              <Code className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-[10px] font-mono text-cyan-300 font-bold">React</span>
            </motion.div>

            {/* Orbiting Tech Node 2: .NET API */}
            <motion.div
              animate={{
                x: [-120, 60, 120, -60, -120],
                y: [-60, -110, 60, 110, -60],
              }}
              transition={{ repeat: Infinity, duration: 15, ease: 'linear' }}
              className="absolute p-2.5 bg-[#0a0a1a]/80 border border-white/10 rounded-xl flex items-center gap-1.5 shadow-[0_0_15px_rgba(168,85,247,0.15)] pointer-events-auto cursor-pointer"
            >
              <Cpu className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-[10px] font-mono text-purple-300 font-bold">.NET API</span>
            </motion.div>

            {/* Orbiting Tech Node 3: SQL */}
            <motion.div
              animate={{
                x: [-40, 120, -50, -120, -40],
                y: [120, -30, -120, 30, 120],
              }}
              transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
              className="absolute p-2.5 bg-[#0a0a1a]/80 border border-white/10 rounded-xl flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.15)] pointer-events-auto cursor-pointer"
            >
              <Database className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[10px] font-mono text-emerald-300 font-bold">SQL</span>
            </motion.div>
          </div>

          {/* Floating Code Snippet 1 (Assembly registers / top right) */}
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
            className="absolute top-4 right-2 bg-white/5 border border-white/10 rounded-lg p-3 backdrop-blur-md text-[10px] font-mono text-cyan-300 shadow-2xl select-none hidden sm:block"
          >
            <p className="text-gray-500">// physical layer</p>
            <p><span className="text-cyan-400">MOV</span> R1, #0xFF</p>
            <p><span className="text-cyan-400">ADD</span> R0, R1, R2</p>
            <p><span className="text-cyan-400">STR</span> R0, [MEM_REG3]</p>
          </motion.div>

          {/* Floating Code Snippet 2 (CS controller / bottom left) */}
          <motion.div
            animate={{
              y: [0, 8, 0],
            }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            className="absolute -bottom-2 -left-6 bg-white/5 border border-white/10 rounded-lg p-3 backdrop-blur-md text-[10px] font-mono text-cyan-300 shadow-2xl select-none hidden sm:block"
          >
            <p className="text-gray-500">// .NET endpoint</p>
            <p>[<span className="text-[#ec4899]">HttpGet</span>](<span className="text-emerald-400">&quot;ports&quot;</span>)</p>
            <p><span className="text-purple-400">public</span> IActionResult <span className="text-yellow-400">Get</span>() =&gt;</p>
            <p>&nbsp;&nbsp;Ok(<span className="text-purple-400">new</span> &#123; state = 1 &#125;);</p>
          </motion.div>

          {/* Glowing particle rings backdrop */}
          <div className="absolute -z-10 w-80 h-80 rounded-full border border-purple-500/5 animate-[pulse_8s_infinite] pointer-events-none" />
        </div>
        
      </div>

      {/* Modern Wave separator at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-24 overflow-hidden pointer-events-none">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-full fill-[#020205]">
          <path d="M0,192L80,186.7C160,181,320,171,480,181.3C640,192,800,224,960,229.3C1120,235,1280,213,1360,202.7L1440,192L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
}
