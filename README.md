# Adriana Wang · Portfolio

Personal portfolio site. Vite + React + TypeScript, animations with GSAP (ScrollTrigger, DrawSVG).

## Pages

| Page | File | URL |
|---|---|---|
| Work | `src/pages/work.tsx` | `/` |
| About | `src/pages/about.tsx` | `/about/` |
| Off Hours | `src/pages/off-hours.tsx` | `/off-hours/` |

## Where to change things

- **All text, links and projects:** `src/data.ts`
  - `SITE.resumeUrl`: paste the public Google Drive link of the CV. The Resume icon and the “Download CV” button appear automatically.
  - `SITE.linkedinUrl`: paste the LinkedIn profile URL to show the LinkedIn icon.
  - `PROJECTS[].link`: add a case-study URL to make a card clickable (the “Coming soon” label disappears).
- **Colours, sizes, spacing:** `src/styles.css` (variables at the top).
- **Images:** `src/assets/` (about photo, project covers). `public/` holds the favicon and the share-preview image.
- **Animations:** `src/components/`
  - `DrawUnderline.tsx`: hand-drawn underline on the logo and header icons
  - `FlyingPlane.tsx`: paper plane under the Work headline
  - `RadialGallery.tsx`: scroll-driven project wheel (spacing, radius, pin length are props)
  - `Lanyard.tsx`: hanging, draggable photo badge
  - `PlanePath.tsx`: dashed line and paper plane on About

All animations respect the visitor’s “reduce motion” setting.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev      # open the local address it prints
npm run build    # production build into dist/
```

## Deploy (Vercel, free)

1. Create a GitHub account and a new repository, then upload this folder (without `node_modules` and `dist`).
2. Sign in to vercel.com with GitHub → “Add New Project” → pick the repository.
3. Framework preset: **Vite**. Build command `npm run build`, output directory `dist`. Deploy.
4. Every new push to GitHub redeploys the site automatically.

## Before going public

- The three project covers are placeholders from the PDF portfolio. Confirm BayGenius shows demo data only and that the Weilan photo can be published, or replace them.
- Fill in `resumeUrl` and `linkedinUrl` in `src/data.ts`.
