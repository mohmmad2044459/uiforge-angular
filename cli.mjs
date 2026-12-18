#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
const catalog = JSON.parse(readFileSync(new URL('./catalog.json', import.meta.url), 'utf8'));
const [command, value, directory, ...extra] = process.argv.slice(2);
const usage = () => console.log('UIForge Angular\n  uiforge list [search]\n  uiforge show <slug>\n  uiforge add <slug> [directory]');
try {
  if (!command || command === '--help' || command === 'help') usage();
  else if (command === 'list') {
    if (directory || extra.length) throw new Error('Pass at most one search phrase.');
    const query = (value ?? '').toLowerCase();
    for (const item of catalog.filter(x => [x.slug, x.name, x.category, ...(x.tags ?? [])].join(' ').toLowerCase().includes(query))) {
      console.log(item.slug + '\t' + item.category + '\t' + item.name);
    }
  } else if (command === 'show' || command === 'add') {
    if (!value || extra.length || (command === 'show' && directory)) throw new Error('Pass a valid template slug.');
    const item = catalog.find(x => x.slug === value);
    if (!item) throw new Error('Unknown template. Run uiforge list.');
    const name = item.slug + '.component.ts';
    const source = readFileSync(new URL('./templates/' + name, import.meta.url), 'utf8');
    if (command === 'show') process.stdout.write(source);
    else {
      const folder = resolve(directory ?? 'src/app/components');
      mkdirSync(folder, { recursive: true });
      const file = join(folder, name);
      writeFileSync(file, source, { flag: 'wx' });
      console.log('Created ' + file);
    }
  } else throw new Error('Unknown command. Run uiforge --help.');
} catch (error) {
  console.error(error.code === 'EEXIST' ? 'File already exists; it was left unchanged.' : error.message);
  process.exitCode = 1;
}
