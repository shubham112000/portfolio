# Developer Portfolio

A fast, responsive single-page portfolio built with **React 18 + TypeScript**, **Vite**, and **Tailwind CSS**. It showcases a short bio, a project grid, and a contact section.

## Tech stack
- React 18 + TypeScript
- Vite (build/dev server)
- Tailwind CSS (styling)

## Getting started
```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## Customize
All content lives in one place: [`src/data/profile.ts`](src/data/profile.ts). Edit `profile` (name, role, tagline, about, email, socials) and the `projects` array — no component changes needed.

## Project structure
```
src/
  main.tsx                 # entry
  App.tsx                  # page composition
  index.css                # Tailwind entry
  data/profile.ts          # all content (bio + projects) as typed data
  components/
    Header.tsx             # sticky nav
    Hero.tsx               # intro + CTAs
    About.tsx              # bio
    ProjectCard.tsx        # single project card
    ProjectGrid.tsx        # projects section
    ContactSection.tsx     # email + socials
    Footer.tsx
```

## Deployment
Deploy the static build (`dist/`) to any static host (Vercel, Netlify, GitHub Pages). On Vercel: import the repo, framework preset **Vite**, build command `npm run build`, output dir `dist`.
