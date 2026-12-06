// Replaces EmDash's generated /sitemap-pages.xml for one reason: the home page is the `home` entry
// but is served at `/` (`/home` redirects there), and the generated sitemap would list `/home`,
// a redirecting URL. Everything else matches the generated one: published entries, noindex
// excluded, one <url> per page. `/sitemap.xml` (the index) stays EmDash's and links here.
import type { APIRoute } from 'astro';
import { getEmDashCollection, getSiteSettings } from 'emdash';

export const prerender = false;

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ url }) => {
  const settings = await getSiteSettings();
  const origin = (settings.url || url.origin).replace(/\/$/, '');
  const { entries, error } = await getEmDashCollection('pages');
  if (error) return new Response('<!-- Failed to generate sitemap -->', { status: 500 });

  const rows = entries
    .filter((e) => e.data.slug && !(e.data as { seo?: { noIndex?: boolean } }).seo?.noIndex)
    .map((e) => {
      const slug = e.data.slug as string;
      const updated = e.data.updatedAt as Date | string | undefined;
      const lastmod = updated ? new Date(updated).toISOString() : undefined;
      return `  <url>\n    <loc>${esc(origin + (slug === 'home' ? '/' : `/${slug}`))}</loc>${
        lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''
      }\n  </url>`;
    });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</urlset>`,
    {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
      },
    },
  );
};
