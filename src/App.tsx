import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Contact from './components/Contact';
import ProjectView from './components/ProjectView';
import { PROJECTS_DATA as PROJECTS } from './data/portfolioData';

interface OpenProject {
  index: number;
  from?: DOMRect;
}

/** Each project has its own link, for example /#cineverse. */
const fromAddress = (): OpenProject | null => {
  const index = PROJECTS.findIndex((project) => `#${project.id}` === window.location.hash);
  return index < 0 ? null : { index };
};

export default function App() {
  const [project, setProject] = useState<OpenProject | null>(fromAddress);

  // Keeps the browser's Back button working: it closes an open project.
  useEffect(() => {
    const sync = () => setProject(fromAddress());
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  const open = (index: number, from?: DOMRect) => {
    window.history.pushState({ project: true }, '', `#${PROJECTS[index].id}`);
    setProject({ index, from });
  };
  const next = () => {
    if (!project) return;
    const index = (project.index + 1) % PROJECTS.length;
    window.history.replaceState(window.history.state, '', `#${PROJECTS[index].id}`);
    setProject({ index });
  };
  const close = () => {
    setProject(null);
    if (window.history.state?.project) window.history.back();
    else window.history.replaceState(null, '', window.location.pathname);
  };

  return (
    <>
      <Header />
      <main>
        <Hero covered={project !== null} onOpen={open} />
        <About />
      </main>
      <Contact />
      {project && <ProjectView index={project.index} from={project.from} onClose={close} onNext={next} />}
    </>
  );
}
