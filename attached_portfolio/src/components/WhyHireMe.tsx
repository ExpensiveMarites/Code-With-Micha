import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { THE_WHY_STATEMENTS } from '../data/portfolioData';
import { Cpu, HelpCircle, Heart, Star, Sparkles, Anchor, CheckCircle } from 'lucide-react';

export default function WhyHireMe() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="why-hire" className="relative py-28 px-4 md:px-8 bg-[#020205] overflow-hidden">
      
      {/* Laser horizontal grid spotlight */}
      <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 text-center">
        
        {/* Why me text header */}
        <span className="font-mono text-xs text-cyan-400 tracking-[0.3em] uppercase block mb-6">
          // RECRUITER MANIFESTO & CORE VALUE PROPOSITIONS
        </span>

        {/* Giant animated narrative typography */}
        <div className="mb-16 space-y-4">
          <motion.h3 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.6, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-4xl font-display font-medium text-purple-200 tracking-tight"
          >
            I don&apos;t just compile code.
          </motion.h3>

          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-6xl md:text-7xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-emerald-400 text-glow-purple tracking-tighter leading-none"
          >
            I craft experiences.
          </motion.h2>

          <motion.h3
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true }}
            className="text-lg sm:text-2xl font-mono text-cyan-300 tracking-wide pt-2"
          >
            I turn ideas into immersive digital products.
          </motion.h3>
        </div>

        {/* Tab Layout container with floating content panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto mt-12 bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-md shadow-2xl">
          
          {/* Tabs switch panel (Left side) */}
          <div className="lg:col-span-5 flex flex-col gap-3 w-full">
            <span className="font-mono text-[10px] text-gray-500 uppercase text-left block pl-3 mb-2">// CAPABILITY MATRIX</span>
            {THE_WHY_STATEMENTS.map((stmt, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`px-5 py-4 rounded-xl text-left font-mono transition-all duration-300 border flex items-center justify-between group cursor-pointer ${
                    isActive 
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.2)]'
                      : 'bg-transparent border-white/5 text-gray-400 hover:text-white hover:border-white/10'
                  }`}
                >
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] text-purple-400 uppercase tracking-widest leading-none mb-1">
                      Tab 0{idx + 1}
                    </span>
                    <span className="text-xs font-bold leading-normal">
                      {stmt.headline.split('.')[0]}
                    </span>
                  </div>
                  <ArrowRight className={`w-4 h-4 transition-transform ${
                    isActive ? 'translate-x-1 text-cyan-400' : 'text-gray-600 group-hover:translate-x-1'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Visual Showcase Panel (Right side) */}
          <div className="lg:col-span-7 h-full text-left bg-[#020205]/60 border border-white/5 rounded-2xl p-6 md:p-8 backdrop-blur-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-yellow-400 mb-4 animate-pulse">
                    <Sparkles className="w-5 h-5 fill-yellow-400" />
                    <span className="font-mono text-[10px] uppercase tracking-wider font-bold">CORE VALUE VERIFIED</span>
                  </div>

                  <h4 className="text-xl sm:text-2xl font-display font-bold text-white mb-4 tracking-tight leading-snug">
                    {THE_WHY_STATEMENTS[activeTab].headline}
                  </h4>

                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {THE_WHY_STATEMENTS[activeTab].p}
                  </p>
                </div>

                {/* Simulated diagnostic values of this tab */}
                <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
                  <div>
                    <span className="text-[9px] font-mono text-gray-500 block uppercase">Competency Score</span>
                    <span className="text-xs font-mono font-black text-emerald-400">100 / 100 ALPHA</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-gray-500 block uppercase">Reliability Rate</span>
                    <span className="text-xs font-mono font-black text-cyan-300">EXCEEDINGLY STABLE</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}

// Inline custom hook or utility to handle active spotlight text gradient mapping in parent component
const ArrowRight = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);
