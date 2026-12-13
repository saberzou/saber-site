// Keep a static copy for visitors without JS or WebGL. No runtime fetch.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { strict as assert } from 'node:assert';

const read = path => readFileSync(path, 'utf8');
const room = read('index.html');
const field = read('field.html');
const rows = room.match(/<ul id="projects">([\s\S]*?)<\/ul>/)?.[1];
assert(rows?.trim(), 'Missing room projects');
const names = new Set();
for (const [, attrs, name] of rows.matchAll(/<a ([^>]+)><strong>([^<]+)<\/strong>/g)) {
  assert(!names.has(name), 'Duplicate project ' + name);
  names.add(name);
  const icon = attrs.match(/data-icon="([^"]+)"/)?.[1];
  const url = attrs.match(/href="([^"]+)"/)?.[1];
  assert(icon && existsSync(icon), 'Missing icon for ' + name);
  assert(url, 'Missing link for ' + name);
  if (!url.startsWith('https://')) {
    const path = url.replace(/^\//, '');
    assert(existsSync(path.endsWith('/') ? path + 'index.html' : path), 'Missing page for ' + name);
  }
}
assert(names.size && names.size === rows.split('<li>').length - 1, 'Unexpected project markup');
const list = /<ul id="catalog">[\s\S]*?<\/ul>/;
assert(list.test(field), 'Missing flat catalog');
const synced = field.replace(list, () => '<ul id="catalog">' + rows + '</ul>');
if (process.argv.includes('--check')) {
  assert(synced === field, 'Run node scripts/sync-projects.mjs to refresh field.html');
} else if (synced !== field) {
  writeFileSync('field.html', synced);
}
console.log(names.size + ' projects checked');
