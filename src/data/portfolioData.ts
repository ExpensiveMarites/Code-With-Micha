import type { ProjectItem } from "../types";

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "movie-streaming",
    title: "CineVerse: Immersive Streaming Platform",
    description:
      "A polished streaming experience designed to feel as smooth as the content it showcases, blending cinematic browsing, responsive layouts, and playful motion systems.",
    tech: ["React", "Framer Motion", "Tailwind CSS", "TMDB API", "TypeScript"],
    bannerUrl: new URL("../assets/Cineverse.png", import.meta.url).href,
    githubUrl: "https://github.com/ExpensiveMarites/CineVerse",
    demoUrl: "https://cine-verse-ebon.vercel.app/",
    type: "web",
    status: "Featured Projects",
    stats: [
      { label: "Focus", value: "UI/UX" },
      { label: "Stack", value: "React" },
      { label: "Outcome", value: "Polished" },
    ],
    overview:
      "CineVerse is my most ambitious front-end project so far, focused on transforming a movie discovery experience into a premium, immersive interface that feels editorial and intuitive.",
    highlights: [
      "Responsive browsing experience",
      "Animated content discovery flow",
      "API-backed movie detail system",
    ],
    challenge:
      "The main challenge was balancing visual richness with performance while keeping the experience lightweight and accessible.",
    solution:
      "I built a modular React interface with layered animations, optimized image handling, and a clear information hierarchy that makes browsing effortless.",
    lessons:
      "This project strengthened my instincts for creating memorable interfaces that still feel practical for real users.",
    impact:
      "The experience now communicates both aesthetic quality and technical discipline, which is exactly what I want recruiters to see in my work.",
    role: "Frontend Developer & Product Designer",
    repoLabel: "GitHub Repository",
    demoLabel: "Live Demo",
    imageAlt:
      "Browser mockup of the CineVerse streaming application interface.",
  },
  {
    id: "elizabeth-seton-website",
    title: "Elizabeth Seton School Website",
    description:
      "A responsive institutional website rebuilt with a stronger content structure, cleaner messaging, and a mobile-first presentation that improved user clarity.",
    tech: ["WordPress", "Elementor", "AWS EC2", "Ubuntu", "Hostinger"],
    bannerUrl: new URL("../assets/WP.jpg", import.meta.url).href,
    githubUrl: "",
    demoUrl: "https://ess-test.shop/",
    note: "Private institutional project",
    type: "web",
    status: "Client Website",
    stats: [
      { label: "Platform", value: "WordPress" },
      { label: "Hosting", value: "AWS" },
      { label: "Focus", value: "Responsive" },
    ],
    overview:
      "This project focused on making a school website feel more welcoming, easier to navigate, and more consistent across devices.",
    highlights: [
      "Clean content hierarchy",
      "Mobile-friendly layout updates",
      "Improved presentation for school communication",
    ],
    challenge:
      "The website needed to remain approachable for a broad audience while also supporting institutional information clearly.",
    solution:
      "I structured the content intentionally, simplified the layout, and tuned the experience for fast browsing on different screens.",
    lessons:
      "This project sharpened my ability to turn functional requirements into polished, user-centered digital experiences.",
    impact:
      "The result is a more professional web presence that better serves students, parents, and staff.",
    role: "Frontend Developer & Content Experience Builder",
    repoLabel: "Private Repository",
    demoLabel: "View Website",
    imageAlt: "Screenshot of the Elizabeth Seton School WordPress website.",
  },
  {
    id: "erp-system",
    title: "Elizabeth Seton School ERP",
    description:
      "A school management platform where I contributed to workflow-driven features that helped connect admin processes with a cleaner digital experience.",
    tech: [
      "React",
      ".NET Core",
      "C#",
      "ASP.NET",
      "SQL Server",
      "Tailwind CSS",
      "LINQ",
      "RDLC Reports",
    ],
    bannerUrl: new URL("../assets/ERP.png", import.meta.url).href,
    githubUrl: "",
    demoUrl: "",
    note: "Private institutional system",
    type: "fullstack",
    status: "Enterprise Platform",
    stats: [
      { label: "Stack", value: "Full-Stack" },
      { label: "Modules", value: "Enterprise" },
      { label: "Role", value: "Developer" },
    ],
    overview:
      "This ERP system gave me firsthand experience with the complexity of real administrative software and how strong user experience matters in daily operations.",
    highlights: [
      "Role-based administrative workflows",
      "Data-driven reporting and queries",
      "Full-stack collaboration with backend services",
    ],
    challenge:
      "The work required consistent logic, reliable data handling, and UI clarity for users managing real school operations.",
    solution:
      "I focused on stable feature implementation, cleaner integration points, and maintainable front-end interactions around the existing system.",
    lessons:
      "I learned how to balance reliability, maintainability, and usability in software that serves busy teams every day.",
    impact:
      "The experience strengthened my confidence working across business-critical systems rather than isolated demo apps.",
    role: "Full-Stack Developer",
    repoLabel: "Private Repository",
    demoLabel: "Internal System",
    imageAlt:
      "Dashboard-style screenshot of the Elizabeth Seton School ERP system.",
  },
  {
    id: "portfolio-contact-automation",
    title: "Portfolio Lead Automation (Zapier + AI)",
    description:
      "An automated pipeline that captures portfolio inquiries via webhook, logs them to a CRM sheet, and drafts an AI-generated reply in real time.",
    tech: [
      "React",
      "TypeScript",
      "REST API",
      "Webhooks",
      "Zapier",
      "Google Sheets API",
      "OpenAI",
      "Slack API",
    ],
    bannerUrl: new URL("../assets/automation.png", import.meta.url).href,
    githubUrl: "",
    demoUrl: "",
    note: "Live on this portfolio contact form",
    type: "automation",
    status: "Live Automation",
    stats: [
      { label: "Trigger", value: "Webhook" },
      { label: "Steps", value: "4-Step Zap" },
      { label: "Role", value: "Developer" },
    ],
    overview:
      "Built to eliminate manual follow-up on portfolio inquiries, this project wires a React contact form directly into a multi-step automation: a REST webhook catches each submission, logs it to Google Sheets, notifies me on Slack, and uses AI to draft a ready-to-edit reply.",
    highlights: [
      "Webhook-triggered REST API integration",
      "Automated CRM logging via Google Sheets",
      "AI-drafted reply suggestions on every inquiry",
      "Real-time Slack notifications",
    ],
    challenge:
      "Every portfolio inquiry needed a fast, personal response, but manually checking for and replying to new messages meant delays and inconsistent follow-up.",
    solution:
      "I connected the contact form to a Zapier webhook via a REST POST request, then chained automation steps to log, notify, and pre-draft a reply using AI turning a manual process into an instant pipeline.",
    lessons:
      "I learned how webhook-driven architectures connect front-end forms to multi-step backend automations, and how to design an AI prompt that produces genuinely usable output rather than generic text.",
    impact:
      "Every inquiry through this portfolio is now logged, surfaced instantly, and paired with a draft response  cutting response time from hours to minutes.",
    role: "Full-Stack Developer",
    repoLabel: "Source Available",
    demoLabel: "Try the Contact Form",
    imageAlt:
      "Diagram of the portfolio contact form automation pipeline: webhook, Google Sheets, Slack, and AI reply drafting.",
  },
  {
    id: "parent-registration-system",
    title: "AfterSchool Parent Portal",
    description:
      "A full-stack registration platform where parents browse after-school classes, enroll their children, and pay online, backed by a dedicated admin dashboard for managing schools, sessions, and cancellations.",
    tech: [
      "React",
      "TanStack Start",
      "TanStack Router",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Stripe",
    ],
    bannerUrl: new URL("../assets/parent-registration.png", import.meta.url)
      .href,
    githubUrl:
      "https://github.com/ExpensiveMarites/Parent-Registration-System-With-Stripe",
    demoUrl: "",
    type: "fullstack",
    status: "Personal Project",
    stats: [
      { label: "Stack", value: "Full-Stack" },
      { label: "Auth", value: "Supabase" },
      { label: "Payments", value: "Stripe" },
    ],
    overview:
      "This project simulates a real after-school program's registration system end-to-end: parent-facing enrollment and payments on one side, and a role-gated admin dashboard on the other for running the program day to day.",
    highlights: [
      "Role-based auth separating parent and admin experiences",
      "End-to-end Stripe checkout with server-side webhook verification",
      "Admin dashboard with live stats across schools, classes, sessions, and registrations",
      "Server-rendered routing via TanStack Start for fast, type-safe navigation",
    ],
    challenge:
      "Coordinating multiple real-world workflows in one system, authentication, class/session scheduling, payment processing, and cancellation approvals, while keeping the parent and admin experiences cleanly separated and secure.",
    solution:
      "I structured the app around Supabase for auth and data with row-level security, added TanStack Start server routes to handle Stripe checkout and webhook events safely off the client, and built a route-guarded admin layer with its own dashboard and CRUD tooling.",
    lessons:
      "This project deepened my understanding of full-stack auth flows, payment webhook handling, and the render-timing pitfalls of client-side route guards, plus how to debug and fix a real production-style React re-render loop.",
    impact:
      'It shows I can take a project past the "CRUD demo" stage into something with real operational logic, payments, admin tooling, and role-based access, that mirrors what a small business would actually need.',
    role: "Full-Stack Developer",
    repoLabel: "GitHub Repository",
    demoLabel: "Live Demo",
    imageAlt:
      "Dashboard screenshot of the AfterSchool Parent Portal admin interface.",
  },
];

export const THE_WHY_STATEMENTS = [
  {
    headline: "Building Software That Solves Real Problems.",
    p: "I focus on creating responsive, scalable, and user-friendly applications that deliver practical value and great user experiences.",
  },
  {
    headline: "Fast Learner and Adaptable.",
    p: "I quickly adapt to new technologies, frameworks, and project requirements. Whether working with ERP systems, WordPress, cloud platforms, or frontend development, I continuously improve my skills to meet project goals.",
  },
  {
    headline: "Collaborative and Detail-Oriented.",
    p: "I value communication, teamwork, and attention to detail. I enjoy solving problems, understanding user requirements, and delivering solutions that provide real business value.",
  },
];
