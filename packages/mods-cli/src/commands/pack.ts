/* @layer packages @kind logic */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { packMod } from '@rotp/mods';
import { rulesEngine } from '../facts/rules-engine';
import { isFolder } from '../files/is-folder';
import { readFolder } from '../files/read-folder';
import { sayFindings } from '../say/say-findings';
import { UseError } from '../say/use-error';
import { readOptions } from './read-options';
import { say } from '../say/say';

const pack = async (given: readonly string[]): Promise<number> => {
  const { words: [folder, ...more], values } = readOptions(given, ['out']);
  if (folder === undefined || more.length > 0) throw new UseError('Write one folder: rotp-mod pack <folder> [--out <file>]');
  if (!await isFolder(folder)) throw new UseError(`${folder} is a file. rotp-mod pack takes the folder of a mod.`);
  const { findings, packed } = await packMod(await readFolder(folder), {}, { engine: await rulesEngine() });
  const code = sayFindings(findings, false);
  if (packed === null) return code;
  const out = resolve(values.get('out') ?? packed.fileName);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, packed.bytes);
  say(`Packed: ${out}`);
  say(`Size: ${packed.bytes.length} bytes`);
  say(`SHA-256: ${packed.sha256}`);
  return code;
};

export { pack };
