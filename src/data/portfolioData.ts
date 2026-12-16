import type { ProjectItem } from '../types';
import portalDashboard from '../assets/parent-portal-dashboard.webp';
import portalClasses from '../assets/parent-portal-classes.webp';
import portalChildren from '../assets/parent-portal-children.webp';
import cineverseHome from '../assets/cineverse-home.webp';
import cineverseDetails from '../assets/cineverse-details.webp';
import cineverseGenres from '../assets/cineverse-genres.webp';
import cineverseTv from '../assets/cineverse-tv.webp';
import portalStage from '../assets/parent-portal-stage.webp';
import erpStage from '../assets/erp-stage.webp';
import schoolStage from '../assets/school-website-stage.webp';

export const PROFILE = {
  name: 'Michaela Joyce Raquin',
  location: 'Cavite, Philippines',
  email: 'michatamado28@gmail.com',
  github: 'https://github.com/ExpensiveMarites',
  linkedin: 'https://www.linkedin.com/in/michaela-raquin/',
  resume: '/michaela-resume.pdf',
  available: 'Available for full-time and freelance work',
};

/** Shown in this order, so keep the strongest project first. */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'parent-portal',
    color: '#0b6b50',
    ink: '#ffffff',
    title: 'AfterSchool Parent Portal',
    shortTitle: 'Parent Portal',
    kind: 'Personal project',
    role: 'Full-stack developer',
    summary:
      'Parents find classes, register their children and pay online. Admins manage classes, schedules, attendance, discounts and refunds.',
    highlights: [
      'Stripe payments with discount codes, and automatic refunds when an admin approves a cancellation',
      'No overbooking: a spot is held for 30 minutes during payment, and full classes have a waitlist',
      'Live notifications for payments, refunds, open spots and schedule changes',
      'Family calendar that adds sessions to Apple, Outlook or Google Calendar',
      'Private by design: access rules on all 12 database tables, and 54 automated tests',
    ],
    tech: ['React', 'TypeScript', 'TanStack Start', 'Supabase', 'PostgreSQL', 'Stripe', 'Tailwind CSS', 'Vitest'],
    images: [
      { src: portalStage, alt: 'Parent portal dashboard, class catalog and children pages' },
      { src: portalDashboard, alt: 'Parent dashboard with registrations and schedule' },
      { src: portalClasses, alt: 'Class catalog' },
      { src: portalChildren, alt: 'My children page' },
    ],
    challenge:
      'Two parents can try to pay for the last spot at the same moment, and no parent should ever see another family’s data.',
    solution:
      'The server locks the class while it checks capacity, then opens Stripe Checkout. A spot is confirmed only after Stripe’s signed webhook and the amount are verified. Row-level security in PostgreSQL keeps each family’s records separate.',
    lessons:
      'How to handle payment webhooks safely, and how to enforce permissions in the database instead of trusting the browser.',
    githubUrl: 'https://github.com/ExpensiveMarites/Parent-Registration-System-With-Stripe',
  },
  {
    id: 'cineverse',
    color: '#f5b82e',
    ink: '#0d211a',
    title: 'CineVerse',
    shortTitle: 'CineVerse',
    kind: 'Personal project',
    role: 'Designer and front-end developer',
    summary:
      'A movie and TV discovery app with trailers, detailed filters, and favorites and watch history that follow you across devices.',
    highlights: [
      '3D poster carousel that works by swipe, keyboard or click',
      'Filters for release date, language, length and rating, saved in the link so any page can be shared',
      'Top 10 this week, Continue watching, and one search for movies and TV',
      'Google or email-link sign-in, with no passwords to store',
    ],
    tech: ['React', 'React Router', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'Supabase', 'TMDB API', 'Vercel'],
    images: [
      { src: cineverseHome, alt: 'CineVerse home page on desktop and phone' },
      { src: cineverseDetails, alt: 'Movie details popup' },
      { src: cineverseGenres, alt: 'Genre page with filters' },
      { src: cineverseTv, alt: 'Trending TV shows' },
    ],
    challenge: 'Every movie request needs a secret API key, and an image-heavy page still has to feel fast.',
    solution:
      'A serverless function adds the key on the server and lets responses be cached for an hour. Favorites and watch history save in the browser first, then sync to Supabase, where each person can only reach their own data.',
    lessons: 'How to keep secrets out of the browser, and how to merge local data into an account when someone signs in.',
    githubUrl: 'https://github.com/ExpensiveMarites/CineVerse',
    demoUrl: 'https://cine-verse-ebon.vercel.app',
  },
  {
    id: 'erp',
    color: '#0d211a',
    ink: '#ffffff',
    title: 'Elizabeth Seton School ERP',
    shortTitle: 'School ERP',
    kind: 'Internship',
    role: 'Full-stack developer',
    summary:
      'During my internship, I built department modules for the school’s ERP, including a parent portal: the screens, the APIs and the database queries.',
    highlights: [
      'Built the modules assigned to me, including a parent portal, and connected them to the existing system',
      'Built REST API endpoints in .NET Core, adapted to how each department handles its data',
      'Wrote and refined SQL and LINQ queries for each department, using the existing database design',
      'Built reusable React components with Tailwind CSS for the module screens',
      'Automated key reports with RDLC, so staff have less to export by hand',
      'Worked with the team through Git branches and pull requests',
    ],
    tech: ['React', 'ASP.NET Core', 'C#', 'SQL Server', 'LINQ', 'RDLC Reports', 'Tailwind CSS'],
    images: [
      { src: erpStage, alt: 'Sign-in page of the Elizabeth Seton School ERP, with the form enlarged' },
    ],
    challenge: 'Each department worked differently, but every module had to fit one shared system.',
    solution:
      'I built my assigned modules from the React screens to the .NET Core endpoints and SQL queries. I kept the existing database design and adapted each endpoint to the department that uses it.',
    lessons: 'How to add features to a large codebase without breaking what people already depend on.',
    note: 'Private school system, so only the sign-in page is shown',
  },
  {
    id: 'school-website',
    color: '#8fd0b5',
    ink: '#0d211a',
    title: 'Elizabeth Seton School website',
    shortTitle: 'School Website',
    kind: 'Internship',
    role: 'Web developer',
    summary: 'I rebuilt the school’s official website in WordPress and took it from layout to a running server.',
    highlights: [
      '6+ pages made fully responsive',
      'Layout bugs fixed across devices and browsers',
      'AWS server, domain and DNS set up by me',
    ],
    tech: ['WordPress', 'Elementor', 'AWS EC2', 'Ubuntu Server', 'Hostinger'],
    images: [
      { src: schoolStage, alt: 'Elizabeth Seton School website on phones' },
    ],
    challenge: 'One site had to work for students, parents and staff, on any screen.',
    solution: 'I reorganized the content, simplified the layouts in Elementor, then set up an Ubuntu server on AWS EC2 with DNS through Hostinger.',
    lessons: 'How to own a website from the first layout through to hosting.',
    note: 'Private school project',
  },
];

export const EXPERIENCE = [
  {
    period: 'January to May 2026',
    title: 'Full-Stack and WordPress Developer (OJT)',
    org: 'Elizabeth Seton School, Imus, Cavite',
    points: [
      'Built React and .NET Core modules for the school’s ERP, including a parent portal.',
      'Automated reports that staff used to export by hand.',
      'Rebuilt the school website and set up its hosting on AWS.',
      'Worked in a shared codebase with Git branches and pull requests.',
    ],
  },
];

export const EDUCATION: { title: string; org: string; period?: string }[] = [
  {
    title: 'Bachelor of Engineering Technology, major in Computer Engineering',
    org: 'Technological University of the Philippines, Cavite',
  },
  {
    title: 'AWS Command Line Interface: Getting Started',
    org: 'Certification',
    period: 'August 2026',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Front end',
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'HTML and CSS'],
    proof: 'Parent Portal, CineVerse and this site',
  },
  {
    title: 'Back end',
    items: ['ASP.NET Core', 'C#', 'REST APIs', 'TanStack Start', 'Stripe', 'Webhooks'],
    proof: 'School ERP and Parent Portal',
  },
  {
    title: 'Data',
    items: ['SQL Server', 'PostgreSQL', 'Supabase', 'LINQ', 'RDLC Reports'],
    proof: 'School ERP, Parent Portal and CineVerse',
  },
  {
    title: 'Tools and cloud',
    items: ['Git and GitHub', 'AWS EC2', 'Ubuntu Server', 'Vercel', 'WordPress', 'Zapier', 'AI-assisted development'],
    proof: 'School website, CineVerse and this site',
  },
];
