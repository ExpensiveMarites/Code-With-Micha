import React from 'react';
import { Cpu, Copyright } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#020205] border-t border-white/5 py-12 px-4 md:px-8 text-center text-gray-500 font-mono text-xs overflow-hidden">
      
      {/* Decorative top pulse block */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Brand badge */}
        <div className="flex items-center gap-2 text-white">
          <div className="p-1 px-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded text-cyan-400">
            <Cpu className="w-4 h-4" />
          </div>
          <span className="font-display font-bold text-xs tracking-wider uppercase">
            MICH.ENGINEER
          </span>
        </div>

        {/* Center: Legal notes */}
        <div className="flex items-center gap-1.5 select-none leading-none">
          <Copyright className="w-3.5 h-3.5 text-gray-600" />
          <span>{currentYear} MICHA. ALL LOGICAL REGISTER CHANNELS RESERVED.</span>
        </div>

        {/* Right Side: Environment tags */}
        <div className="text-[10px] text-cyan-400 font-bold tracking-wider uppercase">
          [ 0x7F_LIVE_NODE ]
        </div>

      </div>
    </footer>
  );
}
