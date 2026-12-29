/* @layer bridge-wasm @kind logic */
import type { ShadowObject } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import { ENOUGH_TILES } from './object-finding.constants';
import { tileKey } from './tile-key';

const fitsAt = ({ tiles, cols }: ShadowObject, area: AreaPixels, col: number, row: number): boolean => {
  let asked = 0;
  let inside = 0;
  for (const [cell, tile] of tiles.entries()) {
    if (tile === null) continue;
    asked += 1;
    const x = col + (cell % cols), y = row + Math.floor(cell / cols);
    if (x < 0 || y < 0 || x >= area.cols || y >= area.rows) continue;
    if (tileKey(area.hashes[y * area.cols + x] ?? 0) !== tile) return false;
    inside += 1;
  }
  return inside > 0 && inside >= Math.min(asked, ENOUGH_TILES);
};

export { fitsAt };
