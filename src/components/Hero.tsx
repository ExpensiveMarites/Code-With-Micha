import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { PROFILE, PROJECTS_DATA as PROJECTS } from '../data/portfolioData';
import { prefersStill } from '../motion';
import type { GalleryScene } from './galleryScene';

/** Eight screens: each project appears twice. */
const SCREENS = [0, 1].flatMap(() =>
  PROJECTS.map((project) => ({ src: project.images[0].src, color: project.color })),
);

interface Props {
  /** True while a project is open on top of the gallery. */
  covered: boolean;
  onOpen: (index: number, from?: DOMRect) => void;
}

export default function Hero({ covered, onOpen }: Props) {
  const section = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<GalleryScene | null>(null);
  const activeRef = useRef(0);
  const openRef = useRef(onOpen);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [playing, setPlaying] = useState(() => !prefersStill());
  const project = PROJECTS[active];

  useEffect(() => {
    openRef.current = onOpen;
  });

  const open = () => openRef.current(activeRef.current, scene.current?.frontRect());

  useEffect(() => {
    let gone = false;
    const onScroll = () => {
      const height = section.current?.offsetHeight || 1;
      scene.current?.setScroll(Math.min(1, window.scrollY / height));
    };
    import('./galleryScene')
      .then(async ({ GalleryScene }) => {
        if (gone || !host.current) return;
        const created = new GalleryScene(host.current, {
          screens: SCREENS,
          still: prefersStill(),
          onChange: (index) => {
            activeRef.current = index % PROJECTS.length;
            setActive(activeRef.current);
          },
          onOpen: open,
          onDrag: setDragging,
        });
        scene.current = created;
        await created.load();
        if (gone) return;
        onScroll();
        setReady(true);
      })
      .catch(() => {
        scene.current?.dispose();
        scene.current = null;
        if (!gone) setFailed(true);
      });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      gone = true;
      window.removeEventListener('scroll', onScroll);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  const choose = (index: number) => {
    if (scene.current) scene.current.goTo(index, PROJECTS.length);
    else {
      activeRef.current = index;
      setActive(index);
    }
  };

  return (
    <section ref={section} id="work" aria-label="Projects" className="hero flex flex-col px-5 pb-6 pt-20 md:px-10 md:pb-8 md:pt-24">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h1 className="rise text-[clamp(1.9rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-tight">Michaela Joyce Raquin</h1>
        <p className="rise max-w-[24rem] text-soft [animation-delay:120ms] md:text-right">
          Full-stack developer. I build web apps with logins, payments and admin tools.
        </p>
      </div>

      <div className="relative -mx-5 min-h-0 flex-1 md:-mx-10">
        {failed ? (
          <button type="button" onClick={() => onOpen(active)} aria-label={`Open ${project.title}`} className="absolute inset-0 m-auto aspect-[1.55] h-fit max-h-full w-[min(80%,40rem)] overflow-hidden rounded-2xl">
            <img src={project.images[0].src} alt="" className="h-full w-full object-cover object-top" />
          </button>
        ) : (
          <div ref={host} aria-hidden="true" className={`absolute inset-0 touch-pan-y select-none ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`} />
        )}
      </div>

      <div className="grid items-end gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10">
        <div className="flex items-end justify-between gap-5">
          <div key={active} className="rise min-w-0">
            <h2 className="text-xl font-semibold tracking-tight md:text-2xl">{project.title}</h2>
            <p className="mt-1 line-clamp-2 max-w-[34rem] text-sm text-soft md:text-base">{project.summary}</p>
          </div>
          <button type="button" onClick={open} className="btn btn-green shrink-0">
            Open <span className="sr-only">{project.title}</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-end gap-3">
          <ul className="grid flex-1 grid-cols-4 gap-2 md:gap-3 lg:w-[27rem]">
            {PROJECTS.map((item, i) => (
              <li key={item.id}>
                <button type="button" onClick={() => choose(i)} aria-current={i === active} className={`flex h-full min-h-12 w-full flex-col justify-end pb-1 text-left text-xs leading-tight md:text-sm ${i === active ? 'font-semibold' : 'text-soft hover:text-ink'}`}>
                  {item.shortTitle}
                  <span className="mt-2 block h-[3px] w-full overflow-hidden rounded-full bg-ink/15">
                    {i === active && (
                      <span
                        className={`block h-full bg-emerald ${playing && ready ? 'countdown' : ''}`}
                        style={{ animationPlayState: dragging || covered ? 'paused' : 'running' }}
                        onAnimationEnd={() => scene.current?.turn(1)}
                      />
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {!failed && (
            <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause the gallery' : 'Play the gallery'} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/25 hover:bg-ink/5">
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>
      <p className="sr-only">{PROFILE.available}</p>
    </section>
  );
}
