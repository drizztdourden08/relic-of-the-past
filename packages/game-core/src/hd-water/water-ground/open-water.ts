/* @layer bridge-wasm @kind logic */
import { ATTRIBUTE_MASK, PALETTE_ROW_MASK, PALETTE_SHIFT } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { LAKE_REACH, OUTDOOR_ROW, WET_ATTRIBUTES } from './water-ground.constants';
import { stepsFrom } from './steps-from';

const openWater = (words: Uint16Array, attributes: Uint8Array, cols: number): Uint8Array => {
  const isWet = (word: number): boolean =>
    WET_ATTRIBUTES.has(attributes[word & ATTRIBUTE_MASK] ?? 0) && ((word >> PALETTE_SHIFT) & PALETTE_ROW_MASK) === OUTDOOR_ROW;
  const wet = Array.from(words, isWet);
  const fromShore = stepsFrom(wet.map((is) => !is), cols);
  const fromMiddle = stepsFrom(fromShore.map((steps) => steps >= LAKE_REACH), cols);
  return Uint8Array.from(fromMiddle, (steps) => Math.max(0, Math.min(1, (LAKE_REACH + 2 - steps) / 4)) * 255);
};

export { openWater };
