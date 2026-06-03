import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { JOURNEY_PATHWAY } from '../data/portfolioData';
import { Monitor, Code, MessageSquare, Award, ArrowRight, CheckCircle2, Star } from 'lucide-react';
import { JourneyNode } from '../types';

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  Monitor: Monitor,
  Code: Code,
  MessageSquare: MessageSquare
};

export default function ExperiencePathway() {
  const [activeNodeId, setActiveNodeId] = useState<string>(JOURNEY_PATHWAY[0].id);

  const activeNode = JOURNEY_PATHWAY.find((node) => node.id === activeNodeId) || JOURNEY_PATHWAY[0];

  return (
    <section id="experience" className="relative py-28 px-4 md:px-8 bg-[#020205] overflow-hidden bg-mesh-grid">
      
      {/* Decorative cyber circuit outlines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
      <div className="absolute -top-10 left-10 w-96 h-96 bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Head */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-mono text-xs text-purple-400 tracking-[0.3em] uppercase block mb-3">
            // MOUNTED CAREER TIMELINE & PATHWAYS
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight">
            Interfering <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-emerald-400 text-glow-purple">Journey Pathway</span>
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed max-w-md mx-auto mt-4">
            Avoid standard flat resume lists. Click the active silicon relay nodes to decode experience checkpoints and historical achievements.
          </p>
        </div>

        {/* Dynamic Interactive Relays Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Winding Circuit path with interactive nodes */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative py-12 px-6 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md">
            
            {/* Background absolute tracing wires */}
            <div className="absolute top-10 bottom-10 w-1.5 bg-gradient-to-b from-cyan-400 via-indigo-500 to-fuchsia-400 rounded-full opacity-30 shadow-[0_0_10px_rgba(6,182,212,0.3)]" />

            {/* Glowing tracer particle sliding down */}
            <motion.div
              animate={{
                y: [0, 240, 0]
              }}
              transition={{
                repeat: Infinity,
                duration: 6,
                ease: "easeInOut"
              }}
              className="absolute left-[calc(50%-4px)] top-10 w-2 h-[15px] bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full blur-[1px] shadow-[0_0_8px_rgba(6,182,212,1)]"
            />

            <div className="flex flex-col gap-16 relative w-full items-center z-10">
              {JOURNEY_PATHWAY.map((node, index) => {
                const IconComp = ICON_MAP[node.icon] || Monitor;
                const isActive = activeNodeId === node.id;

                let nodeTheme = 'border-purple-500/30 text-purple-400';
                let indicatorGlow = 'rgba(168, 85, 247, ';
                if (node.type === 'education') {
                  nodeTheme = 'border-purple-500/30 text-purple-400';
                  indicatorGlow = 'rgba(139, 92, 246, ';
                } else if (node.type === 'work') {
                  nodeTheme = 'border-cyan-500/40 text-cyan-400';
                  indicatorGlow = 'rgba(6, 182, 212, ';
                } else {
                  nodeTheme = 'border-emerald-500/40 text-emerald-400';
                  indicatorGlow = 'rgba(16, 185, 129, ';
                }

                return (
                  <motion.div 
                    key={node.id}
                    className="flex items-center gap-6 w-full max-w-sm justify-between relative"
                  >
                    {/* Position year descriptor left or right depending on flow */}
                    <span className="font-mono text-[11px] text-gray-500 w-24 text-right">
                      {node.year}
                    </span>

                    {/* Interactive Node core button */}
                    <div className="relative">
                      {isActive && (
                        <span 
                          className="absolute -inset-3.5 rounded-full animate-ping opacity-25 pointer-events-none"
                          style={{ backgroundColor: `${indicatorGlow}0.4)` }}
                        />
                      )}
                      <button
                        onClick={() => setActiveNodeId(node.id)}
                        style={{
                          boxShadow: isActive ? `0 0 16px ${indicatorGlow}0.35)` : 'none'
                        }}
                        className={`w-12 h-12 rounded-full bg-[#0a0a1a]/95 border flex items-center justify-center transition-all duration-300 relative z-10 cursor-pointer hover:scale-105 ${nodeTheme} ${
                          isActive ? 'scale-110 !border-white' : 'scale-100'
                        }`}
                      >
                        <IconComp className="w-5.5 h-5.5" />
                      </button>
                    </div>

                    {/* Short label listing name */}
                    <div className="w-40 text-left">
                      <h4 className={`font-display text-sm font-bold truncate transition-colors ${
                        isActive ? 'text-white' : 'text-gray-400'
                      }`}>
                        {node.role}
                      </h4>
                      <p className="text-[10px] font-mono text-gray-500 truncate">{node.company}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

          </div>

          {/* Right Side: Showcase Active checkpoint Details list */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {activeNode && (
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, x: 25 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -25 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-md shadow-2xl text-left relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-cyan-400 to-emerald-400" />
                  
                  {/* Badge */}
                  <span className="inline-block px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[10px] font-mono uppercase tracking-widest mb-4">
                    Checkpoint :: {activeNode.type}
                  </span>

                  {/* Header info */}
                  <h3 className="text-2xl sm:text-3xl font-display font-black text-white leading-tight mb-1 tracking-tight">
                    {activeNode.role}
                  </h3>
                  <p className="font-mono text-xs text-cyan-300 mb-6">{activeNode.company} • {activeNode.year}</p>

                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    {activeNode.description}
                  </p>

                  {/* Achievements stack listed as customized circuit markers */}
                  <div className="space-y-4">
                    <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest block font-bold">// KEY ACHIEVEMENTS DECODED:</span>
                    <div className="space-y-3">
                      {activeNode.achievements.map((ach, idx) => (
                        <div key={idx} className="flex gap-3 items-start bg-white/5 border border-white/5 rounded-xl p-3.5">
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                          <p className="text-gray-300 text-xs font-mono leading-relaxed">{ach}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom validation block */}
                  <div className="mt-8 pt-4 border-t border-purple-500/10 flex items-center justify-between">
                    <span className="text-[9px] font-mono text-gray-500 uppercase">Registry Block: SUCCESS_MARKER</span>
                    <span className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-emerald-500" /> INTEGRITY SECURED
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
