/* @layer packages @kind logic */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { encodePng } from '@rotp/packs';
import { readDrawing } from '../drawing/read-drawing';
import { say } from '../say/say';
import { UseError } from '../say/use-error';
import { readOptions } from './read-options';

const draw = async (given: readonly string[]): Promise<number> => {
  const { words: [file, ...more], values } = readOptions(given, ['out']);
  const out = values.get('out');
  if (file === undefined || out === undefined || more.length > 0) throw new UseError('Write one drawing and one picture: rotp-mod draw <drawing.txt> --out <picture.png>');
  const text = await readFile(file, 'utf8').catch(() => { throw new UseError(`There is no file ${file}.`); });
  const picture = readDrawing(text);
  const path = resolve(out);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, encodePng(picture));
  say(`Drawn: ${path}`);
  say(`Size: ${picture.width} x ${picture.height} pixels`);
  return 0;
};

export { draw };
