/* @layer bridge-wasm @kind logic */
import { TILE_NUMBER_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { CALM, TILE_NATURE } from './water-ground.constants';
import { wetCells } from './wet-cells';

const calmOver = (below: Uint16Array, attributes: Uint8Array, natures: Uint8Array): Uint8Array => {
  const wet = wetCells(below, attributes);
  return Uint8Array.from(below, (word, at) => (wet[at] === true || (natures[word & TILE_NUMBER_MASK] ?? 0) > TILE_NATURE.wet ? 0 : CALM));
};

export { calmOver };
