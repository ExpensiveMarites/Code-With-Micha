import { BriefcaseBusiness, FolderKanban, House, Mail, UserRound } from 'lucide-react';
import type { View } from './Feed';

const ITEMS: { view: View; label: string; icon: typeof House }[] = [
  { view: 'all', label: 'Home', icon: House },
  { view: 'projects', label: 'Projects', icon: FolderKanban },
  { view: 'work', label: 'Experience', icon: BriefcaseBusiness },
  { view: 'about', label: 'About', icon: UserRound },
];

interface Props {
  view: View | null;
  onShow: (view: View) => void;
  onMessage: () => void;
}

/** A side rail on larger screens and a bottom tab bar on phones. */
export default function Navigation({ view, onShow, onMessage }: Props) {
  return (
    <header className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white md:sticky md:top-0 md:h-svh md:border-0 md:bg-transparent md:py-6">
      <p className="mb-6 hidden font-display text-3xl font-bold leading-none md:block md:text-center xl:pl-4 xl:text-left">
        <span className="xl:hidden">M</span>
        <span className="hidden xl:inline">Micha</span>
        <span className="text-forest-800">.</span>
      </p>
      <nav aria-label="Main" className="flex justify-around md:flex-col md:gap-1.5">
        {ITEMS.map(({ view: target, label, icon: Icon }) => (
          <button
            key={target}
            type="button"
            onClick={() => onShow(target)}
            aria-current={view === target ? 'page' : undefined}
            aria-label={label}
            className={`flex h-14 w-full items-center justify-center gap-4 rounded-full text-lg transition-colors md:hover:bg-forest-800/10 xl:justify-start xl:px-4 ${
              view === target ? 'font-bold text-forest-800' : ''
            }`}
          >
            <Icon className="h-6 w-6" strokeWidth={view === target ? 2.6 : 2} />
            <span className="hidden xl:inline">{label}</span>
          </button>
        ))}
        <button
          type="button"
          onClick={onMessage}
          aria-label="Message me"
          className="flex h-14 w-full items-center justify-center gap-3 rounded-full text-lg font-bold transition-colors md:mt-4 md:bg-forest-800 md:text-white md:hover:bg-forest-700"
        >
          <Mail className="h-6 w-6" />
          <span className="hidden xl:inline">Message me</span>
        </button>
      </nav>
    </header>
  );
}
