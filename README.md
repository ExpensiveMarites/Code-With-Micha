# Code With Micha

Personal portfolio of **Michaela Joyce Raquin**, a full-stack developer from Cavite, Philippines.

Built with React, TypeScript, Vite, Tailwind CSS v4 and Framer Motion.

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
- `PROJECTS`: project cards and case-study details
- `EXPERIENCE`: work, education and certifications
- `SKILLS`: grouped skill lists
- `PRINCIPLES`: the three points in the About section

Project screenshots are in `src/assets/` as WebP files. The résumé PDF is in `public/`.

## Contact form

The contact form posts to a Zapier webhook (`src/components/Contact.tsx`). A Zap then logs each message to Google Sheets, sends an email notification and drafts a reply with AI. A hidden honeypot field filters out simple spam bots.
