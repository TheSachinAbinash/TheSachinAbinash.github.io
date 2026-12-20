# Sachin Abinash — Portfolio (`thesachinabinash.github.io`)

Live site: **[https://thesachinabinash.github.io](https://thesachinabinash.github.io)**

A zero-build, dark-first **Bold Swiss Editorial** portfolio matched to my [resume](assets/Sachin_Abinash_Resume.pdf) (`#0A0A0A` ink ground, paper-white light mode toggle, vermilion-orange `#FF6433` / `#E8531E` accents, and `Inter` / `Source Serif 4` / `JetBrains Mono` typography).

## Highlights

- **Zero Build Step**: Pure HTML5, CSS custom properties, and Vanilla JS—runs directly from `file://` or GitHub Pages.
- **Dark-First with Persisted Light Toggle**: Opens in dark mode by default (`T` keyboard shortcut or header toggle, saved in `localStorage`).
- **Interactive Case Studies**: Filterable project index (`All`, `AI / ML`, `Full-Stack`) with deep-linkable slide-over drawers (`#project-<id>`), accessible focus trapping, and direct GitHub links.
- **Print-Ready CV Stylesheet**: Clean `@media print` rules alongside the downloadable [Resume PDF](assets/Sachin_Abinash_Resume.pdf).

## Repository Structure

```text
├── index.html                        # Semantic HTML5 shell, OG metadata & theme bootstrap
├── data/
│   └── portfolio.js                  # Portfolio content, projects, experience & skills
├── css/
│   ├── tokens.css                    # Swiss color tokens, typography & spacing scale
│   └── styles.css                    # Responsive layout, drawer & print stylesheet
├── js/
│   └── app.js                        # DOM rendering, filters, drawer & theme manager
└── assets/
    └── Sachin_Abinash_Resume.pdf     # Resume PDF
```

## Local Preview

Open `index.html` directly in a browser, or start any static server:

```sh
python -m http.server 8000
```
