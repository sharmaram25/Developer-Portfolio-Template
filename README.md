<div align="center">

# 🌟 Developer Portfolio Template 🌟

### *A polished React portfolio with 3D elements — make it yours by editing one file*

**Created with ❤️ by [Ram Sharma](https://github.com/ramsharma) for the developer community**

---

[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-purple?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-0.177-black?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-pink?style=for-the-badge&logo=framer)](https://motion.dev/)

[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#-license)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge)](#-contributing)

### 🚀 **[View Live Demo](https://dev-portfolio-temp.netlify.app)** 🚀

</div>

---

## 🎭 Preview

<div align="center">

![Hero section](./docs/screenshots/desktop-hero.png)

| About | Experience |
|:---:|:---:|
| ![About](./docs/screenshots/desktop-about.png) | ![Experience](./docs/screenshots/desktop-experience.png) |
| **Projects** | **Contact** |
| ![Projects](./docs/screenshots/desktop-projects.png) | ![Contact](./docs/screenshots/desktop-contact.png) |

<img src="./docs/screenshots/mobile-hero.png" width="260" alt="Mobile hero" /> &nbsp; <img src="./docs/screenshots/mobile-projects.png" width="260" alt="Mobile projects" />

*The template ships with sample data so you can see every section filled in before adding your own.*

</div>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📝 **One file to edit** | All content — name, bio, skills, experience, projects, links, SEO tags — lives in `src/data/portfolio.ts` |
| 📈 **Scales with your data** | 2 projects or 50, 1 job or 10: filters are generated from your categories, long lists get "Show more", grids adapt, empty sections hide themselves |
| 🎨 **3D hero** | Floating Three.js shapes with pointer parallax, lazy-loaded so they never slow down first paint |
| 🧭 **Experience timeline** | Sorted newest first, with automatic durations ("2 yrs 6 mos") and a "Current" badge |
| 🗂️ **Smart project cards** | Featured cards, category filters with counts, generated covers when you have no screenshot |
| ✉️ **Working contact form** | Opens the visitor's email app out of the box, or plug in a Formspree endpoint. Inline validation and spam honeypot included |
| ♿ **Accessible** | WCAG AA text contrast, keyboard friendly, skip link, focus management, respects "reduce motion" |
| 📱 **Mobile first** | Touch-friendly navigation drawer, no horizontal scrolling down to 320px wide |
| ⚡ **Fast** | ~125 KB gzipped initial JS (three.js loads separately after paint), no layout-thrashing scroll handlers |
| 🔍 **SEO ready** | Title, description, Open Graph and Twitter tags generated from your data at build time |

---

## 🚀 Quick start

**Prerequisites:** Node.js 18+ (20+ recommended)

```bash
# 1. Get the code (or click "Use this template" on GitHub)
git clone https://github.com/ramsharma/dev-portfolio.git my-portfolio
cd my-portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server → http://localhost:5173
npm run dev
```

| Command | What it does |
|---------|--------------|
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Lint the code |

---

## 🎨 Make it yours

### 1. Edit your content — `src/data/portfolio.ts`

This is the **only file you need to change**. Your editor will autocomplete every field and flag mistakes.

```ts
personal: {
  name: 'Your Name',
  // shortName: 'Your',          // optional shorter logo text
  role: 'Full Stack Developer',
  email: 'you@example.com',
  location: 'City, Country',
  resumeUrl: '/resume.pdf',          // remove to hide the Résumé button
  // availability: { open: true, label: 'Available for new projects' },
},

socials: [
  { platform: 'github', url: 'https://github.com/you' },
  { platform: 'linkedin', url: 'https://linkedin.com/in/you' },
  // github, gitlab, linkedin, twitter, x, dribbble, figma, youtube, instagram,
  // codepen, twitch, facebook, medium, devto, blog, website, email
],
```

**Experience** — add as many roles as you like. They're sorted automatically and durations are calculated for you:

```ts
experience: {
  initiallyVisible: 4,               // the rest sit behind "Show more"
  items: [
    {
      role: 'Senior Frontend Engineer',
      company: 'Acme Inc.',
      companyUrl: 'https://acme.com', // optional
      location: 'Remote',             // optional
      type: 'Full-time',              // optional
      start: '2023-03',               // YYYY-MM
      // end: '2024-06',              // leave out for your current role
      summary: 'What you did there.',
      highlights: ['A measurable win', 'Another one'],
      technologies: ['React', 'TypeScript'],
    },
  ],
},
```

**Projects** — filters are built from the categories you use:

```ts
projects: {
  initiallyVisible: 6,
  items: [
    {
      title: 'My Project',
      description: 'One-line summary for the card.',
      longDescription: 'Shown on featured cards.',   // optional
      image: '/projects/my-project.png',            // optional — a cover is generated if missing
      technologies: ['React', 'Node.js'],
      category: 'Full Stack',
      year: 2025,
      githubUrl: 'https://github.com/you/project',  // optional
      liveUrl: 'https://project.com',               // optional
      featured: true,                               // optional — larger card, shown first
    },
  ],
},
```

**Hiding sections** — set `enabled: false` on `about`, `experience`, `projects` or `contact`. Sections with no items hide automatically, and the navigation updates to match.

### 2. Add your files — `public/`

- `public/resume.pdf` — replace the placeholder with your CV
- `public/projects/…` — project screenshots (reference them as `/projects/name.png`); 1200×750 works well
- `public/favicon.svg` — your favicon

### 3. Contact form (optional)

By default the form opens the visitor's email app with their message pre-filled — no backend needed. To receive messages directly, create a free form at [Formspree](https://formspree.io) and set:

```ts
contact: {
  formEndpoint: 'https://formspree.io/f/your-form-id',
}
```

If you use a different service, add its domain to `connect-src` in `netlify.toml`.

### 4. Colours — `tailwind.config.js`

Change the `primary`, `secondary` and `accent` palettes to re-brand everything. To keep text readable, follow the same lightness: 600–700 shades are used for text on light backgrounds, 300–400 shades on dark ones. The 3D shape colours are in `theme.sceneColors` in the data file.

### 5. SEO & sharing

Fill in `meta` in the data file (`title`, `description`, `url`, optional `ogImage`). They're written into `index.html` at build time, so link previews on social media work without JavaScript.

---

## 📁 Project structure

```
src/
├── data/
│   └── portfolio.ts          ← ✏️ all your content lives here
├── types/portfolio.ts        # Types that power autocomplete for the data file
├── components/
│   ├── 3D/                   # Three.js hero scene (lazy-loaded)
│   ├── layout/               # Navigation, Footer, BackToTop
│   ├── sections/             # Hero, About, Experience, Projects, Contact
│   └── ui/                   # SectionHeading, SocialLinks, ProjectCover, Reveal
├── hooks/useScroll.ts        # Active section, scroll state, media queries
├── lib/                      # Icons, section/navigation config, helpers
├── utils/animations.ts       # Shared motion presets
└── index.css                 # Design tokens: buttons, cards, chips, fields
```

---

## 🌐 Deployment

### Netlify (recommended)
1. Push your repository to GitHub/GitLab.
2. In Netlify, choose **Add new site → Import an existing project** and pick your repo.
3. Build settings, SPA redirects, security headers and caching are already configured in `netlify.toml`. ✨

### Anywhere else
Run `npm run build` and upload the `dist/` folder to any static host (Vercel, Cloudflare Pages, GitHub Pages, Firebase Hosting…).

---

## 🤝 Contributing

Contributions are welcome — bug reports, design improvements, docs and new features.

1. Fork the repository
2. Create a branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m "Add amazing feature"`
4. Push: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 🏆 Showcase

Built something with this template? Open a PR to add your site here!

---

## 💝 Support

If this template helped you, consider:

- ⭐ **Starring** this repository
- 🐦 **Sharing** it with other developers
- ☕ **Buying me a coffee** [![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-FFDD00?style=flat&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/ramsharma)

---

## 📄 License

This project is licensed under the **MIT License**.

---

<div align="center">

**Made with 💜 by [Ram Sharma](https://github.com/ramsharma)**

*Inspiring developers to showcase their work beautifully*

[![Follow on GitHub](https://img.shields.io/github/followers/ramsharma?style=social)](https://github.com/ramsharma)
[![Follow on Twitter](https://img.shields.io/twitter/follow/ramsharma_dev?style=social)](https://twitter.com/ramsharma_dev)

⭐ **Don't forget to star this repo if it helped you!** ⭐

</div>
