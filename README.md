# Code With Micha

Personal portfolio of **Michaela Joyce Raquin**, a full-stack developer from Cavite, Philippines.

A dark, two-column developer portfolio (sticky intro and navigation on the left, scrolling content on the right) built with React, TypeScript, Vite, Tailwind CSS v4 and Framer Motion.

Sections: About (with stats and skills), What I offer (expandable services with a "Start this project" button), Projects (with case-study pop-ups), Experience, and Contact.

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

Project screenshots are in `src/assets/` as WebP files. The résumé PDF is in `public/`.

## Contact form

The contact form posts to a Zapier webhook (`src/components/Contact.tsx`). A Zap then logs each message to Google Sheets, sends an email notification and drafts a reply with AI. Choosing "Start this project" on a service pre-selects that service in the form, and the choice is sent as a `service` field. A hidden honeypot field filters out simple spam bots.
