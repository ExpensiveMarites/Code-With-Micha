import { motion } from 'framer-motion';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ExternalLink, GitBranch } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden bg-[#020205] px-4 py-28 md:px-8">
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="absolute bottom-1/4 left-12 h-80 w-80 rounded-full bg-purple-500/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-3 block font-mono text-xs uppercase tracking-[0.3em] text-purple-400">// Selected Work</span>
            <h2 className="text-3xl font-display font-bold tracking-tight text-white sm:text-5xl">
              Featured
              <span className="ml-3 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-8 text-slate-400">
            I prefer depth over volume, so each project below highlights the thinking, constraints, and execution behind the result.
          </p>
        </div>

        <div className="space-y-8">
          {PROJECTS_DATA.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className={`rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-[0_0_45px_rgba(34,211,238,0.08)] backdrop-blur-xl sm:p-7 ${index === 0 ? 'lg:p-8' : ''}`}
            >
              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
                <div className="rounded-[1.25rem] border border-white/10 bg-[#07111d]/80 p-2.5">
                  <div className="aspect-[16/10] overflow-hidden rounded-[1rem] border border-white/10 bg-slate-950">
                    <img
                      src={project.bannerUrl}
                      alt={project.imageAlt || project.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-cyan-300">{project.status}</span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-slate-400">{project.role}</span>
                    </div>
                    <h3 className="text-2xl font-display font-semibold text-white sm:text-3xl">{project.title}</h3>
                    <p className="text-sm leading-7 text-slate-300">{project.overview}</p>

                    {project.highlights?.length ? (
                      <div className="flex flex-wrap gap-2">
                        {project.highlights.map((item) => (
                          <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-300">
                            {item}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  <div className="rounded-[1.1rem] border border-white/10 bg-[#07111d]/70 p-4 text-sm leading-7 text-slate-400">
                    <p className="mb-2"><span className="font-semibold text-white">Outcome:</span> {project.impact}</p>
                    <p><span className="font-semibold text-white">Approach:</span> {project.solution}</p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        onClick={(e) => {
                          const isAnchorLink = project.demoUrl.startsWith('#') || project.demoUrl.includes('/#');

                          if (!isAnchorLink) return;

                          e.preventDefault();
                          const hash = project.demoUrl.includes('#') ? project.demoUrl.split('#')[1] : '';
                          if (!hash) return;

                          const section = document.getElementById(hash);
                          if (section) {
                            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          } else {
                            window.location.hash = `#${hash}`;
                          }
                        }}
                        target={project.demoUrl.startsWith('#') || project.demoUrl.includes('/#') ? undefined : '_blank'}
                        rel={project.demoUrl.startsWith('#') || project.demoUrl.includes('/#') ? undefined : 'noopener noreferrer'}
                        className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-cyan-400"
                      >
                        <ExternalLink className="h-4 w-4" />
                        {project.demoLabel || 'View Demo'}
                      </a>
                    ) : null}
                    {project.githubUrl ? (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/10">
                        <GitBranch className="h-4 w-4" />
                        {project.repoLabel || 'GitHub'}
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-400">
                        <GitBranch className="h-4 w-4" />
                        {project.repoLabel || 'Private Repository'}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}