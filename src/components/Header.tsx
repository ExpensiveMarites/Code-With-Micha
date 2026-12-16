import { Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const LINKS = [
  ['Work', '#work'],
  ['About', '#about'],
  ['Contact', '#contact'],
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-3 sm:grid sm:grid-cols-[1fr_auto_1fr] px-5 py-3 md:px-10 md:py-4">
      <a href="#work" className="hidden w-fit rounded-full bg-page px-3 py-2 text-lg font-bold tracking-tight sm:block">
        Micha
      </a>
      <nav aria-label="Main" className="flex items-center rounded-full bg-page p-1">
        {LINKS.map(([label, href]) => (
          <a key={href} href={href} className="flex min-h-11 items-center rounded-full px-3 text-sm font-medium hover:bg-ink/5 md:px-4">
            {label}
          </a>
        ))}
      </nav>
      <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer" className="btn btn-green justify-self-end">
        <Download className="h-4 w-4" /> Resume
      </a>
    </header>
  );
}
