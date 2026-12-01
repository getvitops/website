import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 390, height: 900 }, reducedMotion: 'reduce' });
await p.goto('http://localhost:4325/pricing', { waitUntil: 'networkidle' });
await p.locator('footer').screenshot({ path: '.compare/foot390.png' });
await b.close();
