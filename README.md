# Code With Micha

Personal portfolio of **Michaela Joyce Raquin**, a full-stack developer from Cavite, Philippines.

An interactive 3D room you can explore, built with React, TypeScript, Vite, Tailwind CSS v4, Framer Motion and Three.js (React Three Fiber + drei). Everything in the room is made from code: no 3D model files.

Click the objects (or use the Menu):

| Object | Opens |
| --- | --- |
| Laptop (shows real project screenshots) | Projects + case studies |
| Photo frame | About me |
| Bookshelf | Skills & experience |
| Game controller | Services, as a "choose your quest" menu |
| Phone | Contact form |
| Milk tea & donut | Fun facts |

There's a day/night switch (it starts in night mode after 6 pm), drag-to-look-around, and a mobile layout with a bottom sheet. Visitors without WebGL or with reduced motion get the same content through the menu.

Code lives in `src/room/` (3D scene and objects) and `src/components/Panels.tsx` (the content panels).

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
- `FUN`: the fun facts behind the snacks on the desk
- `PROJECTS`: project cards and case-study details
- `EXPERIENCE`: work, education and certifications
- `SKILLS`: grouped skill lists
- `PRINCIPLES`: the three points in the About section

Each project also has a `color` (its section background) and a `device` (`laptop`, `phone` or `flow`). Project screenshots are in `src/assets/` as WebP files and are used as the 3D screens. The résumé PDF is in `public/`.

## Contact form

The contact form posts to a Zapier webhook (`src/components/Contact.tsx`). A Zap then logs each message to Google Sheets, sends an email notification and drafts a reply with AI. Choosing "Start this project" on a service pre-selects that service in the form, and the choice is sent as a `service` field. A hidden honeypot field filters out simple spam bots.
