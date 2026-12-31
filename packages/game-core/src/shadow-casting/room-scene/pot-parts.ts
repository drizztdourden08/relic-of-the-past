/* @layer bridge-wasm @kind logic */
import { BODY_PART, GROUND_PART, PLATE_PART, POT_PX } from './figures.constants';
import type { PotKind } from './figures.type';
import { floodFrom } from './flood-from';

const POT_SIZE = { width: POT_PX, height: POT_PX };

const edgeOf = (at: number): number => {
  const x = at % POT_PX, y = Math.floor(at / POT_PX);
  return Math.min(x, y, POT_PX - 1 - x, POT_PX - 1 - y);
};

const potParts = (pixels: Uint8Array, { aroundAt, hasPlate, hasPot }: PotKind): Uint8Array => {
  if (!hasPot) return new Uint8Array(pixels.length).fill(PLATE_PART);
  const around = new Set(aroundAt.map((at) => pixels[at])), rim = Number(hasPlate), all = [...pixels.keys()];
  const reached = floodFrom(all.filter((at) => edgeOf(at) === rim), POT_SIZE, (at) => around.has(pixels[at]));
  const outer = hasPlate ? PLATE_PART : GROUND_PART;
  return Uint8Array.from(all, (at) => (reached.has(at) || edgeOf(at) < rim ? outer : BODY_PART));
};

export { potParts };
