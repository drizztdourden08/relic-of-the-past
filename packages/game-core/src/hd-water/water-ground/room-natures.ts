/* @layer bridge-wasm @kind logic */
import { ATTRIBUTE_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { TILE_COUNT, TILE_NATURE, WET_ATTRIBUTES } from './water-ground.constants';

const roomNatures = (attributes: Uint8Array): Uint8Array =>
  Uint8Array.from({ length: TILE_COUNT }, (_, tile) => (WET_ATTRIBUTES.has(attributes[tile & ATTRIBUTE_MASK] ?? 0) ? TILE_NATURE.wet : TILE_NATURE.dry));

export { roomNatures };
