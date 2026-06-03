import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILL_NODES } from '../data/portfolioData';
import { Code, Cpu, Database, Wind, Sparkles, Monitor, Sliders, MessageSquare, Flame, Layers, Globe, Star } from 'lucide-react';
import type { SkillNode } from '../types';

// Map icon string names directly to Lucide icons
const ICON_MAP: Record<string, React.ComponentType<any>> = {
  React: Code,
  Code: Code,
  Wind: Wind,
  Sparkles: Sparkles,
  Cpu: Cpu,
  Database: Database,
  Globe: Globe,
  Monitor: Monitor,
  Sliders: Sliders,
  MessageSquare: MessageSquare,
  Flame: Flame,
  Layers: Layers
};

export default function SkillsNetwork() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'frontend' | 'backend' | 'tools' | 'soft-skills'>('all');
  const [activeNode, setActiveNode] = useState<SkillNode | null>(SKILL_NODES[0]); // default to first
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // const categories = [
  //   { id: 'all', label: 'All Clusters' },
  //   { id: 'frontend', label: 'Frontend UI' },
  //   { id: 'backend', label: 'Backend APIs' },
  //   { id: 'hardware-ce', label: 'Hardware Logical' },
  //   { id: 'soft-skills', label: 'Cognitive / Comms' }
  // ];

  const categories = [
    { id: 'all', label: 'All Skills' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'tools', label: 'Tools & Platforms' },
    { id: 'soft-skills', label: 'Professional Skills' }
  ];

  const CATEGORY_LABELS = {
    frontend: 'Frontend Development',
    backend: 'Backend Development',
    tools: 'Tools & Platforms',
    'soft-skills': 'Professional Skills'
  };

  // Helper to determine line connection opacity
  const getConnectionOpacity = (nodeA: SkillNode, nodeB: SkillNode) => {
    // Determine category filters
    if (selectedCategory !== 'all') {
      if (nodeA.category !== selectedCategory || nodeB.category !== selectedCategory) {
        return 0.05;
      }
    }
    // Hover highlight mode
    if (hoveredNode) {
      if (nodeA.id === hoveredNode || nodeB.id === hoveredNode) {
        return 0.6; // strong bright connection when node is hovered
      }
      return 0.08;
    }
    return 0.2; // default connection
  };

  // Pre-calculated beautiful connection pairs representing logical constellation bridges
  const CONNECTIONS = [
    ['s1', 's2'], // React - JS
    ['s1', 's3'], // React - Tailwind
    ['s1', 's4'], // React - Framer
    ['s2', 's5'], // JS - .NET 
    ['s5', 's6'], // .NET - SQL
    ['s5', 's7'], // .NET - RESTful
    ['s6', 's7'], // SQL - RESTful
    ['s7', 's1'], // RESTful - React
    // ['s5', 's8'], 
    // ['s8', 's9'], 
    ['s5', 's8'], // .NET -> SQL
    ['s8', 's9'], // SQL -> AWS
    ['s9', 's1'], // AWS -> React
    ['s10', 's11'], // Comms - Soft skills
    ['s11', 's12'],
    ['s12', 's1'], // logic - React
    ['s10', 's2'], // comms - JS API
  ];

  return (
    <section id="skills" className="relative py-28 px-4 md:px-8 bg-[#020205] overflow-hidden bg-mesh-grid">
      
      {/* Decorative Constellation Stars Backdrop */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-1/3 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" />
        <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-purple-400 rounded-full animate-pulse" />
        <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-emerald-400 rounded-full animate-ping" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Constellation Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs text-cyan-400 tracking-[0.3em] uppercase block mb-3">
            // TECHNOLOGIES I WORK WITH
          </span>

          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight mb-6">
            Technical Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-purple-400 text-glow-cyan">
              Tools
            </span>
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed max-w-xl mx-auto">
            Technologies, frameworks, and tools I use to develop responsive web applications, enterprise solutions, and production-ready digital products.
          </p>

          {/* Filtering Hub */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-4 py-2 rounded-full font-mono text-xs transition-all duration-300 border cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(34,211,238,0.25)]'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/20'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Interactive Constellation Matrix Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Node Map Container (Asymmetric, wide viewport) */}
          <div className="lg:col-span-8 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md relative h-[450px] sm:h-[550px] overflow-hidden select-none shadow-inner">
            
            {/* Corner Bracket decorations */}
            <div className="absolute top-4 left-4 font-mono text-[9px] text-cyan-400/40">SKILLS_MAP</div>
            <div className="absolute bottom-4 right-4 font-mono text-[9px] text-purple-400/40">TECH_STACK: ACTIVE</div>

            {/* Neural Network Connections SVG layer */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <defs>
                <linearGradient id="purple-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
                <linearGradient id="cyan-green" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>

              {CONNECTIONS.map(([idA, idB], idx) => {
                const nodeA = SKILL_NODES.find(n => n.id === idA);
                const nodeB = SKILL_NODES.find(n => n.id === idB);
                if (!nodeA || !nodeB) return null;

                const opacity = getConnectionOpacity(nodeA, nodeB);
                const isLineActive = hoveredNode === idA || hoveredNode === idB;

                return (
                  <motion.line
                    key={idx}
                    x1={`${nodeA.x}%`}
                    y1={`${nodeA.y}%`}
                    x2={`${nodeB.x}%`}
                    y2={`${nodeB.y}%`}
                    stroke={isLineActive ? "url(#purple-cyan)" : "rgba(168, 85, 247, 0.25)"}
                    strokeWidth={isLineActive ? 2 : 1}
                    animate={{
                      strokeDasharray: isLineActive ? "6, 4" : "none",
                      strokeDashoffset: isLineActive ? [0, -20] : 0,
                    }}
                    transition={{
                      strokeDashoffset: { repeat: Infinity, duration: 1, ease: 'linear' },
                      duration: 0.3
                    }}
                    style={{ opacity }}
                  />
                );
              })}
            </svg>

            {/* Dynamic Interactive HTML nodes absolute layers */}
            {SKILL_NODES.map((node) => {
              const IconComponent = ICON_MAP[node.iconName] || Code;
              const isSelected = activeNode?.id === node.id;
              const isDimmed = selectedCategory !== 'all' && node.category !== selectedCategory;
              const isHovered = hoveredNode === node.id;

              // Color codes depending on category
              let nodeBorderColor = 'border-purple-500/30';
              let nodeGlowColor = 'rgba(168, 85, 247, ';
              let iconTheme = 'text-purple-400';
              if (node.category === 'frontend') {
                nodeBorderColor = 'border-cyan-500/40';
                nodeGlowColor = 'rgba(6, 182, 212, ';
                iconTheme = 'text-cyan-400';
              } else if (node.category === 'tools') {
                nodeBorderColor = 'border-emerald-500/40';
                nodeGlowColor = 'rgba(16, 185, 129, ';
                iconTheme = 'text-emerald-400';
              } else if (node.category === 'soft-skills') {
                nodeBorderColor = 'border-yellow-500/40';
                nodeGlowColor = 'rgba(234, 179, 8, ';
                iconTheme = 'text-yellow-400';
              }

              return (
                <div
                  key={node.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    opacity: isDimmed ? 0.25 : 1,
                    zIndex: isHovered || isSelected ? 30 : 10
                  }}
                >
                  {/* Floating Pulsing Ring behind active/hovered node */}
                  {(isSelected || isHovered) && (
                    <span 
                      className="absolute -inset-4 rounded-full animate-ping opacity-30 pointer-events-none"
                      style={{ backgroundColor: `${nodeGlowColor}0.4)` }}
                    />
                  )}

                  {/* Core Interactive Node Capsule */}
                  <button
                    onClick={() => setActiveNode(node)}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    style={{
                      boxShadow: isSelected || isHovered ? `0 0 25px ${nodeGlowColor}0.35)` : 'none',
                    }}
                    className={`p-2 sm:p-3 bg-[#0a0a1a]/95 hover:bg-[#15152a] border rounded-2xl flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${nodeBorderColor} ${
                      isSelected ? 'scale-110 !border-white animate-pulse' : 'scale-100'
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 sm:w-5 sm:h-5 ${iconTheme}`} />
                    <span className="text-[9px] sm:text-[11px] font-mono font-bold text-white whitespace-nowrap">
                      {node.name}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right Column: Node Details & Diagnostic Card */}
          <div className="lg:col-span-4 h-full flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {activeNode ? (
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md flex flex-col justify-between h-full relative overflow-hidden shadow-2xl min-h-[350px]"
                >
                  {/* Neon laser head accent line */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-emerald-400" />

                  {/* Top content */}
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-4 uppercase">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                      <span>Category:{CATEGORY_LABELS[activeNode.category]}</span>
                      {/* <span>Cluster: {activeNode.category}</span> */}
                    </div>

                    <h3 className="text-2xl font-display font-black text-white mb-2 tracking-tight">
                      {activeNode.name}
                    </h3>

                    {/* Custom Gauge meter indicator instead of progress bars */}
                    <div className="flex items-center gap-4 py-3 border-y border-purple-500/10 mb-4">
                      <div className="relative w-14 h-14 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                          {/* Background ring */}
                          <circle cx="28" cy="28" r="22" stroke="rgba(255,255,255,0.03)" strokeWidth="4" fill="transparent" />
                          {/* Colored foreground ring */}
                          <circle 
                            cx="28" 
                            cy="28" 
                            r="22" 
                            stroke="#22d3ee" 
                            strokeWidth="4" 
                            fill="transparent" 
                            strokeDasharray={`${2 * Math.PI * 22}`}
                            strokeDashoffset={`${2 * Math.PI * 22 * (1 - activeNode.level / 100)}`}
                          />
                        </svg>
                        <span className="absolute font-mono text-xs text-white font-bold">{activeNode.level}%</span>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] text-gray-500 block uppercase">
                          PROFICIENCY
                        </span>

                        <span className="text-xs text-purple-300 font-sans font-medium">
                          Production Experience
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-300 text-xs font-sans leading-relaxed">
                      {activeNode.description}
                    </p>
                  </div>

                  {/* Bottom context block */}
                  <div className="mt-6 pt-4 border-t border-purple-500/10">
                    <span className="text-[10px] font-mono text-gray-500 block">SYSTEM_AUDIT_LOGS</span>
                    <p className="font-mono text-[11px] text-emerald-400 mt-1 flex items-center gap-1.5 leading-tight">
                      <Star className="w-3 h-3 text-glow-cyan" /> Applied in real-world projects and production environments.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center flex flex-col justify-center items-center h-full min-h-[350px]">
                  <Cpu className="w-12 h-12 text-purple-400 mb-4 opacity-40 animate-pulse" />
                  <p className="text-xs font-mono text-gray-500">
                    Select a skill to view technologies, experience, and project applications.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
          
        </div>

      </div>
    </section>
  );
}
