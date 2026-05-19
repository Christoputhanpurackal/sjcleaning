# SJ Cleaning Service — Website

This is a production-ready single-page website for *SJ Cleaning Service* built with React, Vite, and Tailwind CSS.

Features
- Responsive design (mobile/tablet/desktop)
- Modern blue & white theme
- Smooth scrolling, hover effects, and fade-in sections
- Floating WhatsApp quick contact
- SEO meta tags

Folder structure

- public/
  - poster.jpg (place your company poster image here)
- src/
  - components/ (all UI components)
  - hooks/ (custom hooks)
  - index.css
  - main.jsx
  - App.jsx
- index.html
- package.json

Install

1. Ensure Node.js 18+ is installed.
2. In the project folder run:

```bash
npm install
npm run dev
```

Open http://localhost:3000

Production build

```bash
npm run build
npm run preview
```

Deployment

- GitHub: Push repository to GitHub and enable GitHub Pages or use Vercel.
- Vercel: Create a new Vercel project, connect repo, and use the default build command `npm run build` and output directory `dist`.

Add poster image

Place your company poster/banner image at `public/poster.jpg` (recommended size ~1600x900). The Hero section uses this image.

Notes
- Gallery uses Unsplash demo images — replace with your photos if desired.
- For best performance, optimize `public/poster.jpg` with compression tools before deployment.
