# GitHub Pages Portfolio — Bold Swiss Editorial

A zero-build, pure-typography personal portfolio designed for **Full-Stack & Applied AI/ML Engineers**, harmonized with a classic Swiss print palette (paper-white, deep ink black, and vermilion-orange) plus a persisted Dark mode toggle.

## Features

- **Single-File Content Config**: Update every word, project, role, skill, and link in [`data/portfolio.js`](data/portfolio.js).
- **Zero Build Step**: Pure HTML5, CSS custom properties, and Vanilla JS. Works directly via double-clicking `index.html` (`file://`) or pushing straight to `<username>.github.io`.
- **Desktop & Mobile Optimized**: Sticky Swiss masthead with dedicated mobile menu, `44px+` touch targets, stacked editorial rows on phones, 12-column index on desktop, and a responsive case-study drawer (right panel on desktop, full sheet on mobile).
- **Recruiter-Ready UX**: Filterable project index (`All`, `Full-Stack`, `AI / ML`), deep-linkable project case studies (`#project-<id>`), one-click Copy Email, Light/Dark theme persistence (`T` shortcut), and a clean `@media print` CV stylesheet.

## Project Structure

```text
├── index.html          # Semantic HTML5 shell & anti-flash theme bootstrap
├── data/
│   └── portfolio.js    # All editable personal content (edit this file!)
├── css/
│   ├── tokens.css      # Color palette (Light/Dark), typography, spacing scale
│   └── styles.css      # Swiss grid, responsive mobile/desktop & print CSS
├── js/
│   └── app.js          # DOM rendering, filters, drawer focus trap, theme toggle
└── assets/             # Optional: place resume.pdf here
```

## Quick Customization (5 Minutes)

1. **Edit your info**: Open [`data/portfolio.js`](data/portfolio.js) and replace the placeholder `profile`, `projects`, `experience`, `education`, `skills`, and `about` entries with your own details.
2. **Add your Resume PDF** *(optional)*:
   - Place your PDF at `assets/resume.pdf`.
   - In `data/portfolio.js`, change `resumeUrl: "print"` to `resumeUrl: "assets/resume.pdf"`.
   - If you leave `resumeUrl: "print"`, clicking **Resume** triggers the built-in print-to-PDF stylesheet.
3. **Preview locally**:
   - Double-click `index.html` directly in your browser, **or**
   - Run any static server from this folder (e.g. `npx serve .` or `python -m http.server 8000`).

## Deploy to GitHub Pages (`<username>.github.io`)

1. Create a public GitHub repository named **`<your-username>.github.io`**.
2. Initialize Git and push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial Bold Swiss portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
3. In your repo's **Settings → Pages**, set **Source** to `Deploy from a branch` → `main` / `(root)`.
4. Your site will be live at `https://<your-username>.github.io` within ~60 seconds.
