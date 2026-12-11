import { lazy, Suspense, useEffect, useState } from "react";
import Lenis from "lenis";
import { Header, Hero } from "./components/Hero";
import Works from "./components/Works";
import { About, Contact, Services } from "./components/Sections";
import { ThreeContext } from "./lib/three-context";
import { use3D } from "./lib/use3d";

const Stage = lazy(() => import("./three/Stage"));

export default function App() {
  const live = use3D();
  const [need, setNeed] = useState<string | null>(null);

  // Smooth scrolling (skipped when the visitor prefers reduced motion).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, anchors: true });
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);

  const pickService = (id: string) => {
    setNeed(id);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <ThreeContext.Provider value={live}>
      <div className="grain">
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-hot focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
        >
          Skip to content
        </a>
        <Header />
        <main>
          <Hero />
          <Works />
          <Services onPick={pickService} />
          <About />
          <Contact need={need} setNeed={setNeed} />
        </main>
        {live && (
          <Suspense fallback={null}>
            <Stage />
          </Suspense>
        )}
      </div>
    </ThreeContext.Provider>
  );
}
