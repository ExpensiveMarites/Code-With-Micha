import { useEffect, useState } from 'react';
import { ArrowUpRight, Github, Pause, Play, X } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import type { ProjectItem } from '../types';
import Avatar from './Avatar';

const slidesFor = (project: ProjectItem) => [
  { title: project.title, text: project.summary, image: project.images[0] },
  { title: 'The problem', text: project.challenge, image: project.images[1] },
  { title: 'How I solved it', text: project.solution, image: project.images[2] },
  { title: 'What I learned', text: project.lessons, image: undefined },
];

export default function StoryViewer({ start, onClose }: { start: number; onClose: () => void }) {
  const [position, setPosition] = useState({ project: start, slide: 0 });
  const [paused, setPaused] = useState(false);

  const project = PROJECTS_DATA[position.project];
  const slides = slidesFor(project);
  const slide = slides[position.slide];
  const last = position.slide === slides.length - 1;

  const next = () => {
    if (!last) setPosition({ ...position, slide: position.slide + 1 });
    else if (position.project < PROJECTS_DATA.length - 1) setPosition({ project: position.project + 1, slide: 0 });
    else onClose();
  };
  const previous = () => {
    if (position.slide > 0) setPosition({ ...position, slide: position.slide - 1 });
    else if (position.project > 0) setPosition({ project: position.project - 1, slide: 0 });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') previous();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <dialog
      ref={(el) => {
        if (el && !el.open) el.showModal();
      }}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-label={`${project.title} story`}
      className="m-auto h-svh max-h-none w-full max-w-none overflow-hidden bg-forest-800 text-white sm:h-[min(46rem,94svh)] sm:w-[27rem] sm:rounded-3xl"
    >
      <div className="relative flex h-full flex-col">
        <div className="relative z-10 p-4">
          <div className="flex gap-1.5" aria-hidden="true">
            {slides.map((item, i) => (
              <span key={item.title} className="h-1 flex-1 overflow-hidden rounded-full bg-white/30">
                {i < position.slide && <span className="block h-full bg-gold-400" />}
                {i === position.slide && (
                  <span
                    key={`${position.project}-${i}`}
                    className="story-progress block h-full bg-gold-400"
                    style={{ animationPlayState: paused ? 'paused' : 'running' }}
                    onAnimationEnd={next}
                  />
                )}
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-3">
            <Avatar className="h-10 w-10" />
            <p className="min-w-0 flex-1 truncate font-bold">{project.shortTitle}</p>
            <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play' : 'Pause'} className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10">
              {paused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
            </button>
            <button type="button" onClick={onClose} aria-label="Close story" className="-ml-2 grid h-11 w-11 place-items-center rounded-full hover:bg-white/10">
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        <div key={`${position.project}-${position.slide}`} className="post flex min-h-0 flex-1 flex-col justify-center gap-6 px-6 pb-8">
          {slide.image && (
            <img
              src={slide.image.src}
              alt={slide.image.alt}
              className={`mx-auto min-h-0 rounded-xl ${slide.image.portrait ? 'max-h-[55%] object-contain' : 'w-full'}`}
            />
          )}
          <div aria-live="polite">
            <h2 className="font-display text-4xl font-bold text-gold-200 leading-tight">{slide.title}</h2>
            <p className="mt-3 text-lg leading-relaxed">{slide.text}</p>
          </div>
          {last && (project.demoUrl || project.githubUrl) && (
            <div className="relative z-10 flex gap-3">
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                  Live demo <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn border border-white/40 hover:bg-white/10">
                  <Github className="h-4 w-4" /> Code
                </a>
              )}
            </div>
          )}
        </div>

        {/* Tap the left side to go back and the right side to go on. */}
        <button type="button" onClick={previous} aria-label="Previous" className="absolute inset-y-0 left-0 top-24 w-1/3" />
        <button type="button" onClick={next} aria-label="Next" className="absolute inset-y-0 right-0 top-24 w-2/3" />
      </div>
    </dialog>
  );
}
