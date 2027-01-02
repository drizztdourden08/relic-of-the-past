/* @layer bridge-wasm @kind logic */
import { copyPart } from '../places/copy-part';
import { liveSource } from '../places/live-source';
import { movedWord } from '../places/moved-word';
import { overlap } from '../places/overlap';
import { FIGURE_WORDS, LIGHT_PIXEL, PIXEL, VIEW } from '../places/places.constants';
import type { Rect } from '../places/places.type';
import type { SecondCore } from '../second-core';
import type { Drawing } from './drawing.type';
import { ABOVE } from './land-pictures.constants';
import { shiftNames } from './shift-names';

const drawPart = (core: SecondCore, drawing: Drawing, { drawn, flags }: { drawn: Rect; flags: number }): void => {
  const { rect, room, figures, at } = drawing, part = overlap(drawn, rect);
  core.call('WasmFluidSleepFrame', drawn.x + (drawn.width - VIEW.width) / 2, drawn.y + ABOVE, 1, at, drawn.width * PIXEL, flags);
  if (part === null) return;
  const { pixels, light } = liveSource(core, at, drawn);
  const keep = (from: Uint8Array, to: Uint8Array, unit: number): void => copyPart({ from, fromRect: drawn, to, toAt: 0, toRect: rect, part, unit });
  keep(pixels, room.pixels, PIXEL);
  if (light === null) return;
  drawing.hasLight = true;
  keep(light.mask, room.mask, LIGHT_PIXEL);
  shiftNames(room.mask, { across: rect.width, part: { ...part, x: part.x - rect.x, y: part.y - rect.y }, by: figures.length / FIGURE_WORDS });
  for (let i = 0; i < light.figures.length; i += 1) figures.push(movedWord(light.figures, i, drawn.x - rect.x, drawn.y - rect.y));
  if (light.entries === null) return;
  drawing.hasEntries = true;
  keep(light.entries, room.entries, LIGHT_PIXEL);
};

export { drawPart };
