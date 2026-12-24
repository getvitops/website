// Business Health Dashboard, 2026-12-17: $200 a month on its own, included free when the monthly
// plan totals over $500 (it was included over $400, with no price of its own).
//
// Edits the LIVE entries of every page (production differs from seed/seed.json). Run after
// scripts/apply-marketing-first.mjs, which moves the pricing add-on cards this edits.
//
//   vp exec node scripts/apply-dashboard-price.mjs --url=https://stage.vitops.ca [--token=...] [--dry-run]
//
// Token: --token, else EMDASH_TOKEN, else the token `emdash login` stored for that URL.
// Idempotent. Any "over $400" left anywhere after the edits is reported as a failure, as is a page
// with an unpublished draft (skipped, so an editor's pending work is never published).
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';

const args = process.argv.slice(2);
const flag = (n) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const url = (flag('url') ?? '').replace(/\/$/, '');
const dry = args.includes('--dry-run');
if (!url) {
  console.error('--url is required');
  process.exit(2);
}
function storedToken() {
  try {
    return JSON.parse(readFileSync(`${homedir()}/.config/emdash/auth.json`, 'utf8'))[url]
      ?.accessToken;
  } catch {
    return undefined;
  }
}
const token = flag('token') ?? process.env.EMDASH_TOKEN ?? storedToken();
if (!token) {
  console.error(`No token for ${url}: pass --token, set EMDASH_TOKEN, or run emdash login.`);
  process.exit(2);
}
const headers = {
  'content-type': 'application/json',
  'x-emdash-request': '1',
  authorization: `Bearer ${token}`,
};
const api = async (path, init) => {
  const r = await fetch(`${url}/_emdash/api${path}`, { ...init, headers });
  const j = await r.json();
  if (!r.ok) throw new Error(`${path}: ${j?.error?.message ?? r.status}`);
  return j.data;
};

const OLD = 'included when your monthly plan totals over $400';
const NEW = 'included free when your monthly plan totals over $500';
const PRICED = `$200 a month, or ${NEW}`;
// Most specific first: each [old, new] is replaced wherever it appears, on any page.
const edits = [
  [
    'Sample data shown. Included when your monthly plan totals over $400.',
    `Sample data shown. ${PRICED[0].toUpperCase()}${PRICED.slice(1)}.`,
  ],
  [`The dashboard is ${OLD}`, `The dashboard is ${PRICED}`],
  [`inside it is ${OLD}`, `inside it is ${PRICED}`],
  [`, ${OLD}`, `, ${PRICED}`],
  // The pricing page's add-on card: its tag now carries the price, so the text only says when it's free.
  [
    'Included when your monthly plan totals over $400.',
    'Included free when your monthly plan totals over $500.',
  ],
];

function replaceAll(node, from, to) {
  let n = 0;
  const visit = (v) => {
    if (!v || typeof v !== 'object') return;
    for (const k of Object.keys(v)) {
      if (typeof v[k] === 'string' && v[k].includes(from)) {
        v[k] = v[k].split(from).join(to);
        n++;
      } else visit(v[k]);
    }
  };
  visit(node);
  return n;
}

/** The pricing add-on card for the dashboard: its price tag was "Included". */
function dashboardCardTag(data) {
  let n = 0;
  const visit = (v) => {
    if (!v || typeof v !== 'object') return;
    if (v._type === 'vitops_cards') {
      for (const c of v.cards ?? [])
        if (c.title === 'Business Health Dashboard' && c.tags === 'Included') {
          c.tags = '$200 /mo';
          n++;
        }
    }
    Object.values(v).forEach(visit);
  };
  visit(data);
  return n;
}

const problems = [];
console.log(`${dry ? 'DRY RUN against' : 'Writing to'} ${url}\n`);
let cursor;
const slugs = [];
do {
  const d = await api(`/content/pages?limit=100${cursor ? `&cursor=${cursor}` : ''}`);
  slugs.push(...d.items.map((i) => i.slug));
  cursor = d.nextCursor;
} while (cursor);

for (const slug of slugs) {
  try {
    const { item, _rev } = await api(`/content/pages/${slug}`);
    const data = structuredClone(item.data);
    const log = [];
    let changed = 0;
    for (const [from, to] of edits) {
      const n = replaceAll(data, from, to);
      if (n) log.push(`  ${n}× "${to.slice(0, 90)}"`);
      changed += n;
    }
    const tags = dashboardCardTag(data);
    if (tags) log.push(`  ${tags}× dashboard card tag "Included" → "$200 /mo"`);
    changed += tags;
    if (JSON.stringify(data).includes('over $400'))
      problems.push(`${slug}: "over $400" still present`);
    if (!changed) continue;
    console.log(slug);
    for (const l of log) console.log(l);
    if (item.draftRevisionId) {
      problems.push(`${slug}: has an unpublished draft; skipped`);
      continue;
    }
    if (dry) continue;
    await api(`/content/pages/${item.id}`, { method: 'PUT', body: JSON.stringify({ data, _rev }) });
    await api(`/content/pages/${item.id}/publish`, { method: 'POST', body: '{}' });
    console.log('  written and published');
  } catch (e) {
    problems.push(`${slug}: ${e.message}`);
  }
}
if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}
console.log('\nDone.');
