import { motion } from "framer-motion";
import { Code, Cpu, Database, GitBranch } from "lucide-react";

const SKILL_GROUPS = [
  {
    title: "Frontend",
    subtitle: "Interface systems that feel polished and intuitive",
    icon: Code,
    accent: "from-cyan-500/30 to-cyan-400/10",
    items: [
      {
        name: "React",
        detail:
          "Built responsive components and interactive flows for CineVerse and client-facing product experiences.",
      },
      {
        name: "JavaScript",
        detail:
          "Used modern JavaScript patterns to keep interfaces dynamic, readable, and maintainable.",
      },
      {
        name: "Tailwind CSS",
        detail:
          "Applied utility-driven styling to create crisp layouts and consistent visual systems.",
      },
      {
        name: "Framer Motion",
        detail:
          "Added subtle motion to improve experience without overwhelming the interface.",
      },
    ],
  },
  {
    title: "Backend",
    subtitle: "Reliable logic and service layers behind the UI",
    icon: Cpu,
    accent: "from-violet-500/30 to-purple-400/10",
    items: [
      {
        name: "ASP.NET Core",
        detail:
          "Worked with API-driven architecture and backend services for enterprise and full-stack solutions.",
      },
      {
        name: "RESTful APIs",
        detail:
          "Connected data and services through thoughtful request handling and structured responses.",
      },
      {
        name: "SQL Server",
        detail:
          "Used relational data design and queries to support real-world application workflows.",
      },
    ],
  },
  {
    title: "Database",
    subtitle: "Clear data structures that support real product needs",
    icon: Database,
    accent: "from-emerald-500/30 to-emerald-400/10",
    items: [
      {
        name: "SQL Server",
        detail:
          "Wrote and optimized queries for reading, updating, and retrieving data in production-style contexts.",
      },
      {
        name: "PostgreSQL",
        detail:
          "Structured relational data carefully so business logic and reporting remain dependable.",
      },
      {
        name: "Supabase",
        detail:
          "Used for auth, database, and row-level security in full-stack application development.",
      },
    ],
  },
  {
    title: "Development Tools",
    subtitle: "Workflow habits that keep delivery clean and collaborative",
    icon: GitBranch,
    accent: "from-fuchsia-500/30 to-fuchsia-400/10",
    items: [
      {
        name: "Git & GitHub",
        detail:
          "Managed version control and collaborative development across feature work and updates.",
      },
      {
        name: "AWS",
        detail:
          "Supported deployment and hosting tasks for production-facing websites and applications.",
      },
      {
        name: "WordPress",
        detail:
          "Delivered and maintained a live institutional website with structured content and responsive layout needs.",
      },
      {
        name: "AI-Assisted Development",
        detail:
          "Applied AI tools to accelerate everyday coding, debugging, and architecture decisions while keeping ownership of the systems thinking",
      },
    ],
  },
];

export default function SkillsNetwork() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#020205] px-4 py-28 md:px-8"
    >
      <div className="absolute inset-0 bg-mesh-grid opacity-40" />
      <div className="absolute left-1/4 top-1/3 h-24 w-24 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 h-28 w-28 rounded-full bg-purple-400/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-3 block font-mono text-xs uppercase tracking-[0.3em] text-cyan-400">
            // Skills & Tools
          </span>
          <h2 className="text-3xl font-display font-bold tracking-tight text-white sm:text-5xl">
            Technologies I use to build
            <span className="ml-3 bg-gradient-to-r from-cyan-400 via-emerald-400 to-purple-400 bg-clip-text text-transparent">
              thoughtful products
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
            I focus on practical implementation: choosing the right stack,
            shipping with intention, and making sure each project feels polished
            for its audience.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-[0_0_35px_rgba(34,211,238,0.08)] backdrop-blur-xl"
              >
                <div
                  className={`mb-5 rounded-2xl bg-gradient-to-br ${group.accent} p-3`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#07111d]/80 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-400">
                  {group.subtitle}
                </p>
                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="rounded-2xl border border-white/10 bg-[#07111d]/70 p-3"
                    >
                      <div className="mb-1 flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-100">
                          {item.name}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.25em] text-cyan-300">
                          Applied
                        </span>
                      </div>
                      <p className="text-sm leading-7 text-slate-400">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
