// Write page content from seed/seed.json into a running EmDash site's `pages` collection.
// The seed applies only to an empty database, so edited seed copy has to be pushed this way.
// It publishes each page. It OVERWRITES each page's `layout` and `title`: only run it where seed/seed.json is the
// source of truth (local dev, a fresh dev database), never over live editor changes.
//
//   vp exec node scripts/apply-seed-pages.mjs --url=http://localhost:4321 [--token=...] [--slugs=ads,pricing]
// Legal pages (terms, privacy, cookies, accessibility) are skipped unless named in --slugs.
import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
const flag = (n) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const url = (flag('url') ?? 'http://localhost:4321').replace(/\/$/, '');
const token = flag('token');
const only = flag('slugs')?.split(',');
const legal = new Set(['terms', 'privacy', 'cookies', 'accessibility']);
const seed = JSON.parse(readFileSync(new URL('../seed/seed.json', import.meta.url), 'utf8'));

const headers = { 'content-type': 'application/json', 'x-emdash-request': '1' };
if (token) headers.authorization = `Bearer ${token}`;
else if (/^https?:\/\/localhost/.test(url)) {
  const r = await fetch(`${url}/_emdash/api/auth/dev-bypass?redirect=/`, { redirect: 'manual' });
  headers.cookie = (r.headers.getSetCookie?.() ?? []).map((c) => c.split(';')[0]).join('; ');
}
const api = async (path, init) => {
  const r = await fetch(`${url}/_emdash/api${path}`, { ...init, headers });
  const j = await r.json();
  if (!r.ok) throw new Error(j?.error?.message ?? r.status);
  return j.data;
};

let failed = 0;
for (const page of seed.content.pages) {
  if (only ? !only.includes(page.slug) : legal.has(page.slug)) continue;
  try {
    let existing;
    try {
      existing = await api(`/content/pages/${page.slug}`);
    } catch (e) {
      if (!/not found/i.test(e.message)) throw e;
    }
    if (!existing) {
      // A page that is in the seed but not on the site yet is created, then published.
      const made = await api('/content/pages', {
        method: 'POST',
        body: JSON.stringify({ slug: page.slug, data: page.data }),
      });
      const id = made.item?.id ?? made.id;
      await api(`/content/pages/${id}/publish`, { method: 'POST', body: '{}' });
      console.log(`created ${page.slug}`);
      continue;
    }
    const { item, _rev } = existing;
    await api(`/content/pages/${item.id}`, {
      method: 'PUT',
      body: JSON.stringify({ data: page.data, _rev }),
    });
    await api(`/content/pages/${item.id}/publish`, { method: 'POST', body: '{}' });
    console.log(`ok ${page.slug}`);
  } catch (e) {
    failed++;
    console.error(`FAIL ${page.slug}: ${e.message}`);
  }
}
process.exit(failed ? 1 : 0);
