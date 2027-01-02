/* @layer packages @kind logic */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { encodePng } from '@rotp/packs';
import { enlarged } from '../drawing/enlarged';
import { readDrawing } from '../drawing/read-drawing';
import { say } from '../say/say';
import { UseError } from '../say/use-error';
import { MOST_SCALE } from './draw.constants';
import { readOptions } from './read-options';

const draw = async (given: readonly string[]): Promise<number> => {
  const { words: [file, ...more], values } = readOptions(given, ['out', 'scale']);
  const out = values.get('out');
  if (file === undefined || out === undefined || more.length > 0) throw new UseError('Write one drawing and one picture: rotp-mod draw <drawing.txt> --out <picture.png>');
  const text = await readFile(file, 'utf8').catch(() => { throw new UseError(`There is no file ${file}.`); });
  const scale = Number(values.get('scale') ?? 1);
  if (!Number.isInteger(scale) || scale < 1 || scale > MOST_SCALE) throw new UseError(`Write a whole number from 1 to ${MOST_SCALE} after --scale.`);
  const picture = enlarged(readDrawing(text), scale);
  const path = resolve(out);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, encodePng(picture));
  say(`Drawn: ${path}`);
  say(`Size: ${picture.width} x ${picture.height} pixels`);
  return 0;
};

export { draw };
