import { motion } from 'framer-motion';
import { BookOpen, Compass, Layers3 } from 'lucide-react';

const STORY_POINTS = [
  {
    title: 'A foundation in empathy and communication',
    description: 'My path into development started with a strong instinct for understanding people, organizing information, and translating needs into thoughtful digital experiences.',
    icon: BookOpen
  },
  {
    title: 'AI as a tool, not a shortcut',
    description: 'AI helps me move faster through routine coding and complex problems, but the ownership of decisions, structure, and quality always stays with me.',
    icon: Compass
  },
  {
    title: 'Focused on polished product thinking',
    description: 'I enjoy building interfaces that are intuitive, responsive, and memorable while pairing them with solid backend logic and maintainable architecture.',
    icon: Layers3
  }
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#020205] px-4 py-28 md:px-8">
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="absolute -bottom-20 right-0 h-96 w-96 rounded-full bg-cyan-500/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-3 block font-mono text-xs uppercase tracking-[0.3em] text-purple-400">// About Me</span>
            <h2 className="text-3xl font-display font-bold tracking-tight text-white sm:text-5xl">
              From curiosity to
              <span className="ml-3 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                product-minded development
              </span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-8 text-slate-400 md:text-right">
            I became interested in software development because I enjoy turning ideas into tools that feel effortless for the people using them.
          </p>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_0_50px_rgba(34,211,238,0.08)] backdrop-blur-xl"
          >
            <p className="text-lg leading-8 text-slate-300">
              I&apos;m a full-stack developer who enjoys building digital experiences that are both technically solid and genuinely pleasant to use. My work spans React, ASP.NET Core, SQL Server, WordPress, and modern UI systems, but the common thread is always the same: create something thoughtful, useful, and memorable.
            </p>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              What motivates me most is the opportunity to keep learning while building products that solve real problems. I care about responsive design, clean architecture, and the little details that make a product feel premium without becoming overbuilt.
            </p>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              I especially enjoy building applications where the user experience feels effortless, whether that means a cinematic browsing flow, a school management system, or a content-forward website for a real audience.
            </p>
          </motion.div>

          <div className="space-y-4">
            {STORY_POINTS.map((point, index) => {
              const Icon = point.icon;
              return (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.12 }}
                  className="rounded-[1.5rem] border border-white/10 bg-[#07111d]/80 p-5 backdrop-blur-md"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-2 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{point.title}</h3>
                  </div>
                  <p className="text-sm leading-7 text-slate-400">{point.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
