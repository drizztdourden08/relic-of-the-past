/* @layer packages @kind logic */
import { mkdir, readdir, readFile } from 'node:fs/promises';
import { basename, resolve } from 'node:path';
import { wholeGuide } from '../guide/whole-guide';
import { drawnPictures } from '../drawing/drawn-pictures';
import { writeFiles } from '../files/write-files';
import type { Kind } from '../kinds/kind.type';
import { kindOf } from '../kinds/kind-of';
import { KIND_ORDER, NEEDS_PACK, PACK_FILE } from '../kinds/kinds.constants';
import { tone } from '../kinds/tone';
import { typesText } from '../reference/types-text';
import { UseError } from '../say/use-error';
import { idFrom } from './id-from';
import type { Options } from './options.type';
import { readOptions } from './read-options';
import { GIT_IGNORE, JS_CONFIG, PACK_PATH_RE } from './new-mod.constants';
import { say } from '../say/say';

const wantedKind = (name: string): Kind => {
  const kind = kindOf(name);
  if (kind === null) throw new UseError(`There is no kind "${name}". Kinds: ${KIND_ORDER.join(', ')}.`);
  return kind;
};

const refuseFull = async (folder: string): Promise<void> => {
  const found = await readdir(folder).catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') return [];
    throw new UseError(`${folder} is not a folder.`);
  });
  if (found.length > 0) throw new UseError(`${folder} has files already. Nothing was written. Name an empty or a new folder.`);
};

const manifestText = (text: string, id: string, { values }: Options): string => {
  const manifest = JSON.parse(text) as Record<string, unknown>;
  const changed = { ...manifest, id, name: values.get('name') ?? id, author: values.get('author') ?? manifest.author, license: values.get('license') ?? manifest.license };
  return `${JSON.stringify(changed, null, 2)}\n`;
};

const givenPack = async (name: string, pack: string): Promise<[path: string, bytes: Uint8Array]> => {
  const path = PACK_FILE[name];
  if (path === undefined) throw new UseError(`The kind "${name}" takes no --pack.`);
  const bytes = await readFile(pack).catch(() => { throw new UseError(`There is no file ${pack}.`); });
  return [path, new Uint8Array(bytes)];
};

const modFiles = async ({ name, files }: Kind, id: string, options: Options): Promise<Map<string, string | Uint8Array>> => {
  const pack = options.values.get('pack');
  if (pack === undefined && NEEDS_PACK.has(name)) throw new UseError(`The kind "${name}" needs a pack from the app. Export it there, then add --pack <file>. See: rotp-mod guide content`);
  const given = pack === undefined ? [] : [await givenPack(name, pack)];
  const made: [string, Uint8Array][] = name === 'music' && pack === undefined ? [[`${PACK_FILE.music ?? ''}/tone.wav`, tone()]] : [];
  return new Map<string, string | Uint8Array>([
    ...[...files].filter(([path]) => pack === undefined || !PACK_PATH_RE.test(path)),
    ['mod.json', manifestText(files.get('mod.json') ?? '{}', id, options)],
    ...drawnPictures(files), ...given, ...made,
  ]);
};

const newMod = async (given: readonly string[]): Promise<number> => {
  const options = readOptions(given, ['from', 'id', 'name', 'author', 'license', 'pack']);
  const [folder] = options.words;
  if (folder === undefined || options.words.length > 1) throw new UseError('Write one folder: rotp-mod new <folder> [--from <kind>]');
  const root = resolve(folder);
  const kind = wantedKind(options.values.get('from') ?? KIND_ORDER[0]);
  const id = idFrom(basename(root), options.values.get('id'));
  await refuseFull(root);
  const files = await modFiles(kind, id, options);
  await mkdir(root, { recursive: true });
  files.set('GUIDE.md', wholeGuide());
  await writeFiles(root, new Map([...files, ['types/rotp-mod.d.ts', typesText()], ['jsconfig.json', JS_CONFIG], ['.gitignore', GIT_IGNORE]]));
  say(`A new mod of the kind "${kind.name}" is in ${root}:`);
  for (const name of files.keys()) say(`  ${name}`);
  say(`Next: rotp-mod check ${folder}`);
  if (!options.values.has('from')) say(`Other kinds with --from: ${KIND_ORDER.slice(1).join(', ')}`);
  return 0;
};

export { newMod };
