// Screenshots every design mock and its live page, writes one side-by-side image per page and a
// summary table that ranks pages by how far they drift from the mock.
//
//   vp exec node scripts/compare-mocks.mjs [--site=https://…] [--mocks=mocks] [--out=.compare]
//                                          [--only=about,funding] [--scale=0.5]
//
// Mocks are the HTML files from the design folder, copied to `mocks/` (gitignored). They are opened
// with file://. The site defaults to the dev worker in vitops.json. Output goes to `.compare/`.
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from 'playwright';

const flag = (name, fallback) => {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
};

const config = JSON.parse(readFileSync('vitops.json', 'utf8'));
const site = (flag('site') ?? config.site.environments.dev.url).replace(/\/$/, '');
const mockDir = resolve(flag('mocks', 'mocks'));
const outDir = resolve(flag('out', '.compare'));
const only = flag('only')?.split(',');
const scale = Number(flag('scale', '0.5'));

// Mock file name → site path. Anything not listed maps to `/<name>`.
const PATHS = { index: '/', 'managed-it': '/managed-software' };
// Mocks with no page on the site (yet).
const SKIP = new Set(['resources', 'data-privacy', 'terms', 'privacy', 'cookies', 'accessibility']);

const names = (await readdir(mockDir))
  .filter((f) => f.endsWith('.html'))
  .map((f) => f.slice(0, -5))
  .filter((n) => !SKIP.has(n) && (!only || only.includes(n)))
  .sort();

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: 'reduce',
});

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
    sections: document.querySelectorAll('section').length,
    headings: document.querySelectorAll('h2').length,
    images: document.querySelectorAll('img, svg').length,
    links: document.querySelectorAll('a').length,
  }));

async function shoot(url, file) {
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'load' });
  await settle(page);
  const stats = await measure(page);
  await page.screenshot({ path: file, fullPage: true });
  await page.close();
  return stats;
}

const rows = [];
for (const name of names) {
  const path = PATHS[name] ?? `/${name}`;
  const mockFile = `${outDir}/${name}.mock.png`;
  const siteFile = `${outDir}/${name}.site.png`;
  try {
    const m = await shoot(`file://${mockDir}/${name}.html`, mockFile);
    const s = await shoot(`${site}${path}`, siteFile);

    // Side by side, mock left and site right, scaled down so a long page fits one image.
    const page = await context.newPage();
    const w = Math.round(1440 * scale);
    await page.setViewportSize({ width: w * 2 + 20, height: 800 });
    const pairFile = `${outDir}/${name}.pair.html`;
    await writeFile(
      pairFile,
      `<body style="margin:0;background:#f0f;display:flex;gap:20px;align-items:flex-start">
         <img src="${name}.mock.png" width="${w}"><img src="${name}.site.png" width="${w}"></body>`,
    );
    await page.goto(`file://${pairFile}`);
    await page.waitForLoadState('load');
    await page.screenshot({ path: `${outDir}/${name}.png`, fullPage: true });
    await page.close();

    rows.push({ name, path, mock: m, site: s, ratio: s.height / m.height });
    console.log(`ok   ${name}`);
  } catch (error) {
    rows.push({ name, path, error: String(error.message).split('\n')[0] });
    console.log(`FAIL ${name}: ${String(error.message).split('\n')[0]}`);
  }
}
await browser.close();

// Rank by how far the page height is from the mock (1.00 is the same), then by section count.
const ok = rows
  .filter((r) => !r.error)
  .sort((a, b) => Math.abs(b.ratio - 1) - Math.abs(a.ratio - 1));
const fmt = (r) =>
  `| ${r.name} | ${r.path} | ${r.mock.height} | ${r.site.height} | ${r.ratio.toFixed(2)} | ${r.mock.sections}/${r.site.sections} | ${r.mock.headings}/${r.site.headings} | ${r.mock.images}/${r.site.images} |`;
const table = [
  '| mock | page | mock height | site height | ratio | sections (mock/site) | h2 (mock/site) | images and icons (mock/site) |',
  '| --- | --- | --- | --- | --- | --- | --- | --- |',
  ...ok.map(fmt),
  ...rows
    .filter((r) => r.error)
    .map((r) => `| ${r.name} | ${r.path} | failed: ${r.error} | | | | | |`),
].join('\n');
await writeFile(`${outDir}/summary.md`, `Site: ${site}\n\n${table}\n`);
console.log(`\n${table}\n\nSide-by-sides: ${outDir}/<name>.png (mock left, site right)`);
