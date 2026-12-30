/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { GROVE } from './woods.constants';

const landTiles = (tiles: AreaTiles, area: number): AreaTiles => (area === GROVE.area ? { ...tiles, cols: GROVE.cols, rows: GROVE.rows } : tiles);

export { landTiles };
