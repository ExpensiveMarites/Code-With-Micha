import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, CirclePlay, Github, Heart, Lock } from 'lucide-react';
import type { ProjectItem } from '../types';
import { hashtag } from '../lib';
import HeartBurst from './HeartBurst';
import Post from './Post';

function Carousel({ images, onLike }: { images: ProjectItem['images']; onLike: () => void }) {
  const [hearts, setHearts] = useState(0);
  const lastTap = useRef(0);
  const tap = () => {
    const now = Date.now();
    if (now - lastTap.current < 320) {
      setHearts((count) => count + 1);
      onLike();
      lastTap.current = 0;
    } else lastTap.current = now;
  };
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const go = (index: number) => track.current?.scrollTo({ left: index * track.current.clientWidth, behavior: 'smooth' });

  return (
    <div className="relative mt-4 border-y border-line bg-page">
      <div
        ref={track}
        onClick={tap}
        onScroll={(e) => setCurrent(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
      >
        {images.map((image) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            className={`aspect-[16/10] w-full shrink-0 snap-center ${image.portrait ? 'object-contain' : 'object-cover object-top'}`}
          />
        ))}
      </div>
      {hearts > 0 && (
        <span key={hearts} aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
          <Heart className="big-heart h-28 w-28 fill-gold-400 text-gold-400" />
          <HeartBurst size={170} />
        </span>
      )}
      {images.length > 1 && (
        <>
          {current > 0 && (
            <button type="button" onClick={() => go(current - 1)} aria-label="Previous photo" className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-forest-950/85 text-white">
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}
          {current < images.length - 1 && (
            <button type="button" onClick={() => go(current + 1)} aria-label="Next photo" className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-forest-950/85 text-white">
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
          <p className="absolute right-3 top-3 rounded-full bg-forest-950/85 px-3 py-1 text-sm font-semibold text-white">
            {current + 1}/{images.length}
          </p>
        </>
      )}
    </div>
  );
}

interface Props {
  project: ProjectItem;
  pinned?: boolean;
  onTag: (tag: string) => void;
  onStory: () => void;
}

export default function ProjectPost({ project, pinned, onTag, onStory }: Props) {
  const [likeSignal, setLikeSignal] = useState(0);

  return (
    <Post
      id={project.id}
      meta={`${project.kind}, ${project.role.toLowerCase()}`}
      pinned={pinned}
      likeSignal={likeSignal}
      actions={
        <>
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line !px-4">
              <Github className="h-4 w-4" /> Code
            </a>
          )}
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-main !px-4">
              Live demo <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.note && (
            <p className="flex items-center gap-1.5 text-sm text-soft">
              <Lock className="h-4 w-4" aria-hidden="true" /> {project.note}
            </p>
          )}
        </>
      }
    >
      <div className="px-5 pt-3">
        <h3 className="text-xl font-bold">{project.title}</h3>
        <p className="mt-1">{project.summary}</p>
      </div>
      <Carousel images={project.images} onLike={() => setLikeSignal((count) => count + 1)} />
      <div className="px-5 pt-4">
        <ul className="list-disc space-y-1 pl-5 marker:text-gold-400">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-3 flex flex-wrap gap-x-2.5 gap-y-1">
          {project.tech.map((name) => (
            <button key={name} type="button" onClick={() => onTag(name)} className="tag">
              {hashtag(name)}
            </button>
          ))}
        </p>
        <button type="button" onClick={onStory} className="btn btn-main mt-4 w-full">
          <CirclePlay className="h-5 w-5" /> Watch how I built it
        </button>
      </div>
    </Post>
  );
}
