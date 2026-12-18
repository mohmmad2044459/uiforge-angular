import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
const cli = fileURLToPath(new URL('../cli.mjs', import.meta.url));
const run = (...args) => spawnSync(process.execPath, [cli, ...args], {encoding:'utf8'});
const catalog = JSON.parse(readFileSync(new URL('../catalog.json', import.meta.url), 'utf8'));
test('all catalog entries point to standalone Angular templates', () => {
  assert.equal(catalog.length, new Set(catalog.map(x => x.slug)).size);
  for (const item of catalog) {
    const source = readFileSync(new URL('../templates/' + item.slug + '.component.ts', import.meta.url),'utf8');
    assert.match(source, /standalone: true/);
    assert.match(source, /@Component\(/);
    assert.doesNotMatch(source, /mongodb(?:\+srv)?:\/\/|\/commerce-media\/|\bicenter\b|https?:\/\/(?!www\.w3\.org\/)/i);
  }
});
test('list and show', () => {
  const first = catalog[0];
  assert.match(run('list', first.slug).stdout, new RegExp(first.slug));
  assert.equal(run('show', first.slug).status, 0);
  assert.equal(run('show', '../package').status, 1);
});
test('add writes a file and does not overwrite', () => {
  const folder = mkdtempSync(join(tmpdir(), 'uiforge-test-'));
  try {
    const item = catalog[0];
    assert.equal(run('add',item.slug,folder).status,0);
    const dest = join(folder,item.slug+'.component.ts');
    const original = readFileSync(dest,'utf8');
    assert.equal(run('add',item.slug,folder).status,1);
    assert.equal(readFileSync(dest,'utf8'),original);
  } finally { rmSync(folder,{recursive:true,force:true}); }
});
