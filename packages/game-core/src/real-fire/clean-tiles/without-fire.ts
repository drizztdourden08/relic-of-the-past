/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { cleanFireTiles } from './clean-fire-tiles';

const withoutFire = (tiles: AreaTiles): AreaTiles => {
  const vram = tiles.vram.slice();
  cleanFireTiles(vram, tiles.tileBase);
  return { ...tiles, vram };
};

export { withoutFire };
