/* @layer packages @kind logic */
import type { RgbaPicture } from '@rotp/packs';
import { UseError } from '../say/use-error';
import { CHANNEL_BYTES, CLEAR, COLOUR_LINE_RE, MIRROR_RE, SOLID } from './drawing.constants';

const colourOf = (hex: string): number[] => [0, 2, 4].map((at) => Number.parseInt(hex.slice(at, at + 2), 16));

const readDrawing = (text: string): RgbaPicture => {
  const lines = text.replaceAll('\r\n', '\n').split('\n').map((line) => line.trimEnd());
  const colours = new Map<string, readonly number[]>();
  const rows: { row: string; line: number }[] = [];
  lines.forEach((row, at) => {
    const [, letter = '', hex = ''] = COLOUR_LINE_RE.exec(row) ?? [];
    const [, back] = MIRROR_RE.exec(row) ?? [];
    if (letter !== '') colours.set(letter, colourOf(hex));
    else if (back !== undefined) rows.push(...rows.slice(-Number(back)).map((one) => ({ row: [...one.row].reverse().join(''), line: at + 1 })));
    else if (row !== '') rows.push({ row, line: at + 1 });
  });
  const width = rows[0]?.row.length ?? 0;
  if (width === 0) throw new UseError('The drawing has no rows. Write one letter for each pixel.');
  const rgba = new Uint8Array(width * rows.length * CHANNEL_BYTES);
  rows.forEach(({ row, line }, y) => {
    if (row.length !== width) throw new UseError(`Line ${line} of the drawing has ${row.length} letters, and the first row has ${width}.`);
    [...row].forEach((letter, x) => {
      if (letter === CLEAR) return;
      const colour = colours.get(letter);
      if (colour === undefined) throw new UseError(`Line ${line} of the drawing has the letter "${letter}", and no line such as "${letter} #a0b0c0" gives its colour.`);
      rgba.set([...colour, SOLID], (y * width + x) * CHANNEL_BYTES);
    });
  });
  return { width, height: rows.length, rgba };
};

export { readDrawing };
