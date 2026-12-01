import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://localhost:4325/industries', { waitUntil: 'networkidle' });
console.log(
  await p.evaluate(() => {
    const c = document.querySelector('.callout, [class*=callout]');
    return (
      c.outerHTML.slice(0, 900) +
      '\n' +
      document
        .querySelector('#sec989, .section:nth-of-type(2)')
        ?.querySelector('li.card')
        .outerHTML.slice(0, 1200)
    );
  }),
);
await b.close();
