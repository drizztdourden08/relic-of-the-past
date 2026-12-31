/* @layer bridge-wasm @kind logic */
import { TONES_ACROSS } from '../ground-bake';
import { DRY_INK } from '../ground-surfaces';
import type { SurfaceMap } from '../ground-surfaces';
import { PAIRS_PER_ROW, TONES_PER_LAND, TONES_PER_PAIR } from './ground-renderer.constants';
import type { FiveBitColor } from './ground-renderer.type';
import { floorTones } from './floor-tones';
import { groundTones } from './ground-tones';
import { surfaceTones } from './surface-tones';

const placeTones = (palette: Uint16Array, { pairs, growth, floors }: SurfaceMap): Map<number, FiveBitColor> => {
  const tones = new Map<number, FiveBitColor>();
  const add = (from: number, list: readonly FiveBitColor[]): void => list.forEach((tone, at) => tones.set(from + at, tone));
  add(0, groundTones(palette));
  add(TONES_PER_LAND, groundTones(palette, DRY_INK.grass, DRY_INK.edge));
  for (const floor of floors ?? []) add(floor.slot * TONES_PER_LAND, floorTones(palette, floor));
  if (growth) add(TONES_PER_LAND * 2, groundTones(palette, growth.ink, growth.dark));
  for (const [at, pair] of pairs.list.entries()) add((1 + Math.floor(at / PAIRS_PER_ROW)) * TONES_ACROSS + (at % PAIRS_PER_ROW) * TONES_PER_PAIR, surfaceTones(palette, pair));
  return tones;
};

export { placeTones };
