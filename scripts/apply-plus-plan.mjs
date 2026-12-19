// Website plans, 2026-12-17: Plus goes to $149 ($124 a month paid yearly), its leads report and
// strategy call merge into a strategy review every 3 months, it gains priority response times and
// an accessibility review on every change, and its edits drop to 4 small edits a month. Essentials'
// first feature becomes "A fast, modern, secure website". The Growth upgrade to Plus is $110.
//
// Edits the LIVE entries (production differs from seed/seed.json). Run AFTER
// scripts/apply-marketing-first.mjs: the pricing plans live in its tabs HTML block.
//
//   vp exec node scripts/apply-plus-plan.mjs --url=https://stage.vitops.ca [--token=...] [--dry-run]
//
// Token: --token, else EMDASH_TOKEN, else the token `emdash login` stored for that URL.
// Idempotent: an edit whose new text is already there is skipped; one whose old text is missing is
// reported as a failure. A page with an unpublished draft is skipped.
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

const li = (s) => `<li class="pricing-card__feature">${s}</li>`;

/** Per page: [old, new] text edits, matched anywhere in the entry (the tabs HTML included). */
const pages = {
  pricing: [
    // Essentials
    [li('A fast, modern website that works well on phones'), li('A fast, modern, secure website')],
    // Plus: price and yearly line
    ['<p class="pricing-card__price">$119<small', '<p class="pricing-card__price">$149<small'],
    ['$99 a month paid yearly', '$124 a month paid yearly'],
    // Plus: features
    [
      [
        'A monthly leads report',
        'A monthly strategy call',
        'A new landing page every 3 months',
        '6 edits a month, done faster',
      ]
        .map(li)
        .join(''),
      [
        'Full strategy review every 3 months',
        'A new landing page every 3 months',
        'Priority response times',
        'Accessibility compliance review on every change',
        '4 small edits a month',
      ]
        .map(li)
        .join(''),
    ],
    // Growth's upgrade to Plus (Packages tab)
    ['Plus website upgrade: $80 /mo more', 'Plus website upgrade: $110 /mo more'],
    [
      'Upgrade the website from Essentials ($39) to Plus ($119) for A/B testing, lead reports and a monthly strategy call.',
      'Upgrade the website from Essentials ($39) to Plus ($149) for A/B testing, a strategy review every 3 months and priority response times.',
    ],
  ],
  websites: [
    [
      '$119 /month\n\nEverything in Essentials, plus A/B testing, server-side conversion tracking, a monthly leads report and strategy call, and 6 edits a month.',
      '$149 /month\n\nEverything in Essentials, plus A/B testing, server-side conversion tracking, a full strategy review every 3 months, priority response times, an accessibility compliance review on every change and 4 small edits a month.',
    ],
  ],
};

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
const has = (node, s) => JSON.stringify(node).includes(JSON.stringify(s).slice(1, -1));
const show = (s) =>
  s
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);

const problems = [];
console.log(`${dry ? 'DRY RUN against' : 'Writing to'} ${url}\n`);
for (const [slug, edits] of Object.entries(pages)) {
  try {
    const { item, _rev } = await api(`/content/pages/${slug}`);
    if (item.draftRevisionId) {
      problems.push(`${slug}: has an unpublished draft; skipped`);
      continue;
    }
    const data = structuredClone(item.data);
    let changed = 0;
    console.log(slug);
    for (const [from, to] of edits) {
      if (has(data, from)) {
        changed += replaceAll(data, from, to);
        console.log(`  → ${show(to)}`);
      } else if (has(data, to)) console.log(`  already: ${show(to)}`);
      else problems.push(`${slug}: text not found: "${show(from)}"`);
    }
    if (dry || !changed) continue;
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
