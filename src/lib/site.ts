import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export async function getSite() {
  const entry = await getEntry('site', 'site');
  if (!entry) throw new Error('src/content/site.md is missing');
  return entry.data;
}

export async function getPage(id: string) {
  const entry = await getEntry('pages', id);
  if (!entry) throw new Error(`src/content/pages/${id}.md is missing`);
  return entry;
}

/** Case studies sorted by `order`, then title. */
export async function getWork(): Promise<CollectionEntry<'work'>[]> {
  const items = await getCollection('work', (entry) => !entry.data.draft);
  return items.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

/** True when a nav href matches the current path (section-aware: /work/x/ lights up "work"). */
export function isCurrent(href: string, pathname: string) {
  const clean = (p: string) => (p.endsWith('/') ? p : `${p}/`);
  if (href.includes('?')) return false;
  if (href === '/') return pathname === '/';
  return clean(pathname).startsWith(clean(href));
}
