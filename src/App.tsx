import { useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import { About, Experience, Services } from "./components/Content";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { PROFILE } from "./data/portfolio";

export default function App() {
  const [need, setNeed] = useState<string | null>(null);
  const spot = useRef<HTMLDivElement>(null);

  // Cursor spotlight (desktop pointers only). Updates a CSS variable, so React doesn't re-render.
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        spot.current?.style.setProperty("--x", `${e.clientX}px`);
        spot.current?.style.setProperty("--y", `${e.clientY}px`);
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  const pickService = (id: string) => {
    setNeed(id);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="top" className="relative">
      <div ref={spot} aria-hidden="true" className="spotlight pointer-events-none fixed inset-0 z-30 hidden lg:block" />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-bg"
      >
        Skip to content
      </a>

      <div className="mx-auto min-h-screen max-w-7xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-8">
          <Sidebar />
          <main id="content" className="pt-20 lg:w-[52%] lg:py-24">
            <About />
            <Services onPick={pickService} />
            <Projects />
            <Experience />
            <Contact need={need} setNeed={setNeed} />
            <footer className="max-w-md pb-16 text-sm text-dim sm:pb-0">
              Designed and built by {PROFILE.name} with React, TypeScript and Tailwind CSS. Inspired by the
              classic two-column developer portfolio layout.
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}
