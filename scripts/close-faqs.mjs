// Close every FAQ item on a running site: sets `open: false` on each `vitops_accordion` item in every page's
// live layout, touching nothing else, and republishes only the pages that changed (spec G16: answers are
// drop-downs, closed by default). Unlike apply-seed-pages it does not overwrite editor changes.
//
//   vp exec node scripts/close-faqs.mjs --url=https://... [--token=...] [--dry-run]
const args = process.argv.slice(2);
const flag = (n) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const url = (flag('url') ?? 'http://localhost:4321').replace(/\/$/, '');
const token = flag('token');
const dry = args.includes('--dry-run');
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
let n = 0;
const close = (o) => {
  if (Array.isArray(o)) o.forEach(close);
  else if (o && typeof o === 'object') {
    if (o._type === 'vitops_accordion' && Array.isArray(o.items))
      for (const it of o.items) if (it.open) ((it.open = false), n++);
    Object.values(o).forEach(close);
  }
};
const list = await api('/content/pages?limit=100');
let failed = 0;
for (const entry of list.items) {
  try {
    const { item, _rev } = await api(
      `/content/pages/${entry.slug ?? entry.data?.slug ?? entry.id}`,
    );
    const before = n;
    close(item.data.layout);
    if (n === before) continue;
    if (!dry) {
      await api(`/content/pages/${item.id}`, {
        method: 'PUT',
        body: JSON.stringify({ data: item.data, _rev }),
      });
      await api(`/content/pages/${item.id}/publish`, { method: 'POST', body: '{}' });
    }
    console.log(`${dry ? 'would close' : 'closed'} ${n - before} in ${item.slug ?? entry.id}`);
  } catch (e) {
    failed++;
    console.error(`FAIL ${entry.slug ?? entry.id}: ${e.message}`);
  }
}
console.log(`${n} items`);
process.exit(failed ? 1 : 0);
