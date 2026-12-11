# Code With Micha

Personal portfolio of **Michaela Joyce Raquin**, a full-stack developer from Cavite, Philippines.

A creative, dark portfolio with live 3D, built with React, TypeScript, Vite, Tailwind CSS v4, Framer Motion, Three.js (React Three Fiber + drei) and Lenis smooth scrolling.

- **Hero:** animated headline and a 3D laptop that follows the mouse and cycles through project screenshots.
- **Projects:** one full-screen colored section per project with a giant sliding title, a 3D device (laptop, phone, or a node graph for the automation) and a spinning "View case study" stamp that opens a full case study.
- **Services, About (with experience and stats) and Contact.**

All 3D runs in one shared canvas (`src/three/`), loaded after the page. Visitors without WebGL or with reduced motion turned on see static images instead.

## Run locally

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build for production
npm run lint     # run ESLint
npm run preview  # preview the production build
```

## Editing content

All text lives in one file: `src/data/portfolio.ts`.

- `PROFILE`: name, intro, email, social links and résumé path
- `SERVICES`: what you offer, deliverables, tools, and which project proves it
- `STATS`: the four highlight numbers in the About section
- `PROCESS`: the four steps of working together
- `PROJECTS`: project cards and case-study details
- `EXPERIENCE`: work, education and certifications
- `SKILLS`: grouped skill lists
- `PRINCIPLES`: the three points in the About section

Each project also has a `color` (its section background) and a `device` (`laptop`, `phone` or `flow`). Project screenshots are in `src/assets/` as WebP files and are used as the 3D screens. The résumé PDF is in `public/`.

## Contact form

The contact form posts to a Zapier webhook (`src/components/Contact.tsx`). A Zap then logs each message to Google Sheets, sends an email notification and drafts a reply with AI. Choosing "Start this project" on a service pre-selects that service in the form, and the choice is sent as a `service` field. A hidden honeypot field filters out simple spam bots.
