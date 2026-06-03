import { SkillNode, ProjectItem, JourneyNode } from '../types';

export const SKILL_NODES: SkillNode[] = [
  // Frontend Nodes (Cyan Theme)
  {
    id: 's1',
    name: 'React',
    category: 'frontend',
    level: 95,
    x: 25,
    y: 20,
    iconName: 'React',
    description: 'Component-based architecture, fiber reconciler, state hook state optimization, context management.'
  },
  {
    id: 's2',
    name: 'JavaScript / TS',
    category: 'frontend',
    level: 92,
    x: 15,
    y: 35,
    iconName: 'Code',
    description: 'Asynchronous event loops, ES6+, strict type guards, polymorphic interfaces in TypeScript.'
  },
  {
    id: 's3',
    name: 'Tailwind CSS',
    category: 'frontend',
    level: 95,
    x: 35,
    y: 35,
    iconName: 'Wind',
    description: 'Utility-first styling, design tokens, fluid container states, and dark mode configuration.'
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

  // Backend Group (Purple Theme)
  {
    id: 's5',
    name: '.NET API',
    category: 'backend',
    level: 85,
    x: 50,
    y: 15,
    iconName: 'Cpu',
    description: 'Restful controller endpoints, Entity Framework, authorization guards, and CORS pipelines.'
  },
  {
    id: 's6',
    name: 'SQL Databases',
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

  // Computer Engineering Core (Green Theme)
  {
    id: 's8',
    name: 'Computer Engineering',
    category: 'hardware-ce',
    level: 90,
    x: 75,
    y: 45,
    iconName: 'Monitor',
    description: 'Digital logic circuits, CPU pipeline simulation, instruction registers, and microcontrollers.'
  },
  {
    id: 's9',
    name: 'IoT & Hardware Interfacing',
    category: 'hardware-ce',
    level: 82,
    x: 85,
    y: 30,
    iconName: 'Sliders',
    description: 'Sensor communications, analog-to-digital conversions, serial ports, and custom electronic layout design.'
  },

  // Soft Skills & Work Ethic (Gold Theme)
  {
    id: 's10',
    name: 'Communication (from Customer Service)',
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
    description: 'An advanced web streaming application with dynamic hero banners, TMDB API-backed searching, and video projection setups. Features customized responsive layouts and animated category expansion sliders.',
    tech: ['React', 'Framer Motion', 'Tailwind CSS', 'TMDB API System', 'SVG Overlays'],
    bannerUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1200',
    githubUrl: 'https://github.com',
    demoUrl: '#demo',
    type: 'web',
    stats: [
      { label: 'Latency', value: '45ms' },
      { label: 'Rating', value: '4.9/5' },
      { label: 'Responsive', value: '100%' }
    ]
  },
  {
    id: 'iot-smart-dashboard',
    title: 'HoloNode: IoT Hardware Hub',
    description: 'A physical microchip controller dashboard reading analog thermal, telemetry and ambient indices. Translates raw serial telemetry streams into immersive D3 dashboards and active state variables.',
    tech: ['React', '.NET API', 'SQL', 'C++', 'D3.js', 'WebSockets'],
    bannerUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200',
    githubUrl: 'https://github.com',
    demoUrl: '#demo',
    type: 'hardware',
    stats: [
      { label: 'Frequencies', value: '2.4 GHz' },
      { label: 'Refresh Rate', value: '10ms' },
      { label: 'Throughput', value: '100%' }
    ]
  },
  {
    id: 'cpu-instructions',
    title: 'Apex: CPU Architecture Visualizer',
    description: 'A high-fidelity simulation of an 8-bit instruction processing unit, visualising register allocations, pipeline hazards, instruction decoder levels, and static memory dumps in an interactive interface.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Assembly Lexer'],
    bannerUrl: 'https://images.unsplash.com/photo-1591453089816-0fbb971b454c?auto=format&fit=crop&q=80&w=1200',
    githubUrl: 'https://github.com',
    demoUrl: '#demo',
    type: 'fullstack',
    stats: [
      { label: 'Registers', value: '8 Cells' },
      { label: 'Instructions', value: '16 core' },
      { label: 'Visual Depth', value: 'Awwwards' }
    ]
  }
];

export const JOURNEY_PATHWAY: JourneyNode[] = [
  {
    id: 'j1',
    year: '2023 - Present',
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
    headline: "Frontend Mastery Met Computer Engineering rigor.",
    p: "I merge the technical discipline of hardware registries, signals, and logic layout with the artistic fluidity of web motion graphics, semantic composition, and advanced micro-frontend state control."
  },
  {
    headline: "Unmatched Work Ethic & Drive for Perfection.",
    p: "I treat every pixel, state transition, and routing layer with extreme intent. Coming from a client customer background, I balance robust logic with high emotional intelligence and active communication."
  },
  {
    headline: "Unstoppable Adaptability & Swift Uptake.",
    p: "In a world of evolving stacks, libraries, and frameworks, my foundational understanding of physical bits and software layers lets me pivot and adopt any technology, database architecture, or design scope in record time."
  }
];
