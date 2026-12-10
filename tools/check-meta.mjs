// Fail the build when an indexable page's <meta name="description"> is outside 120-155 chars, the fleet SEO
// hygiene standard (DESK-773). Guides are also checked at the source (src/lib/guide-schema.ts metaDescription);
// this catches every other page. noindex pages (404, confirm) are skipped.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const MIN = 120, MAX = 155;
const dist = new URL('../dist/', import.meta.url).pathname;
// &amp; last, so an escaped entity such as &amp;lt; is not unescaped twice
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });
const bad = [];
for (const file of walk(dist)) {
  const html = readFileSync(file, 'utf8');
  if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html)) continue;
  const m = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const len = m ? decode(m[1]).length : 0;
  if (len < MIN || len > MAX) bad.push(`${file.slice(dist.length)}: meta description ${len} chars (want ${MIN}-${MAX})`);
}
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log('meta descriptions: all indexable pages 120-155 chars');
