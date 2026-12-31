/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { SpikeFree } from './ground-spikes.type';
import { isSliding } from './is-sliding';
import { liftLayer } from './lift-layer';

const withoutSpikes = (tiles: AreaTiles): SpikeFree => {
  const { cols, rows, attributes } = tiles, cells = cols * rows, inks = new Uint8Array(cells), words = tiles.words.slice();
  const upper = words.subarray(0, cells), lower = words.subarray(cells, cells * 2);
  liftLayer(lower, tiles, { inks, isOnSliding: () => false });
  liftLayer(upper, tiles, { inks, isOnSliding: (cell) => isSliding(lower[cell] ?? 0, attributes) });
  return inks.some((ink) => ink > 0) ? { tiles: { ...tiles, words }, inks } : { tiles, inks: null };
};

export { withoutSpikes };
