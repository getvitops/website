// List digital marketing before managed software wherever a page names both, and rebuild /pricing
// as tabs (Packages, Websites, Software) with the marketing services below them as add-ons.
//
// Content lives in each site's database, not the seed, and production's copy differs from
// seed/seed.json, so this script edits the LIVE entries in place: it reads each page, changes only
// the blocks and strings named below, then writes and publishes. Run it on stage first, then on
// production after the code deploy (AGENTS.md, "Branch model").
//
//   vp exec node scripts/apply-marketing-first.mjs --url=https://stage.vitops.ca [--token=...] [--dry-run]
//
// Token: --token, else EMDASH_TOKEN, else the token `emdash login` stored for that URL
// (~/.config/emdash/auth.json; run `vp exec emdash whoami --url=<url>` first to refresh it).
//
// Idempotent: an edit whose new text is already there is skipped, and /pricing is left alone once
// it holds the tabs. An edit whose old text is missing is reported as a failure, never guessed.
// A page with an unpublished draft is skipped, so an editor's pending work is never published.
//
// The pricing tabs are one HTML block. `vitops_tabs` panels hold text only and a Portable Text
// block cannot contain blocks, so the plan cards are written as the markup the Pricing block
// renders (@getvitops/astro Pricing.astro), from the live plan fields. See DEV-HANDOFF.md.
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
    const auth = JSON.parse(readFileSync(`${homedir()}/.config/emdash/auth.json`, 'utf8'));
    return auth[url]?.accessToken;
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

// ── Text edits: the same words, marketing first ─────────────────────────────────────────────────
const swapLines = (s) => {
  const [a, b, ...rest] = s.split('\n');
  return [b, a, ...rest].join('\n');
};
// Industry cards: line 1 is the software bullet, line 2 the marketing one, line 3 the tools.
// The dot colours follow position (src/site.css), so the code deploy swaps them too.
const industryChecklists = [
  'Patient software and access by role\nOnline booking and Google reviews\nTools: Jane, OSCAR, Dentrix, ClearDent',
  'Jobs, quotes and seasonal crews\nGoogle profile, Local Services Ads, reviews\nTools: Jobber, Housecall Pro, CompanyCam',
  'File access, proposals and billing\nWebsite, search and LinkedIn\nTools: Clio, Ignition, Karbon, QuickBooks',
  'CRM, e-signatures and advisor accounts\nReviews and client newsletters\nTools: Zoho CRM, HubSpot, DocuSign',
  'Fast onboarding and offboarding\nSocial media and Google profile\nTools: Follow Up Boss, Lone Wolf, Buildium',
  'Non-profit licences and volunteer accounts\nDonor newsletters and social media\nTools: Microsoft 365, Google Workspace, Zeffy, CanadaHelps',
  'Booking, payments and staff accounts\nInstagram, reviews and email\nTools: Mindbody, Jane, Square',
  'Shop software, estimates and payments\nGoogle profile and review requests\nTools: Tekmetric, Shopmonkey, Mitchell 1, Protractor',
];

/** Per page: SEO edits and text edits ([old, new]); `structure` reorders blocks. */
const pages = {
  home: {
    seo: {
      title: [
        'Software and Marketing for Small Business in Ottawa',
        'Marketing and Software for Small Business in Ottawa',
      ],
      description: [
        'We manage the cloud software your business runs on and handle your digital marketing.',
        'We handle your digital marketing and manage the cloud software your business runs on.',
      ],
    },
    text: [
      ['can’t afford to hire for IT and marketing.', 'can’t afford to hire for marketing and IT.'],
      ['A full-time IT or marketing person', 'A full-time marketing or IT person'],
      [
        'Security gaps grow, you pay for software you don’t use, and competitors show up ahead of you in search.',
        'Competitors show up ahead of you in search, security gaps grow, and you pay for software you don’t use.',
      ],
      [
        'You didn’t start a business to manage software or post on Instagram.',
        'You didn’t start a business to post on Instagram or manage software.',
      ],
      ['Software and marketing from one team.', 'Marketing and software from one team.'],
      [
        'We look at your software, website and marketing',
        'We look at your website, marketing and software',
      ],
    ],
    structure: homeStructure,
  },
  about: {
    seo: {
      title: [
        'About Our Ottawa Software and Marketing Team',
        'About Our Ottawa Marketing and Software Team',
      ],
      description: [
        'We manage business software and marketing for',
        'We manage marketing and business software for',
      ],
    },
    text: [
      [
        'they lead the software and the marketing work.',
        'they lead the marketing and the software work.',
      ],
      ['outgrown doing IT and marketing themselves', 'outgrown doing marketing and IT themselves'],
    ],
  },
  contact: {
    seo: {
      title: [
        'Contact Us: Ottawa Software and Marketing',
        'Contact Us: Ottawa Marketing and Software',
      ],
      description: [
        'Software and marketing for small businesses',
        'Marketing and software for small businesses',
      ],
    },
    text: [
      [
        'Managed software\nDigital Marketing\nBoth\nNot sure yet',
        'Digital Marketing\nManaged software\nBoth\nNot sure yet',
      ],
    ],
  },
  industries: {
    text: [
      [
        'Green dots are software, amber dots are marketing.',
        'Amber dots are marketing, green dots are software.',
      ],
      [
        'too small to hire for IT and marketing separately',
        'too small to hire for marketing and IT separately',
      ],
      ...industryChecklists.map((s) => [s, swapLines(s)]),
    ],
  },
  estimate: {
    seo: {
      title: ['Cost Estimator: Software and Marketing', 'Cost Estimator: Marketing and Software'],
      description: [
        'for software management, websites and digital marketing.',
        'for digital marketing, websites and software management.',
      ],
    },
    text: [
      [
        'build your own mix of software and marketing',
        'build your own mix of marketing and software',
      ],
    ],
  },
  dashboard: {
    text: [
      [
        'With Managed software or Digital Marketing, your dashboard',
        'With Digital Marketing or Managed software, your dashboard',
      ],
    ],
  },
  pricing: {
    seo: {
      description: [
        'pricing for software management, websites and digital marketing.',
        'pricing for digital marketing, websites and software management.',
      ],
    },
    structure: pricingStructure,
  },
};

const widgets = {
  'form-dashboard': [
    [
      'Managed software\nDigital marketing\nBoth\nNot sure yet',
      'Digital marketing\nManaged software\nBoth\nNot sure yet',
    ],
  ],
  'form-general': [
    [
      'Managed software\nMarketing\nBoth\nNot sure yet',
      'Marketing\nManaged software\nBoth\nNot sure yet',
    ],
  ],
  'form-pricing': [
    [
      'Managed software\nDigital Marketing\nA package\nNot sure yet',
      'Digital Marketing\nManaged software\nA package\nNot sure yet',
    ],
  ],
};

// Each menu's top-level items in the new order, by label (children move with their parent).
const menus = {
  primary: {
    parent: 'Services',
    order: ['Digital Marketing', 'Managed software', 'Business Health Dashboard'],
  },
  'footer-sitemap': { parent: null, order: ['Digital Marketing', 'Managed software', 'Company'] },
};

// ── Helpers ─────────────────────────────────────────────────────────────────────────────────────
/** Replace `from` with `to` in every string under `node`; returns how many strings changed. */
function replaceAll(node, from, to) {
  let n = 0;
  const visit = (v) => {
    if (Array.isArray(v)) {
      v.forEach((x, i) => {
        if (typeof x === 'string' && x.includes(from)) {
          v[i] = x.split(from).join(to);
          n++;
        } else visit(x);
      });
    } else if (v && typeof v === 'object') {
      for (const [k, x] of Object.entries(v)) {
        if (typeof x === 'string' && x.includes(from)) {
          v[k] = x.split(from).join(to);
          n++;
        } else visit(x);
      }
    }
  };
  visit(node);
  return n;
}
const contains = (node, s) => JSON.stringify(node).includes(JSON.stringify(s).slice(1, -1));

/** Apply [old, new] edits to `node`. Returns { changed, problems, log }. */
function applyText(node, edits, label) {
  const log = [];
  const problems = [];
  let changed = 0;
  for (const [from, to] of edits) {
    const show = from.replace(/\n/g, ' / ').slice(0, 70);
    if (contains(node, from)) {
      const n = replaceAll(node, from, to);
      changed += n;
      log.push(`  ${label}: "${show}" → new order (${n}×)`);
    } else if (contains(node, to)) {
      log.push(`  ${label}: "${show}" already done`);
    } else problems.push(`${label}: text not found: "${show}"`);
  }
  return { changed, problems, log };
}

const textOf = (block) => (block?.children ?? []).map((c) => c.text).join('');
const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
const key = (s) => `mf-${s}`;

// ── Home: hero heading words, hero doors and the two pillar cards ──────────────────────────────
function homeStructure(layout, log) {
  let changed = 0;
  const hero = layout.find((b) => b._type === 'vt_hero');
  if (!hero) throw new Error('home: no vt_hero block');
  const line = hero.heading?.[0];
  const spans = line?.children ?? [];
  const sw = spans.findIndex((s) => s.text === 'software');
  const mk = spans.findIndex((s) => s.text === 'marketing');
  if (sw < 0 || mk < 0) throw new Error('home: hero heading has no "software"/"marketing" words');
  if (sw < mk) {
    [spans[sw], spans[mk]] = [spans[mk], spans[sw]]; // the em/strong marks (colours) travel with the words
    changed++;
    log.push('  hero heading: "We run your marketing and your software."');
  } else log.push('  hero heading: already marketing first');

  const doors = hero.doors ?? [];
  const di = doors.findIndex((d) => d.eyebrow === 'Marketing');
  if (di < 0) throw new Error('home: no "Marketing" hero door');
  if (di > 0) {
    doors.unshift(...doors.splice(di, 1));
    changed++;
    log.push('  hero cards: Marketing first');
  } else log.push('  hero cards: already Marketing first');

  let pillars;
  for (const s of layout)
    for (const b of s.body ?? []) if (/\bvt-pillars\b/.test(b.className ?? '')) pillars = b;
  if (!pillars) throw new Error('home: no vt-pillars cards');
  const pi = pillars.cards.findIndex((c) => c.tags === 'Marketing');
  if (pi < 0) throw new Error('home: no "Marketing" pillar card');
  if (pi > 0) {
    pillars.cards.unshift(...pillars.cards.splice(pi, 1));
    changed++;
    log.push('  "What we do" cards: Marketing first');
  } else log.push('  "What we do" cards: already Marketing first');
  return { layout, changed };
}

// ── Pricing: tabs + add-ons ────────────────────────────────────────────────────────────────────
function planCards(block, extraClass = '') {
  const plans = (block.plans ?? []).filter((p) => p.name || p.price);
  const level = Number(block.level) || 3;
  const cols = Math.min(4, Math.max(1, plans.length));
  // The live block's own classes, less the scroll entrance: a hidden tab panel has nothing to reveal.
  const cls = (block.className ?? '')
    .split(/\s+/)
    .filter((c) => c && !['fade-in', 'slide-up', 'animate-view'].includes(c))
    .concat(extraClass ? [extraClass] : []);
  const cards = plans.map((p) => {
    const featured = p.featured === true;
    const features = String(p.features ?? '')
      .split('\n')
      .map((f) => f.trim())
      .filter(Boolean);
    const h = `h${level}`;
    return [
      `<li class="pricing-card${featured ? ' pricing-card--featured' : ''}">`,
      '<div class="pricing-card__header">',
      p.badge
        ? `<p class="pricing-card__badge"><span class="badge">${esc(p.badge)}</span></p>`
        : '',
      p.name
        ? `<${h} class="font-title">${esc(p.name)}${featured && !p.badge ? '<span class="sr-only"> (recommended)</span>' : ''}</${h}>`
        : '',
      p.note ? `<p class="pricing-card__note font-caption">${esc(p.note)}</p>` : '',
      '</div>',
      `<p class="pricing-card__price">${esc(p.price)}`,
      p.period ? `<small class="font-caption"> ${esc(p.period)}</small>` : '',
      p.yearly ? `<small class="pricing-card__yearly font-caption">${esc(p.yearly)}</small>` : '',
      '</p>',
      '<ul class="pricing-card__features" role="list">',
      ...features.map((f) => `<li class="pricing-card__feature">${esc(f)}</li>`),
      '</ul>',
      '<div class="pricing-card__cta">',
      p.ctaLabel && p.ctaHref
        ? `<a class="${featured ? 'cta' : 'btn'}" href="${esc(p.ctaHref)}">${esc(p.ctaLabel)}<span class="sr-only"> — ${esc(p.name)}</span></a>`
        : '',
      '</div>',
      '</li>',
    ].join('');
  });
  return [
    `<ul class="${['pricing-grid', ...cls].join(' ')}" style="--pricing-columns: ${cols}; --pricing-card-rows: 4" role="list">`,
    ...cards,
    '</ul>',
  ].join('\n');
}

/** A Portable Text paragraph as HTML (plain spans and links only, which is all these notes use). */
function paragraph(block) {
  const defs = Object.fromEntries((block.markDefs ?? []).map((d) => [d._key, d]));
  const html = (block.children ?? [])
    .map((c) => {
      const link = (c.marks ?? []).map((m) => defs[m]).find((d) => d?._type === 'link');
      return link ? `<a href="${esc(link.href)}">${esc(c.text)}</a>` : esc(c.text);
    })
    .join('');
  return `<p>${html}</p>`;
}

function callout(block, level = 3) {
  const cls = (block.className ?? '')
    .split(/\s+/)
    .filter((c) => c && !['fade-in', 'slide-up', 'animate-view'].includes(c));
  return [
    `<div class="${['callout', 'tone', ...cls].join(' ')}">`,
    `<div class="callout__body"><h${level} class="callout__title font-title">${esc(block.heading)}</h${level}>`,
    block.body ? `<p class="callout__text">${esc(block.body)}</p>` : '',
    '</div>',
    block.primaryLabel && block.primaryHref
      ? `<p class="callout__actions cluster"><a class="cta" href="${esc(block.primaryHref)}">${esc(block.primaryLabel)}</a></p>`
      : '',
    '</div>',
  ].join('');
}

const panel = (id, label, parts) =>
  [
    `<section id="${id}" class="rhythm">`,
    `<h2>${esc(label)}</h2>`,
    ...parts.filter(Boolean),
    '</section>',
  ].join('\n');

function pricingStructure(layout, log) {
  const hero = layout.find((s) => s.anchor === 'top');
  if (!hero) throw new Error('pricing: no #top section');
  if ((hero.body ?? []).some((b) => b._type === 'htmlBlock' && /<wc-tabs/.test(b.html ?? ''))) {
    log.push('  tabs: already built');
    return { layout, changed: 0 };
  }
  const need = (v, what) => {
    if (!v) throw new Error(`pricing: ${what} not found`);
    return v;
  };
  const software = need(
    layout.find((s) => s.anchor === 'software'),
    '#software section',
  );
  const marketing = need(
    layout.find((s) => s.anchor === 'marketing'),
    '#marketing section',
  );
  const packages = need(
    layout.find((s) => s.anchor === 'packages'),
    '#packages section',
  );
  const webplans = need(
    layout.find((s) =>
      (s.body ?? []).some((b) => b.style === 'h3' && textOf(b) === 'Website plans'),
    ),
    '"Website plans" section',
  );
  const first = (s, pred, what) => need((s.body ?? []).find(pred), what);
  const isPricing = (b) => b._type === 'vitops_pricing';
  const isPara = (re) => (b) => b._type === 'block' && b.style === 'normal' && re.test(textOf(b));
  const isCallout = (h) => (b) => b._type === 'vitops_callout' && b.heading === h;

  const pkgPlans = first(packages, isPricing, 'Packages plans');
  const upgrade = first(
    packages,
    (b) => b._type === 'vitops_callout' && String(b.heading).startsWith('Plus website upgrade'),
    'Plus upgrade callout',
  );
  const webPlans = first(webplans, isPricing, 'Website plans');
  const webLead = first(
    webplans,
    isPara(/^Most businesses only need Essentials/),
    'Website plans lead',
  );
  const webNote = first(
    webplans,
    isPara(/^Both plans have a \$500 setup fee/),
    'Website plans note',
  );
  const swPlans = first(software, isPricing, 'Managed software plan');
  const swNote = first(software, isPara(/^We don’t resell software/), '"We don’t resell" note');
  const estimate = first(software, isCallout('Estimate your monthly cost'), 'estimator callout');

  const html = [
    '<wc-tabs class="tabs" hash="">',
    panel('packages', 'Packages', [
      `<p>${esc(packages.sub)}</p>`,
      planCards(pkgPlans),
      callout(upgrade),
    ]),
    panel('websites', 'Websites', [paragraph(webLead), planCards(webPlans), paragraph(webNote)]),
    panel('software', 'Software', [
      `<p>${esc(software.sub)}</p>`,
      planCards(swPlans),
      paragraph(swNote),
    ]),
    '</wc-tabs>',
  ].join('\n');

  // Hero: the jump links give way to the tabs, then the one estimator callout.
  estimate.body =
    'Add up a package, marketing services, add-ons or Managed software, and see your monthly total and setup fees.';
  hero.body = [{ _type: 'htmlBlock', _key: key('tabs'), html }, estimate];

  // Add-ons: the marketing services, under the tabs. Keeps the #marketing anchor (site CSS uses it).
  marketing.kicker = 'Add-on services';
  marketing.body = (marketing.body ?? []).filter(
    (b) => !(b.style === 'h3' && textOf(b) === 'Marketing services'),
  );
  for (const b of marketing.body) if (b._type === 'vitops_cards') b.level = '3';

  const gone = new Set([software, webplans, packages]);
  const rest = layout.filter((s) => s !== hero && s !== marketing && !gone.has(s));
  const next = [hero, marketing, ...rest];
  log.push('  tabs: Packages · Websites · Software (one HTML block in the hero)');
  log.push('  estimator callout: the two merge into one, after the tabs');
  log.push('  add-ons: "Add-on services" section after the tabs');
  log.push(`  sections: ${layout.map((s) => s.anchor || s._key).join(', ')}`);
  log.push(`        →   ${next.map((s) => s.anchor || s._key).join(', ')}`);
  return { layout: next, changed: 1 };
}

// ── Run ─────────────────────────────────────────────────────────────────────────────────────────
const problems = [];
console.log(`${dry ? 'DRY RUN against' : 'Writing to'} ${url}\n`);

for (const [slug, spec] of Object.entries(pages)) {
  try {
    const { item, _rev } = await api(`/content/pages/${slug}`);
    if (item.draftRevisionId) {
      problems.push(`${slug}: has an unpublished draft; skipped so it isn't published by accident`);
      continue;
    }
    const data = structuredClone(item.data);
    const seo = { ...item.seo };
    const log = [];
    let changed = 0;
    if (spec.structure) {
      const r = spec.structure(data.layout, log);
      data.layout = r.layout;
      changed += r.changed;
    }
    if (spec.text) {
      const r = applyText(data, spec.text, 'text');
      changed += r.changed;
      log.push(...r.log);
      problems.push(...r.problems.map((p) => `${slug} ${p}`));
    }
    let seoChanged = false;
    for (const [field, [from, to]] of Object.entries(spec.seo ?? {})) {
      const v = seo[field] ?? '';
      if (v.includes(from)) {
        seo[field] = v.split(from).join(to);
        seoChanged = true;
        log.push(`  seo.${field}: "${seo[field]}"`);
      } else if (v.includes(to)) log.push(`  seo.${field}: already done`);
      else problems.push(`${slug} seo.${field}: text not found: "${from}"`);
    }
    console.log(`${slug}${changed || seoChanged ? '' : ' (nothing to change)'}`);
    for (const l of log) console.log(l);
    if (dry || (!changed && !seoChanged)) continue;
    const body = { _rev };
    if (changed) body.data = data;
    if (seoChanged)
      body.seo = {
        ...(seo.title ? { title: seo.title } : {}),
        ...(seo.description ? { description: seo.description } : {}),
      };
    await api(`/content/pages/${item.id}`, { method: 'PUT', body: JSON.stringify(body) });
    await api(`/content/pages/${item.id}/publish`, { method: 'POST', body: '{}' });
    console.log('  written and published');
  } catch (e) {
    problems.push(`${slug}: ${e.message}`);
  }
}

try {
  const areas = (await api('/widget-areas')).items;
  for (const [name, edits] of Object.entries(widgets)) {
    const area = areas.find((a) => a.name === name);
    if (!area) {
      problems.push(`widget area ${name}: not found`);
      continue;
    }
    for (const w of area.widgets) {
      const content = structuredClone(w.content);
      const r = applyText(content, edits, `${name} options`);
      console.log(`widget ${name}`);
      for (const l of r.log) console.log(l);
      problems.push(...r.problems.map((p) => `widget ${p}`));
      if (dry || !r.changed) continue;
      await api(`/widget-areas/${name}/widgets/${w.id}`, {
        method: 'PUT',
        body: JSON.stringify({ content }),
      });
      console.log('  written');
    }
  }
} catch (e) {
  problems.push(`widgets: ${e.message}`);
}

for (const [name, { parent, order }] of Object.entries(menus)) {
  try {
    const { items } = await api(`/menus/${name}`);
    const parentId =
      parent === null ? null : items.find((i) => i.label === parent && !i.parentId)?.id;
    if (parent !== null && !parentId) throw new Error(`no top-level "${parent}" item`);
    const level = items
      .filter((i) => (i.parentId ?? null) === parentId)
      .sort((a, b) => a.sortOrder - b.sortOrder);
    const want = order.map((label) => {
      const it = level.find((i) => i.label === label);
      if (!it) throw new Error(`no "${label}" item`);
      return it;
    });
    const others = level.filter((i) => !want.includes(i));
    const target = [...want, ...others];
    const already = level.every((it, i) => it === target[i]);
    console.log(
      `menu ${name}: ${already ? 'already ' : ''}${target.map((i) => i.label).join(', ')}`,
    );
    if (already || dry) continue;
    // Footer columns: sort orders are global across the menu (parents and children interleave), so
    // renumber the whole menu in tree order. The primary menu's Services children just take 0..n.
    let updates;
    if (parentId === null) {
      const kids = (id) =>
        items.filter((i) => i.parentId === id).sort((a, b) => a.sortOrder - b.sortOrder);
      const flat = target.flatMap((top) => [top, ...kids(top.id)]);
      updates = flat.map((it, i) => ({ id: it.id, parentId: it.parentId ?? null, sortOrder: i }));
    } else updates = target.map((it, i) => ({ id: it.id, parentId, sortOrder: i }));
    await api(`/menus/${name}/reorder`, {
      method: 'POST',
      body: JSON.stringify({ items: updates }),
    });
    console.log('  written');
  } catch (e) {
    problems.push(`menu ${name}: ${e.message}`);
  }
}

if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}
console.log('\nDone.');
