import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://localhost:4325/', { waitUntil: 'domcontentloaded' });
console.log(
  await p.evaluate(() => {
    const e = [...document.querySelectorAll('*')].find(
      (x) => x.children.length == 0 && /hrs\/week/.test(x.textContent),
    );
    return e?.parentElement.outerHTML.slice(0, 500);
  }),
);
await b.close();
