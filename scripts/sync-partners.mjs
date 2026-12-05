// Writes seed/partners.mjs into the "Supported vendors" `vitops_cards` block (class `vt-vendors`) of
// seed/seed.json: one card per vendor, logo on top and the name as the title.
import { readFileSync, writeFileSync } from 'node:fs';
import { partners } from '../seed/partners.mjs';

const path = new URL('../seed/seed.json', import.meta.url);
const seed = JSON.parse(readFileSync(path, 'utf8'));
let hit = 0;
(function walk(x) {
  if (Array.isArray(x)) return x.forEach(walk);
  if (!x || typeof x !== 'object') return;
  if (
    x._type === 'vitops_cards' &&
    String(x.className ?? '')
      .split(' ')
      .includes('vt-vendors')
  ) {
    // The name is the title, so the logo is decorative: empty alt keeps it from being read twice.
    x.cards = partners.map(({ name, image }, i) => ({
      _key: `i${33 + i}`,
      title: name,
      image,
      imageAlt: '',
    }));
    hit++;
  }
  Object.values(x).forEach(walk);
})(seed);
if (!hit) throw new Error('no `vt-vendors` cards block found in seed.json');
writeFileSync(path, JSON.stringify(seed, null, 2) + '\n');
console.log(`synced ${partners.length} vendors into ${hit} block(s)`);
