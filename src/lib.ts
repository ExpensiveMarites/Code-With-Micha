import { PROJECTS_DATA } from './data/portfolioData';

/** "ASP.NET Core" becomes "#ASPNETCore". */
export const hashtag = (name: string) => '#' + name.replace('C#', 'CSharp').replace(/[^a-z0-9]/gi, '');

/** How many projects use each technology, most used first. */
export const TAG_COUNTS = Object.entries(
  PROJECTS_DATA.flatMap((project) => project.tech).reduce<Record<string, number>>((counts, name) => {
    counts[name] = (counts[name] ?? 0) + 1;
    return counts;
  }, {}),
).sort((a, b) => b[1] - a[1]);
