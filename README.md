# Nidhi Kumari — Portfolio

A premium, dark-themed personal portfolio built with React + Vite, based strictly on
Nidhi Kumari's resume content.

## Project structure

```
nidhi-portfolio/
├── public/
│   └── Nidhi_Kumari_Resume.pdf   # powers the "Download Resume" button
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── resumeData.js         # single source of truth for all resume content
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                 # all styling (theme tokens, layout, components)
├── index.html
├── package.json
└── vite.config.js
```

## Before you run it — 2 things to fill in

1. **Social links** — the resume listed LinkedIn / GitHub / HackerRank as labels
   without visible URLs. Open `src/data/resumeData.js` and update the `social`
   object with your real profile links:
   ```js
   social: {
     linkedin: 'https://linkedin.com/in/your-handle',
     github: 'https://github.com/your-handle',
     hackerrank: 'https://hackerrank.com/your-handle',
   }
   ```
2. The resume PDF is already in `public/Nidhi_Kumari_Resume.pdf` and wired up to
   the "Resume" / "Download Resume" buttons — replace that file any time you
   update your resume, keeping the same filename (or update the path in
   `resumeData.js`).

## Run it locally

Requires [Node.js](https://nodejs.org) 18+.

```bash
npm install
npm run dev
```

This starts a dev server (usually at `http://localhost:5173`) with hot reload.

To build a production version:

```bash
npm run build
npm run preview   # preview the production build locally
```

The build output goes to `dist/`.

## Deploy it online (free options)

### Vercel (recommended, easiest)
1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **New Project** → import the repo.
3. Framework preset: **Vite**. Leave build settings as default
   (`npm run build`, output directory `dist`).
4. Click **Deploy** — you'll get a live URL in about a minute.

### Netlify
1. Push this folder to GitHub.
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import an
   existing project**.
3. Build command: `npm run build`, Publish directory: `dist`.
4. Deploy.

### GitHub Pages
1. `npm install --save-dev gh-pages`
2. In `package.json` add:
   ```json
   "homepage": "https://<your-username>.github.io/<repo-name>",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. In `vite.config.js`, set `base: '/<repo-name>/'`.
4. Run `npm run deploy`.

## Notes

- Colors, fonts, and spacing tokens live at the top of `src/index.css` — change
  `--accent` there to re-theme the whole site.
- All resume content lives in one file (`src/data/resumeData.js`) so updating
  your experience, projects, or skills never requires touching component code.
