# Dominic Gartner's portfolio

A tiny planet where every project is a landmark. Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Commands

- `npm run dev`: start the local server at http://localhost:3000
- `npm run build`: production build
- `npm run lint`: run the linter

## Where things are

- `src/content`: all the wording. `site.ts` has About, experience, education and skills, `projects.ts` lists the projects, and `descriptions/` holds each project's text
- `src/components/planet`: the 3D planet. `landmarks.tsx` has one model per project
- `src/components`: the other sections of the page
- `src/app`: page, layout and the design's colours and font (`globals.css`)
- `public`: 3D artwork, project screenshots, photo and résumé

## Contact form

The form sends through EmailJS, like the previous site. Copy `.env.example` to `.env.local` and fill in the three keys. Set the same keys wherever the site is hosted. Without them, the form opens the visitor's own email app.

Each project has its own address, such as `/#rolling-stones`.

## Google Analytics

Set `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` to the GA4 measurement ID (it starts with `G-`) wherever the site is hosted, then redeploy. Without it, Google Analytics is not loaded.
