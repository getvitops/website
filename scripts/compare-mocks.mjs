// Screenshots every design mock and its live page at one or more widths, writes one side-by-side image
// per page and width, and a summary table that ranks pages by how far they drift from the mock.
//
//   vp exec node scripts/compare-mocks.mjs [--site=https://…] [--mocks=mockups-responsive/pages]
//                                          [--out=.compare] [--only=about,funding]
//                                          [--widths=1440,768,390] [--scale=0.5]
//
// The default mocks are the responsive export (`mockups-responsive/pages`, gitignored), which resizes with
// the viewport, so tablet and phone widths are real. Point `--mocks=mocks` at the older desktop-only files
// and use `--widths=1440`. Mocks are opened with file://. The site defaults to the dev worker in vitops.json.
// Output goes to `.compare/<name>.<width>.png` (mock left, site right) and `.compare/summary.md`.
// `--scale` overrides the side-by-side scale for every width; the defaults are 0.5 at 1440, 0.75 at 768, 1 at 390.
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from 'playwright';

const flag = (name, fallback) => {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
};

const config = JSON.parse(readFileSync('vitops.json', 'utf8'));
const site = (flag('site') ?? config.site.environments.dev.url).replace(/\/$/, '');
const mockDir = resolve(flag('mocks', 'mockups-responsive/pages'));
const outDir = resolve(flag('out', '.compare'));
const only = flag('only')?.split(',');
const widths = flag('widths', '1440,768,390').split(',').map(Number);
const scaleFor = (w) => Number(flag('scale') ?? { 1440: 0.5, 768: 0.75, 390: 1 }[w] ?? 0.5);

// Mock file name → site path. Anything not listed maps to `/<name>`.
const PATHS = {
  index: '/',
  'managed-it': '/managed-software',
  'ai-where-it-helps': '/ai',
  ai: '/ai',
};
// Mocks with no page on the site (yet), or that are hidden on purpose.
const SKIP = new Set([
  'resources',
  'data-privacy',
  'terms',
  'privacy',
  'cookies',
  'accessibility',
  'backup-security',
]);

const names = (await readdir(mockDir))
  .filter((f) => f.endsWith('.html'))
  .map((f) => f.slice(0, -5))
  .filter((n) => !SKIP.has(n) && (!only || only.includes(n)))
  .sort();

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();

// Scroll to the bottom in steps so lazy images and scroll-triggered content render, then go back up.
async function settle(page) {
  await page.evaluate(async () => {
    const step = 600;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(300);
}

const measure = (page) =>
  page.evaluate(() => ({
    height: document.documentElement.scrollHeight,
    overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
    sections: document.querySelectorAll('section').length,
    headings: document.querySelectorAll('h2').length,
    images: document.querySelectorAll('img, svg').length,
    links: document.querySelectorAll('a').length,
  }));

async function shoot(context, url, file) {
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts?.ready);
  await settle(page);
  const stats = await measure(page);
  await page.screenshot({ path: file, fullPage: true });
  await page.close();
  return stats;
}

const rows = [];
for (const width of widths) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    reducedMotion: 'reduce',
  });
  for (const name of names) {
    const path = PATHS[name] ?? `/${name}`;
    const tag = `${name}.${width}`;
    try {
      const m = await shoot(context, `file://${mockDir}/${name}.html`, `${outDir}/${tag}.mock.png`);
      const s = await shoot(context, `${site}${path}`, `${outDir}/${tag}.site.png`);

      // Side by side, mock left and site right, scaled so a long page fits one image.
      const page = await context.newPage();
      const w = Math.round(width * scaleFor(width));
      await page.setViewportSize({ width: w * 2 + 20, height: 800 });
      const pairFile = `${outDir}/${tag}.pair.html`;
      await writeFile(
        pairFile,
        `<body style="margin:0;background:#f0f;display:flex;gap:20px;align-items:flex-start">
         <img src="${tag}.mock.png" width="${w}"><img src="${tag}.site.png" width="${w}"></body>`,
      );
      await page.goto(`file://${pairFile}`);
      await page.waitForLoadState('load');
      await page.screenshot({ path: `${outDir}/${tag}.png`, fullPage: true });
      await page.close();

      rows.push({ name, width, path, mock: m, site: s, ratio: s.height / m.height });
      console.log(`ok   ${tag}`);
    } catch (error) {
      rows.push({ name, width, path, error: String(error.message).split('\n')[0] });
      console.log(`FAIL ${tag}: ${String(error.message).split('\n')[0]}`);
    }
  }
  await context.close();
}
await browser.close();

// Rank by how far the page height is from the mock (1.00 is the same), then by section count.
const ok = rows
  .filter((r) => !r.error)
  .sort((a, b) => Math.abs(b.ratio - 1) - Math.abs(a.ratio - 1));
const fmt = (r) =>
  `| ${r.name} | ${r.width} | ${r.path} | ${r.mock.height} | ${r.site.height} | ${r.ratio.toFixed(2)} | ${r.mock.sections}/${r.site.sections} | ${r.mock.headings}/${r.site.headings} | ${r.mock.images}/${r.site.images} | ${r.site.overflowX ? 'yes' : ''} |`;
const table = [
  '| mock | width | page | mock height | site height | ratio | sections (mock/site) | h2 (mock/site) | images and icons (mock/site) | site scrolls sideways |',
  '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |',
  ...ok.map(fmt),
  ...rows
    .filter((r) => r.error)
    .map((r) => `| ${r.name} | ${r.width} | ${r.path} | failed: ${r.error} | | | | | | |`),
].join('\n');
await writeFile(`${outDir}/summary.md`, `Site: ${site}\n\n${table}\n`);
console.log(`\n${table}\n\nSide-by-sides: ${outDir}/<name>.<width>.png (mock left, site right)`);
