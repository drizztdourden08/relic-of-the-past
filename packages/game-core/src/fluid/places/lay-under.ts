/* @layer bridge-wasm @kind logic */
import { copyPart } from './copy-part';
import { PLANE } from './lay-under.constants';
import type { LayUnder } from './lay-under.type';
import { movedWord } from './moved-word';
import { FIGURE_WORDS, LIGHT_PIXEL, PIXEL } from './places.constants';
import type { TrueCore } from './places.type';
import type { SourceLight } from './shown-source.type';

const layFigures = (core: TrueCore, { figures }: SourceLight, right: number, down: number): number => {
  const count = Math.min(figures.length / FIGURE_WORDS, core.call('WasmFluidLightRoom')), at = core.call('WasmFluidLightPlane', PLANE.figures);
  const bytes = core.bytes(), to = new Int16Array(bytes.buffer, bytes.byteOffset + at, count * FIGURE_WORDS);
  for (let i = 0; i < to.length; i += 1) to[i] = movedWord(figures[i] ?? 0, i, right, down);
  return count;
};

const layUnder = ({ core, source, picture, part, under, isLit }: LayUnder): void => {
  copyPart({ from: source.pixels, fromRect: source.rect, to: core.bytes(), toAt: under, toRect: picture, part, unit: PIXEL });
  const { light } = source;
  if (!isLit || light === null) return;
  const plane = (from: Uint8Array, name: number): void =>
    copyPart({ from, fromRect: source.rect, to: core.bytes(), toAt: core.call('WasmFluidLightPlane', name), toRect: picture, part, unit: LIGHT_PIXEL });
  plane(light.mask, PLANE.mask);
  if (light.entries) plane(light.entries, PLANE.entries);
  const count = layFigures(core, light, source.rect.x - picture.x, source.rect.y - picture.y);
  core.call('WasmFluidLightPlace', part.x - picture.x, part.y - picture.y, part.width, part.height, count);
};

export { layUnder };
