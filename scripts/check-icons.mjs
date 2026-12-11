// Verifies every Material Symbols icon referenced in src/ is listed in src/data/icons.ts
// (the Google Fonts request is subset to that list, so a missing name would render as text).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../src/', import.meta.url).pathname;
const listed = new Set([...readFileSync(join(root, 'data/icons.ts'), 'utf8').matchAll(/'([a-z0-9_]+)'/g)].map((m) => m[1]));

const files = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(astro|ts)$/.test(f) && !p.endsWith('icons.ts')) files.push(p);
  }
})(root);

const used = new Map();
const patterns = [/<Icon\s+name="([a-z0-9_]+)"/g, /\bicon:\s*'([a-z0-9_]+)'/g, /badgeIcon="([a-z0-9_]+)"/g, /\?\?\s*'([a-z0-9_]+)'/g];
for (const f of files) {
  const src = readFileSync(f, 'utf8');
  for (const re of patterns) for (const m of src.matchAll(re)) used.set(m[1], f.replace(root, 'src/'));
}
const missing = [...used.keys()].filter((n) => !listed.has(n));
const unused = [...listed].filter((n) => !used.has(n));
if (unused.length) console.log('Listed but unused (safe to remove):', unused.join(', '));
if (missing.length) {
  console.error('Missing from src/data/icons.ts:', missing.map((m) => `${m} (${used.get(m)})`).join(', '));
  process.exit(1);
}
console.log(`OK — ${used.size} icons used, all listed.`);
