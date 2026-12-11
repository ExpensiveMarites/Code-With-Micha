import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Work from "./components/Work";
import { Experience, Skills } from "./components/Experience";
import About from "./components/About";
import Contact from "./components/Contact";
import { PROFILE } from "./data/portfolio";

export default function App() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <footer className="border-t border-line px-5 py-10 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
          <p>Built with React, TypeScript and Tailwind CSS.</p>
        </div>
      </footer>
    </>
  );
}
