import type { SkillNode, ProjectItem, JourneyNode } from '../types';

export const SKILL_NODES: SkillNode[] = [
  {
    id: 's1',
    name: 'React',
    category: 'frontend',
    level: 95,
    x: 25,
    y: 20,
    iconName: 'React',
    description: 'Building reusable components, state management, API integration, routing, and responsive user interfaces.'
  },
  {
    id: 's2',
    name: 'JavaScript',
    category: 'frontend',
    level: 92,
    x: 15,
    y: 35,
    iconName: 'Code',
    description: 'Modern JavaScript, TypeScript, asynchronous programming, API consumption, and scalable application development.'
  },
  {
    id: 's3',
    name: 'Tailwind CSS',
    category: 'frontend',
    level: 95,
    x: 35,
    y: 35,
    iconName: 'Wind',
    description: 'Responsive layouts, reusable design systems, custom themes, and modern UI development.'
  },
  {
    id: 's4',
    name: 'Framer Motion',
    category: 'frontend',
    level: 88,
    x: 25,
    y: 50,
    iconName: 'Sparkles',
    description: 'Orchestrated layouts, spring configurations, keyframe animations, and gestures.'
  },
  {
    id: 's5',
    name: '.NET API',
    category: 'backend',
    level: 85,
    x: 50,
    y: 15,
    iconName: 'Cpu',
    description: 'REST API development, Entity Framework, authentication, authorization, and database integration.'
  },
  {
    id: 's6',
    name: 'SQL Server',
    category: 'backend',
    level: 88,
    x: 60,
    y: 28,
    iconName: 'Database',
    description: 'Relational data modeling, query optimization, indexing strategies, and transactional integrity.'
  },
  {
    id: 's7',
    name: 'RESTful Integration',
    category: 'backend',
    level: 90,
    x: 48,
    y: 42,
    iconName: 'Globe',
    description: 'Payload serialization, rate limits, interceptors, error handling, and parallel requests.'
  },
  {
    id: 's8',
    name: 'Git & GitHub',
    category: 'tools',
    level: 90,
    x: 75,
    y: 45,
    iconName: 'Monitor',
    description: 'Version control, branching strategies, pull requests, collaboration workflows, and repository management.'
  },
  {
    id: 's9',
    name: 'AWS & Cloud',
    category: 'tools',
    level: 80,
    x: 85,
    y: 30,
    iconName: 'Globe',
    description: 'Cloud deployment, hosting, storage services, scalability, and application monitoring.'
  },
  {
    id: 's10',
    name: 'Communication',
    category: 'soft-skills',
    level: 95,
    x: 55,
    y: 75,
    iconName: 'MessageSquare',
    description: 'Empathy, active listening, and conflict resolution translated into perfect team and client communication.'
  },
  {
    id: 's11',
    name: 'Adaptability & Fast learning',
    category: 'soft-skills',
    level: 95,
    x: 70,
    y: 65,
    iconName: 'Flame',
    description: 'Thriving in evolving technologies; rapid prototype cycles, embracing feedback patterns.'
  },
  {
    id: 's12',
    name: 'Problem Solving & Logic',
    category: 'soft-skills',
    level: 90,
    x: 40,
    y: 70,
    iconName: 'Layers',
    description: 'Algorithmic efficiency, methodical debugging, and converting client bottlenecks into robust software solutions.'
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'movie-streaming',
    title: 'CineVerse: Immersive Streaming Platform',
    description: 'A polished streaming experience designed to feel as smooth as the content it showcases, blending cinematic browsing, responsive layouts, and playful motion systems.',
    tech: ['React', 'Framer Motion', 'Tailwind CSS', 'TMDB API', 'TypeScript'],
    bannerUrl: new URL('../assets/Cineverse.png', import.meta.url).href,
    githubUrl: 'https://github.com/ExpensiveMarites/CineVerse',
    demoUrl: 'https://cine-verse-ebon.vercel.app/',
    type: 'web',
    status: 'Featured Projects',
    stats: [
      { label: 'Focus', value: 'UI/UX' },
      { label: 'Stack', value: 'React' },
      { label: 'Outcome', value: 'Polished' }
    ],
    overview: 'CineVerse is my most ambitious front-end project so far, focused on transforming a movie discovery experience into a premium, immersive interface that feels editorial and intuitive.',
    highlights: ['Responsive browsing experience', 'Animated content discovery flow', 'API-backed movie detail system'],
    challenge: 'The main challenge was balancing visual richness with performance while keeping the experience lightweight and accessible.',
    solution: 'I built a modular React interface with layered animations, optimized image handling, and a clear information hierarchy that makes browsing effortless.',
    lessons: 'This project strengthened my instincts for creating memorable interfaces that still feel practical for real users.',
    impact: 'The experience now communicates both aesthetic quality and technical discipline, which is exactly what I want recruiters to see in my work.',
    role: 'Frontend Developer & Product Designer',
    repoLabel: 'GitHub Repository',
    demoLabel: 'Live Demo',
    imageAlt: 'Browser mockup of the CineVerse streaming application interface.'
  },
  {
    id: 'elizabeth-seton-website',
    title: 'Elizabeth Seton School Website',
    description: 'A responsive institutional website rebuilt with a stronger content structure, cleaner messaging, and a mobile-first presentation that improved user clarity.',
    tech: ['WordPress', 'Elementor', 'AWS EC2', 'Ubuntu', 'Hostinger'],
    bannerUrl: new URL('../assets/WP.jpg', import.meta.url).href,
    githubUrl: '',
    demoUrl: 'https://ess-test.shop/',
    note: 'Private institutional project',
    type: 'web',
    status: 'Client Website',
    stats: [
      { label: 'Platform', value: 'WordPress' },
      { label: 'Hosting', value: 'AWS' },
      { label: 'Focus', value: 'Responsive' }
    ],
    overview: 'This project focused on making a school website feel more welcoming, easier to navigate, and more consistent across devices.',
    highlights: ['Clean content hierarchy', 'Mobile-friendly layout updates', 'Improved presentation for school communication'],
    challenge: 'The website needed to remain approachable for a broad audience while also supporting institutional information clearly.',
    solution: 'I structured the content intentionally, simplified the layout, and tuned the experience for fast browsing on different screens.',
    lessons: 'This project sharpened my ability to turn functional requirements into polished, user-centered digital experiences.',
    impact: 'The result is a more professional web presence that better serves students, parents, and staff.',
    role: 'Frontend Developer & Content Experience Builder',
    repoLabel: 'Private Repository',
    demoLabel: 'View Website',
    imageAlt: 'Screenshot of the Elizabeth Seton School WordPress website.'
  },
  {
    id: 'erp-system',
    title: 'Elizabeth Seton School ERP',
    description: 'A school management platform where I contributed to workflow-driven features that helped connect admin processes with a cleaner digital experience.',
    tech: ['React', '.NET Core', 'C#', 'ASP.NET', 'SQL Server', 'Tailwind CSS', 'LINQ', 'RDLC Reports'],
    bannerUrl: new URL('../assets/ERP.png', import.meta.url).href,
    githubUrl: '',
    demoUrl: '',
    note: 'Private institutional system',
    type: 'fullstack',
    status: 'Enterprise Platform',
    stats: [
      { label: 'Stack', value: 'Full-Stack' },
      { label: 'Modules', value: 'Enterprise' },
      { label: 'Role', value: 'Developer' }
    ],
    overview: 'This ERP system gave me firsthand experience with the complexity of real administrative software and how strong user experience matters in daily operations.',
    highlights: ['Role-based administrative workflows', 'Data-driven reporting and queries', 'Full-stack collaboration with backend services'],
    challenge: 'The work required consistent logic, reliable data handling, and UI clarity for users managing real school operations.',
    solution: 'I focused on stable feature implementation, cleaner integration points, and maintainable front-end interactions around the existing system.',
    lessons: 'I learned how to balance reliability, maintainability, and usability in software that serves busy teams every day.',
    impact: 'The experience strengthened my confidence working across business-critical systems rather than isolated demo apps.',
    role: 'Full-Stack Developer',
    repoLabel: 'Private Repository',
    demoLabel: 'Internal System',
    imageAlt: 'Dashboard-style screenshot of the Elizabeth Seton School ERP system.'
  }
];

export const JOURNEY_PATHWAY: JourneyNode[] = [
  {
    id: 'j1',
    year: '2021 - 2025',
    role: 'Computer Engineering Student',
    company: 'University Core Science',
    description: 'Diving deep into digital logical circuitry, physical hardware designs, firmware controls, and assembly programs while keeping the flame for modern high-performance web engineering alive.',
    achievements: [
      'Engineered mock RISC-V register units',
      'Exceeded project expectation with interactive hardware telemetry visualizers',
      'Maintained peak GPA in programmatic computer engineering principles'
    ],
    icon: 'Monitor',
    type: 'education'
  },
  {
    id: 'j2',
    year: '2024 - 2025',
    role: 'Frontend & Full-stack Explorer',
    company: 'Indie Tech Ventures',
    description: 'Engaged in designing modern react responsive client modules, interfacing .NET controller APIs, optimizing database indices, and applying premium interactive layouts.',
    achievements: [
      'Built and integrated over 15 fully responsive modular APIs with .NET and SQL Server',
      'Designed stunning UI layouts leading to 40% growth in customer web sessions',
      'Mastered Framer Motion orchestrated animations and canvas render loops'
    ],
    icon: 'Code',
    type: 'work'
  },
  {
    id: 'j3',
    year: '2022 - 2024',
    role: 'Client Communication Specialist',
    company: 'Premium Customer Outreach',
    description: 'Refined human communication skills, professional empathy, conflict mitigation, and rapid client requirement parsing, forming an ironclad foundation for project communication and cross-functional teams.',
    achievements: [
      'Maintained 99.4% client satisfaction index over hundreds of complex support workflows',
      'Trained 10+ recruits in technical crisis mitigation and stress-management',
      'Translated real-world client painpoints directly into clear feedback reports'
    ],
    icon: 'MessageSquare',
    type: 'milestone'
  }
];

export const THE_WHY_STATEMENTS = [
  {
    headline: 'Building Software That Solves Real Problems.',
    p: 'I focus on creating responsive, scalable, and user-friendly applications that deliver practical value and great user experiences.'
  },
  {
    headline: 'Fast Learner and Adaptable.',
    p: 'I quickly adapt to new technologies, frameworks, and project requirements. Whether working with ERP systems, WordPress, cloud platforms, or frontend development, I continuously improve my skills to meet project goals.'
  },
  {
    headline: "Collaborative and Detail-Oriented.",
    p: "I value communication, teamwork, and attention to detail. I enjoy solving problems, understanding user requirements, and delivering solutions that provide real business value."
  }
];