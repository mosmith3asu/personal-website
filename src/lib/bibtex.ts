import type { CollectionEntry } from 'astro:content';

/** Build a BibTeX entry from a publication's fields. */
export function toBibtex(entry: CollectionEntry<'publications'>): string {
  const p = entry.data;
  const first = p.authors[0].split(' ').pop()!.toLowerCase().replace(/[^a-z]/g, '');
  const word = p.title.split(/\s+/).find((w) => w.length > 3)!.toLowerCase().replace(/[^a-z]/g, '');
  const key = `${first}${p.year}${word}`;
  const kind = { journal: 'article', thesis: 'mastersthesis', preprint: 'misc' }[p.type as string] ?? 'inproceedings';
  const isPhd = p.type === 'thesis' && /ph\.?d|doctoral/i.test(p.venue);
  const venueField = { journal: 'journal', thesis: 'school', preprint: 'howpublished' }[p.type as string] ?? 'booktitle';
  const authors = p.authors.map((a) => (a === 'et al.' ? 'others' : a)).join(' and ');
  const fields: [string, string | undefined][] = [
    ['title', `{${p.title}}`],
    ['author', authors],
    [venueField, p.venue],
    ['year', String(p.year)],
    ['volume', p.volume],
    ['pages', p.pages?.replace('–', '--')],
    ['publisher', p.publisher],
    ['doi', p.links.doi?.replace('https://doi.org/', '')],
    ['url', p.links.paper],
    ['note', p.status === 'accepted' ? 'Accepted' : p.status === 'in-review' ? 'Under review' : undefined],
  ];
  const body = fields.filter(([, v]) => v).map(([k, v]) => `  ${k} = {${v}}`).join(',\n');
  return `@${isPhd ? 'phdthesis' : kind}{${key},\n${body}\n}`;
}
