import { useLayoutEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS_DATA as PROJECTS } from '../data/portfolioData';
import { prefersStill } from '../motion';

interface Props {
  index: number;
  /** Where the gallery screen was, so the cover can fly out of it. */
  from?: DOMRect;
  onClose: () => void;
  onNext: () => void;
}

export default function ProjectView({ index, from, onClose, onNext }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const cover = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const closing = useRef(false);
  const closed = useRef(false);
  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  useLayoutEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
    title.current?.focus({ preventScroll: true });
    dialog.current?.scrollTo(0, 0);
    if (prefersStill() || !cover.current || !backdrop.current) return;
    const to = cover.current.getBoundingClientRect();
    const start = from
      ? `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`
      : 'translateY(60px)';
    const ease = 'cubic-bezier(0.7, 0, 0.15, 1)';
    const flight = cover.current.animate([{ transform: start }, { transform: 'none' }], { duration: from ? 850 : 500, easing: ease });
    const fill = backdrop.current.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0)' }], { duration: from ? 850 : 500, easing: ease });
    return () => {
      flight.cancel();
      fill.cancel();
    };
  }, [index, from]);

  // The browser can also close the dialog itself, so this makes sure it only counts once.
  const finish = () => {
    if (closed.current) return;
    closed.current = true;
    onClose();
  };

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    if (prefersStill() || !dialog.current) return finish();
    const leave = dialog.current.animate([{ transform: 'none' }, { transform: 'translateY(100%)' }], { duration: 500, easing: 'cubic-bezier(0.7, 0, 0.2, 1)', fill: 'forwards' });
    leave.onfinish = finish;
  };

  const story = [
    ['The problem', project.challenge],
    ['What I built', project.solution],
    ['What I learned', project.lessons],
  ];

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      onClose={finish}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overflow-x-hidden bg-transparent text-ink"
    >
      <div className="sticky top-0 z-20 mx-auto flex h-[4.75rem] max-w-[76rem] items-center px-5 md:px-10">
        <button type="button" onClick={close} className="btn bg-white text-ink hover:bg-page">
          <ArrowLeft className="h-4 w-4" /> Back to gallery
        </button>
      </div>
      <div className="relative -mt-[4.75rem] pt-[4.75rem]" style={{ color: project.ink }}>
        <div ref={backdrop} className="absolute inset-x-0 top-0 h-full min-h-dvh" style={{ background: project.color }} />
        <header key={project.id} className="relative mx-auto grid max-w-[76rem] items-center gap-8 px-5 pb-12 pt-4 md:px-10 md:pb-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div className="late order-2 lg:order-1">
            <p className="text-sm">
              {project.kind}, {project.role.charAt(0).toLowerCase() + project.role.slice(1)}
            </p>
            <h2 ref={title} id="project-title" tabIndex={-1} className="outline-none! shadow-none! mt-2 text-[clamp(1.8rem,3.4vw,2.9rem)] font-semibold leading-[1.08] tracking-tight">
              {project.title}
            </h2>
            <p className="mt-4 max-w-[34rem] text-lg leading-relaxed">{project.summary}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn bg-white text-ink hover:bg-page">
                  <ExternalLink className="h-4 w-4" /> Try it live
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn border border-current/50 hover:bg-current/10">
                  <Github className="h-4 w-4" /> View code
                </a>
              )}
              {project.note && <p className="text-sm">{project.note}</p>}
            </div>
          </div>
          <div ref={cover} className="order-1 aspect-[1.55] origin-top-left overflow-hidden rounded-xl bg-white lg:order-2">
            <img src={project.images[0].src} alt={project.images[0].alt} className="h-full w-full object-cover object-top" />
          </div>
        </header>
      </div>

      <div key={project.id} className="late relative bg-page">
        <div className="mx-auto max-w-[76rem] px-5 py-12 md:px-10 md:py-20">
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
            {story.map(([title, text]) => (
              <section key={title}>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-soft">{text}</p>
              </section>
            ))}
          </div>

          <div className="mt-14 grid gap-10 border-t border-ink/15 pt-10 lg:grid-cols-3 lg:gap-12">
            <section className="lg:col-span-2">
              <h3 className="text-xl font-semibold">{project.kind === 'Internship' ? 'What I did' : 'Main features'}</h3>
              <ul className="mt-3">
                {project.highlights.map((item) => (
                  <li key={item} className="border-b border-ink/10 py-3 leading-relaxed last:border-0">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h3 className="text-xl font-semibold">Built with</h3>
              <p className="mt-3 leading-loose text-soft">{project.tech.join(', ')}</p>
            </section>
          </div>

          {project.images.length > 1 && (
            <div className="mt-14 grid gap-5 md:grid-cols-2">
              {project.images.slice(1).map((image) => (
                <img key={image.src} src={image.src} alt={image.alt} loading="lazy" className="w-full rounded-xl border border-ink/10" />
              ))}
            </div>
          )}
        </div>

        <button type="button" onClick={onNext} className="group block w-full text-left" style={{ background: next.color, color: next.ink }}>
          <span className="mx-auto flex max-w-[76rem] items-center justify-between gap-6 px-5 py-10 md:px-10 md:py-14">
            <span>
              <span className="block text-sm">Next project</span>
              <span className="mt-1 block text-2xl font-semibold tracking-tight md:text-4xl">{next.title}</span>
            </span>
            <ArrowRight className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:translate-x-2" />
          </span>
        </button>
      </div>
    </dialog>
  );
}
