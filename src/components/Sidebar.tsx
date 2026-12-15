import { Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { hashtag, TAG_COUNTS } from '../lib';

interface Props {
  activeTag: string | null;
  onTag: (tag: string) => void;
  onMessage: () => void;
}

export default function Sidebar({ activeTag, onTag, onMessage }: Props) {
  return (
    <aside className="hidden py-5 lg:block">
      <div className="sticky top-5 space-y-4">
        <section className="rounded-2xl bg-forest-800 p-5 text-white">
          <h2 className="font-display text-2xl font-bold">Looking for a developer?</h2>
          <p className="mt-1">{PROFILE.available}.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={onMessage} className="btn btn-gold">
              Message me
            </button>
            <a href={PROFILE.resume} download className="btn btn-line">
              <Download className="h-4 w-4" /> Resume
            </a>
          </div>
        </section>
        <section className="card py-5">
          <h2 className="px-5 font-display text-2xl font-bold">What I use most</h2>
          <ul className="mt-2">
            {TAG_COUNTS.slice(0, 6).map(([name, count]) => (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => onTag(name)}
                  aria-pressed={activeTag === name}
                  className={`w-full px-5 py-2 text-left transition-colors hover:bg-page ${activeTag === name ? 'text-forest-800' : ''}`}
                >
                  <span className="block font-bold">{hashtag(name)}</span>
                  <span className="text-sm text-soft">
                    {count} {count === 1 ? 'project' : 'projects'}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <p className="px-5 text-sm text-soft">
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
      </div>
    </aside>
  );
}
