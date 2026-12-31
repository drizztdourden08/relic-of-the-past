/* @layer packages @kind logic */
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { RULE_HOOKS } from '@rotp/mod-rules';
import { eventEntryOf } from '../reference/events/event-entry-of';
import type { ExampleMod } from './example-mods.type';

const FILE_RE = /^```[a-z]+ (\S+)\n([\s\S]*?)^```$/gm;
const CODE_RE = /^```js\n([\s\S]*?)^```$/gm;
const PACK_RE = /^Pack: `([^`]+)` from `([^`]+)`$/gm;
const EXPECTED_RE = /^It .+\. Expected: `([^`]+)`\.$/m;

const modsIn = (folder: string, file: string): ExampleMod[] => readFileSync(join(folder, file), 'utf8').replaceAll('\r\n', '\n').split(/^## /m).slice(1).map((part) => ({
  name: part.split('\n', 1)[0] ?? '',
  files: new Map<string, string | Uint8Array>([
    ...[...part.matchAll(FILE_RE)].map(([, path = '', content = '']): [string, string] => [path, content]),
    ...[...part.matchAll(PACK_RE)].map(([, path = '', from = '']): [string, Uint8Array] => [path, readFileSync(join(folder, from))]),
  ]),
  expected: EXPECTED_RE.exec(part)?.slice(1) ?? [],
}));

const ruleMod = (name: string, code: string): ExampleMod => {
  const hooks = RULE_HOOKS.filter((hook) => new RegExp(`^  ${hook}: `, 'm').test(code));
  const manifest = {
    format: 'rotp-mod', formatVersion: 1, id: name, name, author: 'rotp-mod', version: '1.0.0', license: 'MIT', description: '', level: 'boxed', api: '0.1',
    adds: { settings: [{ key: 'fast', label: 'fast', control: { kind: 'switch' }, initial: true, page: 'gameplay' }] },
    rules: 'rules.js', access: [{ kind: 'game.rules', hooks }],
  };
  return { name, files: new Map([['mod.json', JSON.stringify(manifest)], ['rules.js', code]]), expected: [] };
};

const eventMods = (): ExampleMod[] => RULE_HOOKS.map((hook) => ruleMod(`event-${hook}`, eventEntryOf(hook)?.example ?? ''));

const topicMods = (folder: string): ExampleMod[] => globSync('*.md', { cwd: folder }).sort().flatMap((file) =>
  [...readFileSync(join(folder, file), 'utf8').replaceAll('\r\n', '\n').matchAll(CODE_RE)].flatMap(([, code = ''], at) =>
    (code.includes('defineRules(') ? [ruleMod(`topic-${file.replace('.md', '')}-${at + 1}`, code)] : [])));

const exampleMods = (folder: string): ExampleMod[] => [...eventMods(), ...topicMods(join(folder, '../src/guide/topics')), ...modsIn(folder, 'rules.md'), ...modsIn(folder, 'parts.md')];

export { exampleMods };
