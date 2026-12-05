// Create the block types in seed/seed.json that are missing from a running EmDash site, and allow them in the
// `pages.layout` blocks field. The seed applies only to an empty database, so a new block type has to be created
// through the schema API. It never changes a block type that already exists. Run it BEFORE applying pages that use
// the new type, and after the renderer is deployed (an unmapped type renders nothing).
//
//   vp exec node scripts/apply-block-types.mjs --url=http://localhost:4321 [--token=...] [--dry-run]
import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
const flag = (n) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const url = (flag('url') ?? 'http://localhost:4321').replace(/\/$/, '');
const token = flag('token');
const dry = args.includes('--dry-run');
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
  if (!r.ok) throw new Error(`${path}: ${j?.error?.message ?? r.status}`);
  return j.data;
};

const existing = new Set((await api('/schema/block-types')).items.map((b) => b.slug));
const missing = (seed.blockTypes ?? []).filter((b) => !existing.has(b.slug));
let failed = 0;
for (const b of missing) {
  try {
    // The create route takes the active version's fields at the top level, not the seed's `versions` list.
    const { versions, currentVersion, ...meta } = b;
    const fields = versions.find((v) => v.version === currentVersion).fields;
    if (!dry)
      await api('/schema/block-types', {
        method: 'POST',
        body: JSON.stringify({ ...meta, fields }),
      });
    console.log(`${dry ? 'would create' : 'created'} block type ${b.slug}`);
  } catch (e) {
    failed++;
    console.error(`FAIL ${b.slug}: ${e.message}`);
  }
}

// Existing types: add fields and select options the seed has and the site lacks (e.g. a new `vt_figure` kind). Same version,
// options only, nothing removed.
for (const b of (seed.blockTypes ?? []).filter((x) => existing.has(x.slug))) {
  try {
    const want = b.versions.find((v) => v.version === b.currentVersion).fields;
    const cur = (await api(`/schema/block-types/${b.slug}`)).item;
    const active = cur.versions.find((v) => v.version === cur.currentVersion);
    let changed = false;
    // Fields the seed has and the site lacks are added in the seed's position.
    const have0 = new Set(active.fields.map((f) => f.slug));
    const lacking = want.filter((w) => !have0.has(w.slug));
    if (lacking.length) changed = true;
    const merged = want
      .map((w) => active.fields.find((f) => f.slug === w.slug) ?? w)
      .concat(active.fields.filter((f) => !want.some((w) => w.slug === f.slug)));
    const fields = merged.map((f) => {
      const w = want.find((x) => x.slug === f.slug);
      // Repeater sub-fields: same rule for their select options (and new sub-fields).
      if (f.validation?.subFields && w?.validation?.subFields) {
        const subs = [...f.validation.subFields];
        for (const ws of w.validation.subFields) {
          const i = subs.findIndex((x) => x.slug === ws.slug);
          if (i < 0) {
            subs.push(ws);
            changed = true;
          } else if (ws.options && subs[i].options) {
            const more = ws.options.filter((o) => !subs[i].options.includes(o));
            if (more.length) {
              subs[i] = { ...subs[i], options: [...subs[i].options, ...more] };
              changed = true;
            }
          }
        }
        return { ...f, validation: { ...f.validation, subFields: subs } };
      }
      const have = f.validation?.options;
      const more = w?.validation?.options?.filter((o) => have && !have.includes(o));
      if (!more?.length) return f;
      changed = true;
      return { ...f, validation: { ...f.validation, options: [...have, ...more] } };
    });
    if (changed) {
      if (!dry)
        await api(`/schema/block-types/${b.slug}`, {
          method: 'PUT',
          body: JSON.stringify({ fields, expectedFingerprint: active.fingerprint }),
        });
      console.log(`${dry ? 'would update' : 'updated'} options of block type ${b.slug}`);
    }
  } catch (e) {
    failed++;
    console.error(`FAIL ${b.slug} options: ${e.message}`);
  }
}

// Allow every seeded block type in the pages layout field (append only; never remove what an editor allowed).
const wanted = seed.collections
  .find((c) => c.slug === 'pages')
  .fields.find((f) => f.slug === 'layout').validation.allowedTypes;
const field = (await api('/schema/collections/pages/fields/layout')).item;
const have = field.validation?.allowedTypes ?? [];
const add = wanted.filter((t) => !have.includes(t));
if (add.length) {
  try {
    if (!dry) {
      await api('/schema/collections/pages/fields/layout', {
        method: 'PUT',
        body: JSON.stringify({
          validation: { ...field.validation, allowedTypes: [...have, ...add] },
        }),
      });
    }
    console.log(`${dry ? 'would allow' : 'allowed'} in pages.layout: ${add.join(', ')}`);
  } catch (e) {
    failed++;
    console.error(`FAIL pages.layout: ${e.message}`);
  }
}
if (!missing.length && !add.length) console.log('nothing to do');
process.exit(failed ? 1 : 0);
