/* @layer bridge-wasm @kind logic */
import { GROUND_PART, PLATE_PART, POT_PART, POT_PX } from './pots.constants';
import type { PotKind } from './pots.type';

const isRim = (at: number): boolean => {
  const x = at % POT_PX, y = Math.floor(at / POT_PX);
  return x === 0 || y === 0 || x === POT_PX - 1 || y === POT_PX - 1;
};

const besideOf = (at: number): number[] =>
  [at % POT_PX > 0 ? at - 1 : -1, at % POT_PX < POT_PX - 1 ? at + 1 : -1, at - POT_PX, at + POT_PX].filter((other) => other >= 0 && other < POT_PX * POT_PX);

const potParts = (pixels: Uint8Array, { aroundAt, hasPlate, hasPot }: PotKind): Uint8Array => {
  if (!hasPot) return new Uint8Array(POT_PX * POT_PX).fill(PLATE_PART);
  const around = new Set(aroundAt.map((at) => pixels[at])), isAround = (at: number): boolean => around.has(pixels[at]);
  const all = [...pixels.keys()], isStart = (at: number): boolean => isAround(at) && (hasPlate ? besideOf(at).some(isRim) : isRim(at));
  const reached = new Set(all.filter(isStart));
  for (const at of reached) for (const other of besideOf(at)) if (isAround(other)) reached.add(other);
  const outer = hasPlate ? PLATE_PART : GROUND_PART;
  return Uint8Array.from(all, (at) => (reached.has(at) || (hasPlate && isRim(at)) ? outer : POT_PART));
};

export { potParts };
