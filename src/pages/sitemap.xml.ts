import type { APIRoute } from 'astro';
import { getWork } from '../lib/site';

// Every .astro page becomes a URL automatically; utility pages are left out.
const pageFiles = import.meta.glob('./**/*.astro');
const excluded = new Set(['/404/', '/contact/thanks/']);

function toRoute(file: string) {
  const path = file.replace(/^\.\//, '/').replace(/\.astro$/, '').replace(/\/index$/, '/');
  return path.endsWith('/') ? path : `${path}/`;
}

export const GET: APIRoute = async ({ site }) => {
  const staticRoutes = Object.keys(pageFiles)
    .filter((f) => !f.includes('['))
    .map(toRoute)
    .filter((r) => !excluded.has(r));
  const work = (await getWork()).map((w) => `/work/${w.id}/`);
  const urls = [...new Set([...staticRoutes, ...work])].sort((a, b) => a.split('/').length - b.split('/').length || a.localeCompare(b));

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${new URL(u, site).href}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
