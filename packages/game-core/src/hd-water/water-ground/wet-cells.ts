/* @layer bridge-wasm @kind logic */
import { ATTRIBUTE_MASK, PALETTE_ROW_MASK, PALETTE_SHIFT } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { WATER_ROW, WET_ATTRIBUTES } from './water-ground.constants';

const wetCells = (words: Uint16Array, attributes: Uint8Array): boolean[] => Array.from(words, (word) =>
  WET_ATTRIBUTES.has(attributes[word & ATTRIBUTE_MASK] ?? 0) && ((word >> PALETTE_SHIFT) & PALETTE_ROW_MASK) === WATER_ROW);

export { wetCells };
