import type { APIRoute } from 'astro';
import { divisions } from '../data/divisions';
import { siteUrl } from '../data/company';

const pages: { path: string; priority: string; freq: string }[] = [
  { path: '/', priority: '1.0', freq: 'monthly' },
  { path: '/ar/', priority: '0.9', freq: 'monthly' },
  ...divisions.map((d) => ({ path: `/divisions/${d.slug}/`, priority: '0.8', freq: 'monthly' })),
  { path: '/privacy/', priority: '0.2', freq: 'yearly' },
  { path: '/terms/', priority: '0.2', freq: 'yearly' },
  { path: '/cookies/', priority: '0.2', freq: 'yearly' },
];

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${siteUrl}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.freq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
