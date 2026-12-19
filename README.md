# personal-website

Source for [mosmith3asu.github.io/personal-website](https://mosmith3asu.github.io/personal-website/), the personal site of Mason O. Smith.

Built with [Astro](https://astro.build): static HTML, a few small TypeScript enhancements, and no UI framework.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321/personal-website/
npm run check    # type-check + validate content
npm run build    # output in dist/
```

Requires Node 22.23.4+ (see `.nvmrc`).

## Updating content

See [CONTENT_GUIDE.md](CONTENT_GUIDE.md). News, projects, publications, teaching, and art are plain Markdown/YAML files validated by schemas in `src/content.config.ts`.

## Features

- Head-and-gear logo redrawn as SVG; the gear turns as you scroll
- Interactive Cumulative Prospect Theory explainer on the home page
- Filterable projects, publications, and teaching history
- Ctrl/Cmd+K command palette search
- Light/dark theme, cross-page view transitions, scroll reveals
- Works without JavaScript and respects reduced-motion settings
- SEO: Open Graph image, JSON-LD (Person, ScholarlyArticle), sitemap

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages.
Pull requests run `.github/workflows/checks.yml`.
