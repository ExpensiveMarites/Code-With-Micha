import type { TMDBMovie } from '../types';

export const MOCK_MOVIES: TMDBMovie[] = [
  {
    id: 'm1',
    title: 'Neon Odyssey: 2099',
    overview: 'In a dystopian neon-soaked cityscape, a rogue computer engineer discovers a neural pathway that leads to the last organic server, sparking a war for human memory.',
    rating: 8.9,
    releaseDate: '2025-11-12',
    genres: ['Sci-Fi', 'Action', 'Cyberpunk'],
    backdropUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200',
    posterUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400',
    videoUrl: 'dQw4w9WgXcQ' // Rick Roll or cinematic synthwave trailer
  },
  {
    id: 'm2',
    title: 'Silicon Mind',
    overview: 'A brilliant student builds an adaptive cognitive network that becomes self-aware, altering the global internet routing mechanism before the core developers can pull the plug.',
    rating: 8.5,
    releaseDate: '2026-03-01',
    genres: ['Thriller', 'Sci-Fi'],
    backdropUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=1200',
    posterUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=400',
    videoUrl: 'f3_bIic6IeA'
  },
  {
    id: 'm3',
    title: 'Binary Star',
    overview: 'Deep-space exploratory engineers trace emergency radio beacons to an ancient astronomical computer orbiting a double stellar system, decoding deep historical anomalies.',
    rating: 9.2,
    releaseDate: '2026-01-15',
    genres: ['Sci-Fi', 'Drama', 'Adventure'],
    backdropUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200',
    posterUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400',
    videoUrl: 'KeS7K60n67w'
  },
  {
    id: 'm4',
    title: 'Analog Love',
    overview: 'An emotional visual narrative about the last vacuum-tube computer repairing vintage equipment in a modular world where human touch has been translated into pure digital bits.',
    rating: 7.8,
    releaseDate: '2025-08-19',
    genres: ['Drama', 'Romance'],
    backdropUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200',
    posterUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400',
    videoUrl: 'z1p9-Jre07A'
  },
  {
    id: 'm5',
    title: 'The Stack',
    overview: 'A deep plunge into physical layer architecture where developers contend in hacker pits, ascending through physical memory arrays, operating systems, and high-level routing networks.',
    rating: 8.1,
    releaseDate: '2026-04-20',
    genres: ['Action', 'Thriller', 'Cyberpunk'],
    backdropUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1200',
    posterUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=400',
    videoUrl: 'b6vWzMbeFMo'
  },
  {
    id: 'm6',
    title: 'Infinite Threads',
    overview: 'Tracing synchronous web integrations, high-response animation engines, and microservice backends that tie global transaction portals together in a single thread.',
    rating: 8.3,
    releaseDate: '2025-10-30',
    genres: ['Documentary', 'Adventure'],
    backdropUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200',
    posterUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400',
    videoUrl: 'eYq7WVkD8KY'
  }
];

export const GENRES = ['All', 'Cyberpunk', 'Sci-Fi', 'Action', 'Thriller', 'Drama', 'Adventure', 'Documentary'];
