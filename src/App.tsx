import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Work from "./components/Work";
import { About, Experience, Process, Skills, Stats } from "./components/Sections";
import Contact from "./components/Contact";
import { PROFILE } from "./data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./components/ui";

export default function App() {
  return (
    <>
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-cream"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Work />
        <Process />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <footer className="border-t-[2.5px] border-ink bg-ink px-5 py-10 text-cream md:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-2xl font-extrabold">{PROFILE.brand} ✦</p>
            <p className="mt-1 text-sm text-cream/70">
              © {new Date().getFullYear()} {PROFILE.name}. Designed & built by me with React + Tailwind.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full border-2 border-cream transition-transform hover:-rotate-12 hover:bg-cream hover:text-ink">
              <GitHubIcon />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full border-2 border-cream transition-transform hover:rotate-12 hover:bg-cream hover:text-ink">
              <LinkedInIcon />
            </a>
            <a href="#top" className="rounded-full border-2 border-cream px-4 py-2 text-sm font-bold transition-colors hover:bg-sun hover:text-ink">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
