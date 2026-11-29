// Apply seed/seo.json (slug -> { title, description }) to the `pages` collection of a running
// EmDash site. The seed format cannot carry per-entry SEO, so this writes it through the
// content API (`seo` is the core SEO panel, not a field).
//
//   local dev:  vp exec node scripts/apply-seo.mjs --url=http://localhost:4321
//   deployed:   vp exec node scripts/apply-seo.mjs --url=https://... --token=<API token>
// Add --dry-run to list what would be written, --wait to poll until the server is up.
import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
const flag = (n) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const url = (flag('url') ?? 'http://localhost:4321').replace(/\/$/, '');
const token = flag('token');
const dry = args.includes('--dry-run');
const wait = args.includes('--wait'); // poll until the dev server answers (CI)
const seo = JSON.parse(readFileSync(new URL('../seed/seo.json', import.meta.url), 'utf8'));

// The layout appends the separator and site title, so store the title without " | Vitops".
const bare = (t) => t.replace(/ \| Vitops$/, '');
if (wait) {
  for (let i = 0; i < 60; i++) {
    try {
      if (
        (await fetch(`${url}/_emdash/api/auth/dev-bypass?redirect=/`, { redirect: 'manual' }))
          .status < 500
      )
        break;
    } catch {}
    await new Promise((r) => setTimeout(r, 2000));
  }
}
const headers = { 'content-type': 'application/json', 'x-emdash-request': '1' };
if (token) headers.authorization = `Bearer ${token}`;
else if (/^https?:\/\/localhost/.test(url)) {
  // Dev server only: the dev bypass sets a session cookie.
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
for (const [slug, entry] of Object.entries(seo)) {
  const { title, description, noIndex } = entry;
  try {
    if (dry) {
      console.log(`${slug}: ${title}`);
      continue;
    }
    const { item, _rev } = await api(`/content/pages/${slug}`);
    await api(`/content/pages/${item.id}`, {
      method: 'PUT',
      body: JSON.stringify({
        seo: {
          ...(title ? { title: bare(title) } : {}),
          ...(description ? { description } : {}),
          ...(noIndex ? { noIndex: true } : {}),
        },
        _rev,
      }),
    });
    console.log(`ok ${slug}`);
  } catch (e) {
    failed++;
    console.error(`FAIL ${slug}: ${e.message}`);
  }
}
process.exit(failed ? 1 : 0);
