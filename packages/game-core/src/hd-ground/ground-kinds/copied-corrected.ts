/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';

const copiedCorrected = (corrected: AreaTiles['corrected']): AreaTiles['corrected'] =>
  (corrected ? { places: corrected.places.slice(), drawn: corrected.drawn.slice(), bare: corrected.bare.slice() } : null);

export { copiedCorrected };
