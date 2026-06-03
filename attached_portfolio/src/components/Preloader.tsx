import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Cpu, Check } from 'lucide-react';

interface PreloaderProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  'INITIALIZING COMP_ENG ARCHITECTURE...',
  'FETCHING REGISTERS [R0..R15] -> SUCCESS',
  'ESTABLISHING VIRTUAL MEMORY GATEWAY...',
  'MOUNTING REACT FIBER NODE TREE...',
  'LINKING .NET API CONTROLLER MODULES...',
  'PARSING SQL DATA SCHEMAS...',
  'POLISHING AWWWARDS INTERACTIVE CANVAS...',
  'CALCULATING GRAVITATIONAL PARTICLES...',
  'BOOT SEQUENCING COMPLETE. SYSTEM READY.'
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // 1. Advance progression percentage
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        // randomized jumps
        const jump = Math.floor(Math.random() * 8) + 3;
        return Math.min(prev + jump, 100);
      });
    }, 70);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    // 2. Advance log indexes proportional to percentage
    if (progress === 100) {
      setLogIndex(BOOT_LOGS.length - 1);
      const timer = setTimeout(() => {
        setIsDone(true);
        // let the shutter animations play out before triggering onComplete
        setTimeout(onComplete, 800);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      const targetIndex = Math.min(
        Math.floor((progress / 100) * BOOT_LOGS.length),
        BOOT_LOGS.length - 2
      );
      if (targetIndex > logIndex) {
        setLogIndex(targetIndex);
      }
    }
  }, [progress, logIndex, onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          id="preloader-overlay"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            y: '-100%',
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
          }}
          className="fixed inset-0 bg-[#020205] z-50 flex flex-col items-center justify-center p-6 text-white overflow-hidden"
        >
          {/* Subtle moving radial light */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.1),transparent_50%)]" />

          {/* Core Preloader Box */}
          <div className="w-full max-w-xl bg-white/5 border border-white/10 rounded-xl p-8 backdrop-blur-md relative shadow-[0_0_50px_rgba(34,211,238,0.1)]">
            
            {/* Corner Decorative Brackets */}
            <div className="absolute top-2 left-2 text-purple-500/30 font-mono text-sm">[0x7F]</div>
            <div className="absolute top-2 right-2 text-purple-500/30 font-mono text-sm">[LIVE_SYS]</div>

            {/* Logo/Icon */}
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg animate-pulse">
                <Cpu className="w-8 h-8 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-lg font-display font-medium text-white tracking-wider flex items-center gap-2">
                  PORTFOLIO COGNITIVE SYSTEM
                </h3>
                <p className="text-xs text-purple-400 font-mono">v1.0.4-Production</p>
              </div>
            </div>

            {/* Terminal logs stack */}
            <div className="bg-[#020205] border border-white/10 rounded-lg p-4 font-mono text-xs text-cyan-300 h-36 overflow-y-auto mb-6 flex flex-col gap-1">
              {BOOT_LOGS.slice(0, logIndex + 1).map((log, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-purple-500/60 select-none">&gt;&gt;</span>
                  <span className={idx === logIndex ? 'text-white' : 'opacity-70'}>
                    {log}
                  </span>
                  {idx < logIndex && (
                    <Check className="w-3.5 h-3.5 text-green-400 inline" />
                  )}
                </div>
              ))}
              <div className="w-1 h-3.5 bg-cyan-400 animate-pulse inline-block" />
            </div>

            {/* Giant Progress Percentage */}
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-xs font-mono text-purple-400 uppercase tracking-widest flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5" /> Loading system vectors...
              </span>
              <span className="text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-emerald-400">
                {progress}%
              </span>
            </div>

            {/* Progress Bar Container */}
            <div className="relative w-full h-2 bg-[#020205] rounded-full overflow-hidden border border-white/10">
              <motion.div
                className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-purple-600 via-cyan-500 to-emerald-400"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Background glowing particles in preloader */}
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-purple-500/10 blur-[60px] rounded-full pointer-events-none" />
            <div className="absolute -top-8 -left-8 w-40 h-40 bg-cyan-500/10 blur-[60px] rounded-full pointer-events-none" />
          </div>
          
          {/* Humorous bottom legal disclaimer */}
          <div className="mt-8 font-mono text-[10px] text-purple-500/40 select-none pointer-events-none flex flex-col items-center">
            <p>DESIGNED AND BUILT TO IMPRESS RECRUITERS IN DOUBLE REFRESH CYCLES</p>
            <p className="mt-1 text-cyan-500/40 font-bold">100% EXCEL_LOGIC_REGISTER READY</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
