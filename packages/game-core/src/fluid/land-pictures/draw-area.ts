/* @layer bridge-wasm @kind logic */
import type { SecondCore } from '../second-core';
import { copyPart } from '../places/copy-part';
import { liveSource } from '../places/live-source';
import { movedWord } from '../places/moved-word';
import { overlap } from '../places/overlap';
import { FIGURE_WORDS, LIGHT_PIXEL, PIXEL } from '../places/places.constants';
import type { Rect } from '../places/places.type';
import type { ShownSource } from '../places/shown-source.type';
import { ABOVE, BESIDE, DRAWN } from './land-pictures.constants';
import { shiftNames } from './shift-names';

const picturesOver = ({ x, y, width, height }: Rect): readonly Rect[] => {
  const starts = (from: number, size: number, step: number): readonly number[] => Array.from({ length: Math.ceil(size / step) }, (_, i) => from + i * step);
  return starts(y, height, DRAWN.height).flatMap((top) => starts(x, width, DRAWN.width).map((left) => ({ x: left, y: top, width: DRAWN.width, height: DRAWN.height })));
};

const drawArea = (core: SecondCore, rect: Rect, at: number, flags: number): ShownSource => {
  const size = rect.width * rect.height, pixels = new Uint8Array(size * PIXEL), mask = new Uint8Array(size * LIGHT_PIXEL), entries = new Uint8Array(size * LIGHT_PIXEL);
  const figures: number[] = [], found = { light: false, entries: false };

  for (const drawn of picturesOver(rect)) {
    core.call('WasmFluidSleepFrame', drawn.x + BESIDE, drawn.y + ABOVE, 1, at, DRAWN.width * PIXEL, flags);
    const source = liveSource(core, at, drawn), part = overlap(drawn, rect);
    if (part === null) continue;
    const keep = (from: Uint8Array, to: Uint8Array, unit: number): void => copyPart({ from, fromRect: drawn, to, toAt: 0, toRect: rect, part, unit });
    keep(source.pixels, pixels, PIXEL);
    if (source.light === null) continue;
    found.light = true;
    keep(source.light.mask, mask, LIGHT_PIXEL);
    shiftNames(mask, { across: rect.width, part: { ...part, x: part.x - rect.x, y: part.y - rect.y }, by: figures.length / FIGURE_WORDS });
    figures.push(...Array.from(source.light.figures, (word, i) => movedWord(word, i, drawn.x - rect.x, drawn.y - rect.y)));
    if (source.light.entries === null) continue;
    found.entries = true;
    keep(source.light.entries, entries, LIGHT_PIXEL);
  }
  return { rect, pixels, light: found.light ? { mask, entries: found.entries ? entries : null, figures: Int16Array.from(figures) } : null };
};

export { drawArea };
