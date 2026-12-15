import { Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS_DATA } from '../data/portfolioData';
import portrait from '../assets/profile-cutout.webp';

const FACTS = [
  [PROJECTS_DATA.length, 'projects'],
  [EXPERIENCE.length, 'internship'],
  [EDUCATION.length - 1, 'certification'],
] as const;

const MARQUEE = ['React', 'TypeScript', 'ASP.NET Core', 'SQL', 'Stripe', 'Supabase'];

function MarqueeRow({ gold = false }: { gold?: boolean }) {
  return (
    <p className={`marquee flex w-max ${gold ? 'marquee-reverse' : ''}`}>
      {[0, 1, 2, 3].map((copy) => (
        <span key={copy} className="flex">
          {MARQUEE.map((word) => (
            <span key={word} className={`pr-[0.3em] ${gold ? 'text-gold-400' : ''}`}>
              {word}
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}

export default function ProfileHeader({ onMessage }: { onMessage: () => void }) {
  return (
    <section aria-label="Profile" className="card !rounded-none md:!rounded-2xl">
      <div className="relative h-36 overflow-hidden bg-forest-800 sm:h-48">
        <div aria-hidden="true" className="absolute -inset-x-10 top-1/2 -translate-y-1/2 -rotate-6 font-display text-5xl font-bold leading-[1.15] sm:text-6xl">
          <div className="text-white/15">
            <MarqueeRow />
          </div>
          <div>
            <MarqueeRow gold />
          </div>
          <div className="text-white/15">
            <MarqueeRow />
          </div>
        </div>
      </div>
      <div className="px-5 pb-6">
        <div className="flex items-end justify-between">
          {/* The head rises above the circle, while the shoulders stay inside it. */}
          <div className="group relative -mt-24 h-36 w-36 sm:-mt-28 sm:h-44 sm:w-44">
            <div id="profile-circle" className="absolute inset-0 rounded-full border-4 border-white bg-gold-400" />
            <div className="absolute inset-x-1 bottom-1 top-[-30%] overflow-hidden rounded-b-full">
              <img
                src={portrait}
                alt={`Portrait of ${PROFILE.name}`}
                className="pop-out absolute bottom-0 left-1/2 w-[142%] max-w-none origin-bottom -translate-x-1/2 transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          </div>
          <div className="flex gap-2 pt-3">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="btn btn-line w-11 !px-0">
              <Github className="h-5 w-5" />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="btn btn-line w-11 !px-0">
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
        <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">{PROFILE.name}</h1>
        <p className="mt-1 text-lg">Full-stack developer. I build web apps with logins, payments and admin tools.</p>
        <p className="mt-2 flex items-center gap-1.5 text-soft">
          <MapPin className="h-4 w-4" aria-hidden="true" /> {PROFILE.location}
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
          {FACTS.map(([count, label]) => (
            <li key={label}>
              <strong>{count}</strong> <span className="text-soft">{label}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex items-center gap-2 font-semibold">
          <span className="h-2.5 w-2.5 rounded-full bg-gold-400" aria-hidden="true" /> {PROFILE.available}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button type="button" onClick={onMessage} className="btn btn-green">
            <Mail className="h-4 w-4" /> Message
          </button>
          <a href={PROFILE.resume} download className="btn btn-gold">
            <Download className="h-4 w-4" /> Resume
          </a>
        </div>
      </div>
    </section>
  );
}
