# Rehana Akter — Portfolio

A personal portfolio site built with React + Vite + Tailwind CSS.

## Project structure

```
rehana-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx                # Page layout, section order, scroll-spy nav
    ├── index.css               # Tailwind directives
    ├── data/
    │   └── content.js          # All site copy (edit this to update content)
    └── components/
        ├── BackgroundBubbles.jsx
        ├── CustomCursor.jsx
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── SectionHeading.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Services.jsx
        ├── Projects.jsx
        ├── FeaturedProject.jsx     # Full case-study layout for the lead project
        ├── ProjectCard.jsx
        ├── Education.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

## Run it locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

The production build is output to `dist/`, ready to deploy to Vercel, Netlify, GitHub Pages, or any static host.

## Editing content

Everything text-based — name, summary, skills, projects, timeline, contact links — lives in `src/data/content.js`. Update that file and the whole site reflects the change; no need to touch component files for content edits.
