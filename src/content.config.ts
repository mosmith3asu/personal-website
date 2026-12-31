/**
 * Content schemas. Every file under src/content/ is validated against these at
 * build time, so a malformed update fails CI instead of breaking the live site.
 * See CONTENT_GUIDE.md for how to add or edit entries.
 */
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    date: z.coerce.date(),
    title: z.string(),
    category: z.enum(['publication', 'talk', 'award', 'milestone', 'mentoring', 'release', 'service']),
    link: z.url().optional(),
    linkLabel: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).min(1),
    venue: z.string(),
    venueShort: z.string(),
    year: z.number().int(),
    type: z.enum(['journal', 'conference', 'workshop', 'preprint', 'thesis']),
    status: z.enum(['published', 'accepted', 'in-review']).default('published'),
    award: z.string().optional(),
    pages: z.string().optional(),
    volume: z.string().optional(),
    publisher: z.string().optional(),
    topics: z.array(z.string()).default([]),
    links: z
      .object({ paper: z.url().optional(), doi: z.url().optional(), code: z.url().optional(), preprint: z.url().optional() })
      .default({}),
    image: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    section: z.enum(['research', 'product-design']).default('research'), // which part of /research lists it
    order: z.number().default(100),
    status: z.enum(['ongoing', 'complete']).default('complete'),
    featured: z.boolean().default(false),
    tools: z.array(z.string()).default([]),
    topics: z.array(z.string()).default([]),
    github: z.url().optional(),
    image: z.string().optional(), // path inside public/, or a full https URL
    imageAlt: z.string().optional(),
    imageStill: z.string().optional(), // still image for a GIF when reduced motion is requested
    youtube: z.string().regex(/^[\w-]{11}$/, 'Use the 11-character YouTube video id, not the full link').optional(), // replaces the image on the project page
    downloads: z
      .array(z.object({ label: z.string(), file: z.string(), note: z.string().optional() })) // file: path inside public/
      .default([]),
  }),
});

const teaching = defineCollection({
  loader: file('src/data/teaching.yaml'),
  schema: z.object({
    date: z.string(),
    sortDate: z.coerce.date(),
    category: z.enum(['high-school', 'undergraduate', 'graduate', 'lecture', 'tutoring']),
    title: z.string(),
    description: z.string(),
  }),
});

const art = defineCollection({
  loader: file('src/data/art.yaml'),
  schema: z.object({
    title: z.string(),
    caption: z.string(),
    order: z.number(),
    image: z.string().optional(),
    creditLabel: z.string().optional(),
    creditUrl: z.url().optional(),
  }),
});

export const collections = { news, publications, projects, teaching, art };
