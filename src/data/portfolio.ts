import cineverse from "../assets/cineverse.webp";
import erp from "../assets/erp.webp";
import schoolWebsite from "../assets/school-website.webp";
import automation from "../assets/automation.webp";
import parentPortal from "../assets/parent-portal.webp";

export const PROFILE = {
  name: "Michaela Joyce Raquin",
  shortName: "Micha",
  brand: "Code With Micha",
  role: "Full-Stack Developer",
  location: "Dasmariñas City, Cavite, PH",
  email: "michatamado28@gmail.com",
  github: "https://github.com/ExpensiveMarites",
  linkedin: "https://www.linkedin.com/in/micha-tamado-6481522b9/",
  resume: "/michaela-resume.pdf",
  available: "Open to full-time and freelance roles",
  intro:
    "I build web applications end to end, from React interfaces to ASP.NET Core APIs and SQL databases. I care about software that is clear to use and easy to maintain.",
};

export type Project = {
  id: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  tech: string[];
  role: string;
  highlights: string[];
  challenge: string;
  solution: string;
  outcome: string;
  links: { label: string; url: string }[];
  note?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "parent-portal",
    title: "AfterSchool Parent Portal",
    category: "Full-stack · Personal project",
    summary:
      "A registration platform where parents enroll their children in after-school classes and pay online, with an admin dashboard for running the program.",
    image: parentPortal,
    imageAlt: "Parent dashboard of the AfterSchool Parent Portal.",
    tech: ["React", "TanStack Start", "TypeScript", "Supabase", "PostgreSQL", "Stripe", "Tailwind CSS"],
    role: "Full-Stack Developer",
    highlights: [
      "Supabase Auth and row-level security keep each parent's data private",
      "Stripe Checkout with signed, idempotent webhooks to prevent double charges",
      "Row locking and capacity checks to stop overbooking",
      "Admin tools for schools, classes, sessions and cancellation requests",
    ],
    challenge:
      "Bring authentication, scheduling, payments and cancellations into one system while keeping the parent and admin sides separate and secure.",
    solution:
      "I modelled the data in PostgreSQL, enforced permissions with row-level security, and moved Stripe checkout and webhook handling to TanStack Start server routes so nothing sensitive runs in the browser.",
    outcome:
      "A project that goes beyond a CRUD demo, with the payments, permissions and admin workflows a real small business would need.",
    links: [
      { label: "Source code", url: "https://github.com/ExpensiveMarites/Parent-Registration-System-With-Stripe" },
    ],
  },
  {
    id: "erp",
    title: "Elizabeth Seton School ERP",
    category: "Full-stack · Internship",
    summary:
      "A school-wide ERP covering registrar, finance and HR. I built and integrated department modules, including the parent portal.",
    image: erp,
    imageAlt: "Sign-in screen of the Elizabeth Seton School ERP system.",
    tech: ["React", "ASP.NET Core", "C#", "SQL Server", "LINQ", "RDLC Reports", "Tailwind CSS"],
    role: "Full-Stack Developer (OJT)",
    highlights: [
      "REST endpoints in .NET Core for assigned department modules",
      "SQL and LINQ queries tuned for each department's data",
      "Reusable React components for consistent module views",
      "Automated report generation with RDLC",
    ],
    challenge:
      "Each department had its own data flow, and every module had to fit an existing architecture shared by a multi-person team.",
    solution:
      "I adapted endpoints and queries to each department's needs within the established schema, and worked through Git branches and pull requests with the team.",
    outcome:
      "Hands-on experience shipping features in production software that school staff rely on every day.",
    links: [],
    note: "Private institutional system",
  },
  {
    id: "cineverse",
    title: "CineVerse",
    category: "Frontend · Personal project",
    summary:
      "A movie discovery app for browsing trending titles, searching, and exploring genres, built around a reusable component library.",
    image: cineverse,
    imageAlt: "CineVerse genre page showing a grid of action movie posters.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "TMDB API"],
    role: "Frontend Developer & Designer",
    highlights: [
      "Reusable components and hooks rendering live API data",
      "Responsive layouts for mobile, tablet and desktop",
      "Subtle motion that supports browsing without slowing it down",
    ],
    challenge:
      "Make a content-heavy interface feel rich while staying fast and accessible.",
    solution:
      "I built modular React components, optimised image loading, and kept a clear visual hierarchy so browsing stays effortless.",
    outcome:
      "A polished front-end project that shows attention to both design and performance.",
    links: [
      { label: "Live demo", url: "https://cine-verse-ebon.vercel.app/" },
      { label: "Source code", url: "https://github.com/ExpensiveMarites/CineVerse" },
    ],
  },
  {
    id: "school-website",
    title: "Elizabeth Seton School Website",
    category: "WordPress · Internship",
    summary:
      "A rebuild of the school's official website with a clearer structure and a mobile-first layout across 6+ pages.",
    image: schoolWebsite,
    imageAlt: "Mobile view of the Elizabeth Seton School website homepage.",
    tech: ["WordPress", "Elementor", "AWS EC2", "Ubuntu Server", "Hostinger DNS"],
    role: "Web Developer",
    highlights: [
      "Responsive redesign tested across devices and browsers",
      "Hosting set up on an AWS Ubuntu server",
      "Domain and DNS configured through Hostinger",
    ],
    challenge:
      "Serve students, parents and staff with one site that stays easy to navigate on any screen.",
    solution:
      "I reorganised the content, simplified layouts, and fixed cross-device display issues, then handled hosting and DNS myself.",
    outcome:
      "A more professional and consistent web presence for the school.",
    links: [{ label: "Visit site", url: "https://ess-test.shop/" }],
  },
  {
    id: "automation",
    title: "Portfolio Inquiry Automation",
    category: "Automation · Live on this site",
    summary:
      "The contact form on this site sends each message to a Zapier webhook that logs it, notifies me, and drafts a reply with AI.",
    image: automation,
    imageAlt: "Zapier workflow: webhook, Google Sheets row, email, AI step, email.",
    tech: ["React", "TypeScript", "Webhooks", "Zapier", "Google Sheets", "AI"],
    role: "Developer",
    highlights: [
      "Form submissions sent by REST POST to a webhook",
      "Each inquiry logged automatically to a Google Sheet",
      "Instant email notification with an AI-drafted reply",
    ],
    challenge:
      "Checking for messages and replying by hand meant slow and inconsistent follow-up.",
    solution:
      "I chained a webhook, a spreadsheet log, notifications and an AI drafting step into one Zap triggered by the form.",
    outcome:
      "Every inquiry is logged and comes with a draft reply, so response time drops from hours to minutes.",
    links: [{ label: "Try the form", url: "#contact" }],
  },
];

export const EXPERIENCE = [
  {
    period: "Jan – May 2026",
    title: "OJT Full-Stack & WordPress Developer",
    org: "Elizabeth Seton School · Imus, Cavite",
    points: [
      "Built and integrated modules for a multi-department ERP, including a parent portal.",
      "Wrote .NET Core REST endpoints and SQL/LINQ queries for department data.",
      "Automated report generation with RDLC, cutting manual export work.",
      "Rebuilt the school website in WordPress and deployed it on AWS.",
    ],
  },
  {
    period: "Education",
    title: "B.Eng.Tech. in Computer Engineering",
    org: "Technological University of the Philippines – Cavite",
    points: [],
  },
  {
    period: "Certification",
    title: "AWS CLI: Getting Started",
    org: "Amazon Web Services",
    points: [],
  },
];

export const SKILLS = [
  { group: "Frontend", items: ["React", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Framer Motion", "HTML5 & CSS"] },
  { group: "Backend", items: ["ASP.NET Core", "C#", "REST APIs", "TanStack Start", "Stripe"] },
  { group: "Data", items: ["SQL Server", "PostgreSQL", "Supabase", "LINQ", "RDLC Reports"] },
  { group: "Tools & Cloud", items: ["Git & GitHub", "AWS EC2", "Ubuntu Server", "WordPress", "Zapier", "AI-assisted development"] },
];

export const PRINCIPLES = [
  {
    title: "Built for real use",
    text: "I start from the people who will use the software and the problem it needs to solve, then build something practical and reliable.",
  },
  {
    title: "Quick to learn",
    text: "ERP systems, WordPress, cloud hosting or a new framework: I pick up what the project needs and keep improving.",
  },
  {
    title: "AI as a tool",
    text: "AI speeds up routine work and debugging, but decisions about structure and quality stay with me.",
  },
];
