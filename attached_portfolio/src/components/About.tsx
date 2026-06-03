import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Flame, Lightbulb, Users, Database, Star, Trophy } from 'lucide-react';

const STATS = [
  {
    value: '99.4%',
    label: 'Client Happiness Index',
    detail: 'Achieved during customer service roles. Confirms elite active listening, professional empathy, and stress resolution.',
    icon: MessageSquare,
    color: 'text-cyan-400'
  },
  {
    value: '15+',
    label: '.NET & SQL Deployments',
    detail: 'Robust, fully integrated API endpoints, database schemas, relational indexes, and routing protocols.',
    icon: Database,
    color: 'text-purple-400'
  },
  {
    value: '100%',
    label: 'System Adaptability Rate',
    detail: 'Pivoting fast between physical hardware layers, low-level registers, and advanced React states.',
    icon: Flame,
    color: 'text-emerald-400'
  }
];

const TRAITS = [
  { title: 'Customer Service Communication', desc: 'Active customer interaction refined my ability to translate complex core engineering jargon into literal, human concepts. Empathy drives my interface design.', icon: Users },
  { title: 'Rigorous Problem Solving', desc: 'As a Computer Engineering student, debugging is a formal protocol. I analyze instruction logs, network stacks, and compiler warnings systematically.', icon: Lightbulb },
  { title: 'Adaptability & Grit', desc: 'Whether mastering new framework specifications, compiling physical assembly codes, or updating live data pipelines, my study and career track is marked by fast adaptation.', icon: Trophy }
];

export default function About() {
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);

  return (
    <section id="about" className="relative py-28 px-4 md:px-8 bg-[#020205] overflow-hidden">
      
      {/* Mesh and gradient decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="absolute -bottom-20 right-0 w-96 h-96 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Asymmetrical Heading Section */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-20 gap-4">
          <div>
            <span className="font-mono text-xs text-purple-400 tracking-[0.3em] uppercase block mb-3">// THE ORIGIN SUMMARY</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              Human Empathy. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 text-glow-purple">
                Hardware Precision.
              </span>
            </h2>
          </div>
          <div className="max-w-md text-gray-400 text-sm leading-relaxed md:text-right font-mono">
            &lt;about_meta&gt; Transitioning from a top-rated client representative into a forward-thinking full-stack software engineer. &lt;/about_meta&gt;
          </div>
        </div>

        {/* Dynamic Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Morphing Blob & Active Story Card */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Morphing Blob Styling */}
            <div className="absolute w-72 h-72 sm:w-80 sm:h-80 bg-gradient-to-tr from-purple-600 to-cyan-400 rounded-full blur-[40px] opacity-25 animate-[spin_20s_linear_infinite]" 
                 style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }} />

            {/* Simulated Motherboard / Layered Glass Card */}
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-sm bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md shadow-2xl relative overflow-hidden"
            >
              {/* Highlight gradient border */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-500" />
              
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
                  <Star className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-base">Micha</h4>
                  <p className="text-xs font-mono text-cyan-300">COMP_ENG STUDENT / DEV</p>
                </div>
              </div>

              {/* Traits checklist */}
              <div className="space-y-4 font-mono text-xs">
                <div className="p-3 bg-white/5 border border-white/5 rounded-lg">
                  <span className="text-cyan-400 font-bold">ADAPTABILITY</span>
                  <div className="w-full bg-[#020205] h-1.5 rounded-full mt-1 overflow-hidden">
                    <div className="bg-gradient-to-r from-cyan-400 to-purple-500 h-full w-[95%]" />
                  </div>
                  <p className="text-[10px] text-gray-500 mt-1">Learns framework structures within hours.</p>
                </div>

                <div className="p-3 bg-white/5 border border-white/5 rounded-lg">
                  <span className="text-purple-400 font-bold">EMPATHY / EQ</span>
                  <div className="w-full bg-[#020205] h-1.5 rounded-full mt-1 overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-500 to-cyan-400 h-full w-[100%]" />
                  </div>
                  <p className="text-[10px] text-gray-500 mt-1">Flawless translation of ideas into features.</p>
                </div>

                <div className="p-3 bg-white/5 border border-white/5 rounded-lg">
                  <span className="text-emerald-400 font-bold">PROBLEM SOLVING</span>
                  <div className="w-full bg-[#020205] h-1.5 rounded-full mt-1 overflow-hidden">
                    <div className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-full w-[90%]" />
                  </div>
                  <p className="text-[10px] text-gray-500 mt-1">Methodical log trace & register audits.</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Timelines, Stats, and Persuasive copy */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            
            <p className="text-gray-300 text-base leading-relaxed font-sans max-w-2xl">
              I am a <strong className="text-white">Computer Engineering Student</strong> whose real passion flares up in the high-performance browser arena. 
              Having spent significant time interacting directly with clients in high-satisfaction consumer positions, I am not just a backend compiler 
              or raw UI writer. I bridge the vast void between pixel alignment and microservice logic.
            </p>

            {/* Giant Stat Grid with explanatory detail overlays */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {STATS.map((stat, i) => {
                const IconComp = stat.icon;
                return (
                  <div
                    key={i}
                    onMouseEnter={() => setHoveredStat(i)}
                    onMouseLeave={() => setHoveredStat(null)}
                    className="relative bg-white/5 border border-white/10 hover:border-cyan-400 p-5 rounded-2xl backdrop-blur-sm cursor-help transition-all duration-300 group shadow-md"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-2xl sm:text-3xl font-display font-extrabold ${stat.color} tracking-tight`}>
                        {stat.value}
                      </span>
                      <IconComp className={`w-5 h-5 ${stat.color} opacity-60 group-hover:opacity-100 transition-opacity`} />
                    </div>
                    <h5 className="font-mono text-xs text-white font-medium group-hover:text-cyan-300 transition-colors">
                      {stat.label}
                    </h5>

                    {/* Explanatory Overlay bubble on hover */}
                    {hoveredStat === i && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="absolute bottom-full left-0 right-0 mb-3 p-4 bg-[#0a0a1a] border border-white/15 rounded-xl text-xs font-mono text-gray-300 leading-normal z-20 shadow-2xl backdrop-blur-md"
                      >
                        <p className="font-bold text-white uppercase text-[10px] tracking-wide mb-1 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" /> Details:
                        </p>
                        {stat.detail}
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Highlight Statements explaining core Soft/Hard skill synergy */}
            <div className="flex flex-col gap-4 mt-2">
              <h4 className="text-sm font-mono font-bold text-purple-400 uppercase tracking-widest">// THE SYNERGY FORMULA:</h4>
              <div className="space-y-4">
                {TRAITS.map((trait, i) => {
                  const Icon = trait.icon;
                  return (
                    <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-white/[0.02] border border-transparent hover:border-white/5 transition-all duration-300">
                      <div className="mt-0.5 p-2 bg-purple-500/10 rounded-lg h-fit text-purple-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h5 className="text-white text-sm font-semibold mb-1">{trait.title}</h5>
                        <p className="text-gray-400 text-xs leading-relaxed">{trait.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
