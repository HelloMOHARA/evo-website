// Checks that every address from the old evo-pm.com lands on a working page.
// Usage: node tools/check-old-urls.mjs http://localhost:3000
// The list is tools/old-urls.txt. Investor addresses are left out until EVO decides
// where the investor area will live.
import { readFileSync } from 'node:fs';

const base = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const urls = readFileSync(new URL('./old-urls.txt', import.meta.url), 'utf8').split('\n').filter(Boolean);
const bad = [];
const chains = [];
let direct = 0;

async function check(path) {
  let url = base + path;
  for (let hops = 0; hops < 6; hops++) {
    const res = await fetch(url, { redirect: 'manual' });
    if (res.status >= 300 && res.status < 400) {
      url = new URL(res.headers.get('location'), url).href;
      if (!url.startsWith(base)) return; // Leaves the site, such as the client login.
      if (hops === 1) chains.push(path);
      continue;
    }
    if (res.status !== 200) bad.push(`${res.status} ${path} -> ${url}`);
    else if (hops === 0) direct++;
    // A link to part of a page only works if that part exists.
    const id = new URL(url).hash.slice(1);
    if (id && !(await res.text()).includes(`id="${id}"`)) bad.push(`missing section #${id}: ${path}`);
    return;
  }
  bad.push(`too many redirects: ${path}`);
}

const queue = [...urls];
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) await check(queue.shift());
}));
console.log(`${urls.length} old addresses: ${direct} unchanged, ${urls.length - direct - bad.length} redirected, ${bad.length} broken.`);
if (chains.length) console.log('More than one redirect:', chains.join(', '));
if (bad.length) {
  console.log(bad.join('\n'));
  process.exit(1);
}
