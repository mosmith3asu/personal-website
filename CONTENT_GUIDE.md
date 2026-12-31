# Content guide

How to update the site's content. Written for both people and AI agents (such as Claude)
that keep the site current. **All content lives in data files. You should not need to edit
layout code to add news, projects, or papers.**

Every file is validated against the schemas in `src/content.config.ts`. If a field is
missing or has the wrong type, `npm run check` and the PR build fail, and nothing ships.

## Ground rules for automated updates

1. **Open a pull request; never push to `main`.** Mason reviews and merges every change.
2. Only add or edit files under `src/content/`, `src/data/`, `public/images/`, and `public/downloads/`, unless a change is explicitly requested.
3. Only state facts from a verifiable source (an acceptance email, a published paper, a GitHub release, or Mason's own words). Do not invent metrics, dates, co-authors, or links.
4. Voice: first person on long text ("I developed…"), short factual titles for news. Plain words, no hype ("groundbreaking", "revolutionary").
5. Run `npm run check && npm run build` before opening the PR.
6. In the PR description, list each item added and its source.

## News: `src/content/news/`

One Markdown file per item, named `YYYY-MM-DD-short-slug.md`. The home page shows the five newest; `/news` shows all of them.

```md
---
date: 2026-09-07                 # required, YYYY-MM-DD
title: 'Survey accepted at Wiley Advanced Robotics Research: "…"'   # required, one sentence
category: publication            # publication | talk | award | milestone | mentoring | release | service
link: https://example.com/paper  # optional
linkLabel: Read the paper        # optional, text for the link
featured: false                  # optional
---
Optional extra sentence or two shown under the title.
```

## Projects: `src/content/projects/`

One Markdown file per project. The file name becomes the URL: `research/<file-name>`.

The Research page lists projects in two sections, set by `section`:

- `research` (the default): research projects, under "Research".
- `product-design`: products and apps, under "Product Design & Development". **All 3D printed projects go here.**

```md
---
title: Risk-Sensitive Coordination in Risky Overcooked
summary: One or two sentences shown on the project card.
section: research        # research | product-design (all 3D printed projects)
order: 1                 # lower numbers show first, within the section
status: complete         # complete | ongoing
featured: true           # featured projects appear on the home page (top 3 by order)
tools: [Python, PyTorch, ROS]
topics: [Reinforcement learning, Prospect theory]   # drive the filter chips in the Research section
github: https://github.com/owner/repo               # optional; shows a button with live stars
image: images/projects/risky-overcooked.png         # optional; path inside public/
imageAlt: Two agents coordinating in a kitchen with puddles
imageStill: images/projects/still.png             # optional; shown instead of a GIF when reduced motion is on
youtube: 8EWYM9dkxX8     # optional; YouTube video id, embedded on the project page in place of the image
downloads:               # optional; files in public/downloads/, listed on the project page with their size
  - label: All files (ZIP)
    file: downloads/my-project/files.zip
    note: STL and STEP     # optional
---
Full description in Markdown. Keep paragraphs short.
```

`image` can also be a full https URL. For a local GIF, add `<name>-still.png` next to it (or set `imageStill`) for visitors who turn off motion.
Without an `image`, the card shows a generated cover. Recommended image size: 1600×900 (16:9).

## Publications: `src/content/publications/`

One YAML file per paper, named `YEAR-venue-short-slug.yaml`. BibTeX is generated automatically.

```yaml
title: 'Paper Title in Title Case'
authors: [M. O. Smith, W. Zhang]       # use "M. O. Smith" exactly so it is bolded
venue: Full venue name (Acronym Year)
venueShort: ICML
year: 2025
type: conference          # journal | conference | workshop | preprint | thesis
status: published         # published | accepted | in-review
award: Best Paper Award   # optional
volume: '14(2)'           # optional
pages: '1–30'             # optional
topics: [HRI, Trust]
links:
  paper: https://…        # optional
  doi: https://doi.org/…  # optional
  code: https://github.com/…   # optional
  preprint: https://…     # optional; arXiv or TechRxiv copy of a published paper
```

When a paper is accepted, also add a news item.

## Teaching: `src/data/teaching.yaml`

A list; each entry needs a unique `id`, a display `date` (e.g. `Oct 2025`), a `sortDate` (YYYY-MM-DD),
a `category` (`high-school | undergraduate | graduate | lecture | tutoring`), a `title`, and a `description`.

## Art: `src/data/art.yaml`

A list of artworks for the Personal page with `id`, `order`, `title`, `caption`, and optional `image`
(path inside `public/`), `creditLabel`, and `creditUrl`.

## Site settings: `src/site.config.ts`

Name, tagline, "open to" line, email, profile links, and `cvFile`. To publish the CV, put the PDF in
`public/` (for example `public/cv.pdf`) and set `cvFile: 'cv.pdf'`.

`public/cv.pdf` is generated: a workflow in the private `mosmith3asu/cv-working` repo builds the web
version of the CV (no phone number, references on request) from `main.tex` and commits it straight to
`main` here whenever the CV changes. Mason approved this as the one change that skips a PR. Edit the CV
in `cv-working`, not here.
