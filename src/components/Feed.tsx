import { Award, BriefcaseBusiness, GraduationCap, X } from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROJECTS_DATA, SKILL_GROUPS } from '../data/portfolioData';
import { hashtag, TAG_COUNTS } from '../lib';
import Contact from './Contact';
import Post from './Post';
import ProjectPost from './ProjectPost';

export type View = 'all' | 'projects' | 'work' | 'about';

const TABS: { view: View; label: string }[] = [
  { view: 'all', label: 'All posts' },
  { view: 'projects', label: 'Projects' },
  { view: 'work', label: 'Experience' },
  { view: 'about', label: 'About' },
];

const USED_TAGS = new Set(TAG_COUNTS.map(([name]) => name));

interface Props {
  view: View;
  tag: string | null;
  onShow: (view: View) => void;
  onTag: (tag: string) => void;
  onClearTag: () => void;
  onStory: (index: number) => void;
}

export default function Feed({ view, tag, onShow, onTag, onClearTag, onStory }: Props) {
  const showing = (target: View) => !tag && (view === 'all' || view === target);
  const projects = PROJECTS_DATA.map((project, index) => ({ project, index })).filter(({ project }) =>
    tag ? project.tech.includes(tag) : showing('projects'),
  );

  return (
    <section id="feed" aria-label="Posts" className="mt-3 min-h-svh scroll-mt-0">
      <div className="sticky top-0 z-20 bg-page pb-3 pt-1">
        {tag ? (
          <div className="flex min-h-12 items-center justify-between gap-3 px-5 md:px-1">
            <h2 className="text-lg font-bold">
              Projects with <span className="text-forest-800">{hashtag(tag)}</span>
            </h2>
            <button type="button" onClick={onClearTag} className="btn btn-line !px-4">
              <X className="h-4 w-4" /> Clear
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-4">
            {TABS.map((tab) => (
              <button
                key={tab.view}
                type="button"
                onClick={() => onShow(tab.view)}
                aria-pressed={view === tab.view}
                className={`min-h-12 border-b-4 px-1 text-[0.95rem] transition-colors ${
                  view === tab.view ? 'border-forest-800 font-bold text-forest-800' : 'border-line text-soft hover:text-forest-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-4">
        {projects.map(({ project, index }) => (
          <ProjectPost key={project.id} project={project} pinned={index === 0} onTag={onTag} onStory={() => onStory(index)} />
        ))}

        {showing('work') &&
          EXPERIENCE.map((job) => (
            <Post key={job.title} id="internship" meta={job.period}>
              <div className="mt-4 bg-forest-800 px-5 py-8 text-center text-white">
                <BriefcaseBusiness className="mx-auto h-10 w-10 text-gold-400" aria-hidden="true" />
                <h3 className="mx-auto mt-3 max-w-md text-2xl font-bold leading-tight">{job.title}</h3>
                <p className="mt-2 text-mist">{job.org}</p>
              </div>
              <ul className="list-disc space-y-1.5 px-5 pl-10 pt-4 marker:text-gold-400">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Post>
          ))}

        {showing('work') &&
          EDUCATION.map((item, i) => {
            const Icon = i ? Award : GraduationCap;
            return (
              <Post key={item.title} id={i ? 'certification' : 'degree'} meta={i ? `Certification, ${item.period}` : 'Education'}>
                <div className="flex items-start gap-4 px-5 pt-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gold-400 text-forest-950">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold leading-snug">{item.title}</h3>
                    {!i && <p className="text-soft">{item.org}</p>}
                  </div>
                </div>
              </Post>
            );
          })}

        {showing('about') && (
          <>
            <Post id="about" meta="About me">
              <p className="mt-4 bg-forest-800 px-6 py-14 text-center font-bold text-gold-200 font-display text-2xl leading-snug sm:text-3xl">
                I got into software because I enjoy turning ideas into tools that feel easy to use.
              </p>
              <p className="px-5 pt-4">
                In one internship I worked on a .NET ERP, a WordPress site and an AWS server, so I&apos;m used to picking up new tools on the job.
              </p>
            </Post>
            <Post id="skills" meta="Skills">
              <div className="space-y-5 px-5 pt-4">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.title}>
                    <h3 className="font-bold">{group.title}</h3>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={item}>
                          {USED_TAGS.has(item) ? (
                            <button type="button" onClick={() => onTag(item)} className="rounded-full bg-forest-800 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-forest-700">
                              {item}
                            </button>
                          ) : (
                            <span className="inline-block rounded-full bg-line px-3.5 py-1.5 text-sm font-semibold">{item}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <p className="text-sm text-soft">Tap a green skill to see the projects that use it.</p>
              </div>
            </Post>
            <Post id="ai" meta="How I use AI" tone="emerald">
              <p className="px-5 pt-3 text-lg">
                I use AI to speed up routine coding and debugging. I decide the structure, and I&apos;m responsible for the result.
              </p>
            </Post>
          </>
        )}

        {!tag && <Contact />}
      </div>
    </section>
  );
}
