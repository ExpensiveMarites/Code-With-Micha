import { useState, useEffect } from 'react';
import ParticleBackground from './components/ParticleBackground';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SkillsNetwork from './components/SkillsNetwork';
import Projects from './components/Projects';
import ExperiencePathway from './components/ExperiencePathway';
import WhyHireMe from './components/WhyHireMe';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [trailPos, setTrailPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);

  // 1. Detect mouse movement to draw elite custom tracking pointer & halo
  useEffect(() => {
    // only activate custom cursor if the device has a mouse input (pointer: fine)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (mediaQuery.matches) {
      setIsPointer(true);
      document.body.classList.add('custom-cursor-active');
    }

    const updateMousePos = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updateMousePos);
    return () => {
      window.removeEventListener('mousemove', updateMousePos);
      document.body.classList.remove('custom-cursor-active');
    };
  }, []);

  // 2. Linear interpolation spring effect for the cursor trail halo
  useEffect(() => {
    if (!isPointer) return;
    let frameId: number;

    const lerpTrail = () => {
      setTrailPos((prev) => {
        const dx = mousePos.x - prev.x;
        const dy = mousePos.y - prev.y;
        return {
          x: prev.x + dx * 0.15, // speed coefficient
          y: prev.y + dy * 0.15
        };
      });
      frameId = requestAnimationFrame(lerpTrail);
    };

    frameId = requestAnimationFrame(lerpTrail);
    return () => cancelAnimationFrame(frameId);
  }, [mousePos, isPointer]);

  return (
    <div className="relative min-h-screen z-10 select-none overflow-hidden bg-[#020205]">
      
      {/* Background Atmosphere */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-fuchsia-900/20 rounded-full blur-[100px]"></div>
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-cyan-900/10 rounded-full blur-[80px]"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]"></div>
      </div>
      
      {/* 1. INITIAL SYSTEM BOOT LOGS PRELOADER */}
      {!isLoaded && <Preloader onComplete={() => setIsLoaded(true)} />}

      {/* 2. CUSTOM CURSOR GLOW (Fine input mouse only for peak accessibility matching specifications) */}
      {isPointer && isLoaded && (
        <>
          {/* Centered focal tip */}
          <div
            className="fixed top-0 left-0 w-2.5 h-2.5 bg-gradient-to-tr from-cyan-400 to-purple-500 rounded-full pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_8px_rgba(6,182,212,0.8)]"
            style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
          />
          {/* Spring halo lag ring */}
          <div
            className="fixed top-0 left-0 w-8 h-8 border border-purple-500/30 rounded-full pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-75 shadow-[0_0_12px_rgba(168,85,247,0.15)] bg-purple-500/5"
            style={{ left: `${trailPos.x}px`, top: `${trailPos.y}px` }}
          />
        </>
      )}

      {/* 3. INTERACTIVE PARTICLE GRAPH BACKBONE */}
      <ParticleBackground />

      {/* 4. CORE IMMERSIVE CONTENT SHELLS */}
      {isLoaded && (
        <div className="relative z-10 flex flex-col justify-start w-full">
          {/* Header Portal */}
          <Navbar />

          {/* Majestic Hero core */}
          <Hero />

          {/* Storyline About */}
          <About />

          {/* Interactive Skills Network graph */}
          <SkillsNetwork />

          {/* Cinematic Releases Grid + Live sandbox film client */}
          <Projects />

          {/* Experience circuit pathways */}
          {/* <ExperiencePathway /> */}

          {/* Manifesto & Value statements */}
          <WhyHireMe />

          {/* Encrypted contact dialogue */}
          <Contact />

          {/* System Footer information */}
          <Footer />
        </div>
      )}

    </div>
  );
}
