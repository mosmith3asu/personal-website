# Personal website (Mason O. Smith)

Astro static site deployed to GitHub Pages at https://mosmith3asu.github.io/personal-website/.

- Content updates (news, projects, publications, teaching, art): follow `CONTENT_GUIDE.md`. Edit data files only, and open a PR; Mason approves every change.
- New content drawn from other sources must be approved by Mason before it is added.
- Commands: `npm run dev`, `npm run check` (types + content schemas), `npm run build`.
- Internal links must go through `url()` in `src/lib/url.ts` because the site lives under `/personal-website/`.
- Keep the brand: accent `#FF8800`, the head-and-gear mark (`src/components/BrandMark.astro`), light and dark themes via tokens in `src/styles/global.css`.
- Everything must work without JavaScript, respect `prefers-reduced-motion`, and keep WCAG 2.1 AA contrast.
