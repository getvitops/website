import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://localhost:4325/dashboard', { waitUntil: 'networkidle' });
console.log(
  await p.evaluate(() => {
    const i = document.querySelector('#who');
    const g = document.querySelector('#get wc-cards');
    return [
      i?.tagName + '.' + i?.className,
      getComputedStyle(document.querySelector('#who .section__inner')).display,
      g.outerHTML.slice(0, 400),
      [...document.querySelectorAll('#get wc-cards *')].slice(0, 3).map((e) => e.className),
    ].join('\n');
  }),
);
await b.close();
