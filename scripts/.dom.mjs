import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
await p.goto('http://localhost:4325/privacy', { waitUntil: 'networkidle' });
await p.screenshot({ path: '.compare/lg.png', clip: { x: 0, y: 0, width: 1440, height: 1300 } });
await b.close();
