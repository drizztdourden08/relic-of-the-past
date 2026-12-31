/* @layer bridge-wasm @kind logic */
import { BODY_PART, GROUND_PART, PLATE_PART } from './figures.constants';
import type { PartSize } from './figures.type';
import { floodFrom } from './flood-from';
import { plateLook } from './plate-look';

const statueParts = (pixels: Uint8Array, size: PartSize): Uint8Array => {
  const { width, height } = size, { hasPlate, around } = plateLook(pixels, size), rim = Number(hasPlate), last = height - 1 - rim;
  const isInside = (at: number): boolean => {
    const x = at % width, y = Math.floor(at / width);
    return x >= rim && y >= rim && x < width - rim && y <= last;
  };
  const isStart = (at: number): boolean => Math.floor(at / width) === last || at === rim * width + rim || at === rim * width + width - 1 - rim;
  const all = [...pixels.keys()], reached = floodFrom(all.filter(isStart), size, (at) => isInside(at) && around.has(pixels[at] ?? 0));
  const parts = new Uint8Array(pixels.length).fill(hasPlate ? PLATE_PART : GROUND_PART);
  for (let row = 0; row < pixels.length; row += width) {
    const body = all.slice(row, row + width).filter((at) => isInside(at) && !reached.has(at)), [first = 0] = body;
    if (hasPlate) parts.fill(BODY_PART, first, (body.at(-1) ?? first - 1) + 1);
    else for (const at of body) parts[at] = BODY_PART;
  }
  return parts;
};

export { statueParts };
