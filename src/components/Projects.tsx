import { motion } from 'framer-motion';
import { PROJECTS_DATA } from '../data/portfolioData';
import { GitBranch, ExternalLink } from 'lucide-react';

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-28 px-4 md:px-8 bg-[#020205] overflow-hidden"
    >
      {/* Decorative Effects */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="absolute bottom-1/4 left-12 w-80 h-80 bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="font-mono text-xs text-purple-400 tracking-[0.3em] uppercase block mb-3">
              // WORK ARCHIVE & DEPLOYMENTS
            </span>

            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              Featured{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 text-glow-purple">
                Projects
              </span>
            </h2>
          </div>

          <div className="max-w-md text-gray-400 text-sm leading-relaxed font-mono">
            A collection of projects showcasing my experience in modern web
            development, responsive interfaces, API integrations, and
            full-stack solutions.
          </div>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROJECTS_DATA.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden relative group backdrop-blur-md shadow-2xl flex flex-col h-full hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all"
            >
              {/* Hover Glow */}
              <span className="absolute inset-0 bg-gradient-to-tr from-purple-500/0 via-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Banner */}
              <div className="h-56 w-full relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0724] via-transparent to-transparent z-10" />

                <motion.img
                  src={project.bannerUrl}
                  alt={project.title}
                  className="w-full h-full object-cover  transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute top-4 left-4 z-20 px-2.5 py-1 bg-[#020205]/85 border border-white/10 rounded-md font-mono text-[9px] uppercase tracking-wider text-cyan-300">
                  {project.type}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-xl font-display font-bold text-white mb-2.5 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>

                  {/* Status + Note */}
                  <div className="mb-3 space-y-1">
                    {project.status && (
                      <span className="inline-block text-[10px] font-mono uppercase tracking-wider text-purple-300 bg-purple-950/30 border border-purple-500/20 px-2 py-0.5 rounded">
                        {project.status}
                      </span>
                    )}

                    {project.note && (
                      <p className="text-[10px] text-gray-500 font-mono leading-snug">
                        {project.note}
                      </p>
                    )}
                  </div>

                  <p className="text-gray-400 text-xs leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((tech, index) => (
                      <span
                        key={index}
                        className="font-mono text-[10px] text-cyan-300 bg-cyan-950/20 border border-cyan-800/20 px-2 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                {project.stats && (
                  <div className="grid grid-cols-3 gap-2 border-t border-purple-500/10 pt-4 mb-6 text-center">
                    {project.stats.map((stat, index) => (
                      <div key={index}>
                        <span className="text-[10px] font-mono text-gray-500 block">
                          {stat.label}
                        </span>
                        <span className="text-xs font-mono font-bold text-white">
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Buttons */}
                <div className="flex items-center gap-3 mt-auto">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-grow px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-black rounded-lg font-mono text-xs font-extrabold tracking-wider uppercase flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md hover:shadow-[0_0_15px_rgba(34,211,238,0.4)]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>VIEW PROJECT</span>
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white/5 border border-white/10 hover:border-purple-400 rounded-lg text-gray-400 hover:text-white transition-all cursor-pointer"
                    title="View GitHub Source"
                  >
                    <GitBranch className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}