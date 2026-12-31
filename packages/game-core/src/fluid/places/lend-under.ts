/* @layer bridge-wasm @kind logic */
import { copyPart } from './copy-part';
import { overlap } from './overlap';
import { MOST_PICTURE_BYTES, PIXEL } from './places.constants';
import type { Cover, Rect, TrueCore } from './places.type';

const lendUnder = (core: TrueCore, { sleeper, x, y, from }: Cover, picture: Rect): void => {
  if (from.width !== picture.width || from.height !== picture.height) return;
  const { core: second, pixels } = sleeper, size = picture.width * picture.height * PIXEL, toAt = pixels + MOST_PICTURE_BYTES;
  const at = core.call('WasmFluidUnder', picture.width, picture.height), memory = second.bytes(), seen = { ...picture, x: picture.x - x, y: picture.y - y }, part = overlap(from, seen);
  memory.fill(0, toAt, toAt + size);
  if (part) copyPart({ from: memory.subarray(at, at + size), fromRect: from, to: memory, toAt, toRect: seen, part, unit: PIXEL });
  second.call('WasmFluidSleepUnder', toAt);
};

export { lendUnder };
