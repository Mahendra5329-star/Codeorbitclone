# CodeOrbit — React + Tailwind Learning Platform

A responsive EdTech landing page built with React, Vite and Tailwind CSS. It takes broad inspiration from modern coding-education websites while using original CodeOrbit branding, copy and visual styling. It is not an exact copy of Coding Ninjas and is not affiliated with them.

## Included
- React component-based layout
- Tailwind CSS styling
- Responsive mobile navigation
- Program cards with category filters and live search
- Expandable FAQ section
- Hero, stats, learning approach, project showcase, learner mindset and CTA sections
- Lucide icons
- Vite development and production build setup

## Run locally
Install Node.js, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build
```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Deploy to GitHub Pages
This project uses Vite with a relative `base: './'` so it can be deployed as a repository subpath.

1. Create a GitHub repository, for example `codeorbit-react-tailwind`.
2. Upload the project files and folders to the repository root.
3. In the repository, open **Settings → Pages**.
4. For the simplest deployment, use a GitHub Actions workflow that installs dependencies, runs `npm run build`, and publishes the `dist` folder. Alternatively, deploy `dist` with a Pages-compatible action.
5. Your URL will look like `https://YOUR-USERNAME.github.io/codeorbit-react-tailwind/`.

## Important
This is a frontend portfolio demo. Login, real student accounts, course videos, payments, enrollment, progress sync and admin tools require a backend and are not implemented. Replace demo text and contact details before publishing. Do not use Coding Ninjas' logo, proprietary images, text or other protected assets without permission.
