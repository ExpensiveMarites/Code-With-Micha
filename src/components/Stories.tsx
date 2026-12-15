import { PROJECTS_DATA } from '../data/portfolioData';

export default function Stories({ onOpen }: { onOpen: (index: number) => void }) {
  return (
    <section aria-label="Project stories" className="no-scrollbar mt-3 flex gap-4 overflow-x-auto px-5 py-3 sm:justify-around md:mt-4">
      {PROJECTS_DATA.map((project, index) => (
        <button key={project.id} type="button" onClick={() => onOpen(index)} className="group w-20 shrink-0 rounded-xl text-center text-sm font-semibold">
          <span className="story-ring relative block rounded-full p-[3px] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
            <span className="relative block rounded-full bg-page p-[3px]">
              <img src={project.images[0].src} alt="" className="aspect-square w-full rounded-full object-cover object-top" />
            </span>
          </span>
          <span className="mt-2 block leading-tight">{project.shortTitle}</span>
        </button>
      ))}
    </section>
  );
}
