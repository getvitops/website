// Create the widget areas in seed/seed.json that are missing from a running EmDash site.
// The seed applies only to an empty database, so a new area has to be created through the API.
// It never touches an area that already exists (an editor may have changed it).
//
//   vp exec node scripts/apply-widget-areas.mjs --url=http://localhost:4321 [--token=...]
import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
const flag = (n) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const url = (flag('url') ?? 'http://localhost:4321').replace(/\/$/, '');
const token = flag('token');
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

const existing = new Set((await api('/widget-areas')).items.map((a) => a.name));
let failed = 0;
for (const area of seed.widgetAreas ?? []) {
  if (existing.has(area.name)) continue;
  try {
    await api('/widget-areas', {
      method: 'POST',
      body: JSON.stringify({ name: area.name, label: area.label, description: area.description }),
    });
    for (const w of area.widgets ?? []) {
      await api(`/widget-areas/${area.name}/widgets`, { method: 'POST', body: JSON.stringify(w) });
    }
    console.log(`created ${area.name}`);
  } catch (e) {
    failed++;
    console.error(`FAIL ${area.name}: ${e.message}`);
  }
}
process.exit(failed ? 1 : 0);
