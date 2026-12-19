import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { nav } from '../site.config';

export const GET: APIRoute = async ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const projects = await getCollection('projects');
  const paths = [...nav.map((n) => n.href), 'news', ...projects.map((p) => `research/${p.id}`)];
  const urls = paths.map((p) => `<url><loc>${new URL(`${base}/${p}`, site).href}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
