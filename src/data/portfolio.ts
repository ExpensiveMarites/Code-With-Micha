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
  available: "Available for freelance & full-time work",
  intro:
    "I design and build websites, web apps and automations that make your work easier, from the first sketch to launch day. React, ASP.NET Core, SQL and a lot of care for the details.",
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
  /** Background color of the project's full-screen section. */
  color: string;
  /** Which 3D object shows the project. */
  device: "laptop" | "phone" | "flow";
};

export const PROJECTS: Project[] = [
  {
    id: "parent-portal",
    color: "#0f5b46",
    device: "laptop",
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
    color: "#1e3a9a",
    device: "laptop",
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
    color: "#6e1212",
    device: "laptop",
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
    color: "#8a5d10",
    device: "phone",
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
    color: "#2a2a2e",
    device: "flow",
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
  { group: "Frontend", color: "bg-coral", items: ["React", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Framer Motion", "HTML5 & CSS"] },
  { group: "Backend", color: "bg-sky text-white", items: ["ASP.NET Core", "C#", "REST APIs", "TanStack Start", "Stripe"] },
  { group: "Data", color: "bg-mint", items: ["SQL Server", "PostgreSQL", "Supabase", "LINQ", "RDLC Reports"] },
  { group: "Tools & Cloud", color: "bg-sun", items: ["Git & GitHub", "AWS EC2", "Ubuntu Server", "WordPress", "Zapier", "AI-assisted development"] },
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

export type Service = {
  id: string;
  label: string;
  emoji: string;
  color: string;
  headline: string;
  pitch: string;
  forWho: string;
  deliverables: string[];
  stack: string[];
  proofId: string;
};

export const SERVICES: Service[] = [
  {
    id: "website",
    label: "Websites",
    emoji: "🌐",
    color: "bg-sun",
    headline: "Websites that look sharp on every screen",
    pitch:
      "A fast, responsive website for your school, business or brand: clear content, mobile-first layout, and set up so you can update it yourself.",
    forWho: "Schools, small businesses, organisations and personal brands.",
    deliverables: [
      "Custom React site or WordPress + Elementor build",
      "Mobile-first, cross-browser tested",
      "Hosting, domain and DNS set up for you",
      "Easy-to-edit content and a handover walkthrough",
    ],
    stack: ["WordPress", "Elementor", "React", "AWS", "Hostinger"],
    proofId: "school-website",
  },
  {
    id: "webapp",
    label: "Web apps & portals",
    emoji: "🧩",
    color: "bg-coral",
    headline: "Web apps with logins, payments and real workflows",
    pitch:
      "Portals and platforms where your users sign in, book, register or pay, with an admin side for your team to run things day to day.",
    forWho: "Startups, schools and businesses replacing spreadsheets or manual forms.",
    deliverables: [
      "User accounts with role-based access",
      "Online payments with Stripe",
      "Admin dashboard to manage data",
      "Secure database design (PostgreSQL / SQL Server)",
    ],
    stack: ["React", "TypeScript", "Supabase", "Stripe", "ASP.NET Core", "SQL Server"],
    proofId: "parent-portal",
  },
  {
    id: "system",
    label: "Internal systems",
    emoji: "📊",
    color: "bg-mint",
    headline: "Internal systems and reports your staff can rely on",
    pitch:
      "Modules, dashboards and reports that connect departments and cut manual work, built to fit the system you already have.",
    forWho: "Teams with existing systems that need new modules or cleaner data flows.",
    deliverables: [
      "REST APIs in ASP.NET Core",
      "SQL / LINQ queries tuned to your data",
      "Reusable React UI for module screens",
      "Automated reports (RDLC / PDF exports)",
    ],
    stack: ["ASP.NET Core", "C#", "SQL Server", "LINQ", "React", "RDLC"],
    proofId: "erp",
  },
  {
    id: "automation",
    label: "Automation & AI",
    emoji: "⚡",
    color: "bg-lilac",
    headline: "Automations that do the boring work for you",
    pitch:
      "Connect your forms, spreadsheets, email and AI so inquiries, leads and data move on their own, with no copy-pasting.",
    forWho: "Freelancers and small teams drowning in repetitive admin.",
    deliverables: [
      "Form → webhook → spreadsheet pipelines",
      "Instant email or chat notifications",
      "AI-drafted replies and summaries",
      "Documentation so you know how it works",
    ],
    stack: ["Zapier", "Webhooks", "Google Sheets", "AI", "REST APIs"],
    proofId: "automation",
  },
  {
    id: "frontend",
    label: "Front-end development",
    emoji: "✨",
    color: "bg-pink",
    headline: "Interfaces people enjoy using",
    pitch:
      "Turn your idea or design into a polished React interface with smooth motion, reusable components and live API data.",
    forWho: "Founders and teams who need a UI that feels premium.",
    deliverables: [
      "Pixel-careful React + Tailwind components",
      "Subtle, performant animations",
      "API integration and loading states",
      "Responsive from phone to desktop",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    proofId: "cineverse",
  },
];

export const STATS = [
  { value: "5", label: "projects shipped", color: "bg-sun" },
  { value: "3", label: "school departments served by the ERP", color: "bg-mint" },
  { value: "6+", label: "website pages rebuilt mobile-first", color: "bg-pink" },
  { value: "Hrs → min", label: "inquiry response time after automating", color: "bg-lilac" },
];

export const PROCESS = [
  {
    step: "Chat",
    text: "We talk about your goals, users and timeline. I ask a lot of questions so nothing gets missed.",
    color: "bg-sun",
  },
  {
    step: "Plan",
    text: "I map out the pages, features and tech, then share a clear scope before any code is written.",
    color: "bg-mint",
  },
  {
    step: "Build",
    text: "I build in small steps and share progress links, so you can give feedback early.",
    color: "bg-coral",
  },
  {
    step: "Launch",
    text: "I test on real devices, deploy it, and walk you through everything so you can take it from there.",
    color: "bg-lilac",
  },
];

/** Things Micha loves outside of code (used for the snacks on the desk). */
export const FUN = [
  { emoji: "🎮", title: "Gamer", text: "Games taught me to keep trying until the level is cleared. Debugging works the same way." },
  { emoji: "📚", title: "Reader", text: "I always have a book on the go. Reading keeps my writing clear, including my code comments." },
  { emoji: "🍜", title: "Foodie", text: "Good food fuels good code. Ask me for food spots around Cavite." },
];

export type SectionId = "projects" | "about" | "skills" | "quests" | "contact" | "fun";

export const SECTIONS: { id: SectionId; label: string; object: string }[] = [
  { id: "projects", label: "Projects", object: "Laptop" },
  { id: "about", label: "About me", object: "Photo frame" },
  { id: "skills", label: "Skills & experience", object: "Bookshelf" },
  { id: "quests", label: "Services", object: "Game controller" },
  { id: "contact", label: "Contact", object: "Phone" },
  { id: "fun", label: "Fun facts", object: "Milk tea" },
];
