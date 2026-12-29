/* @layer bridge-wasm @kind logic */
import type { GroundLevel } from '../../shadow-casting-types';
import { TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { blurHeights } from './blur-heights';
import { SLOPE_BLUR_PX } from './height-scene.constants';
import { smoothSlopes } from './smooth-slopes';
import { tileLevels } from './tile-levels';

const groundHeights = (area: AreaPixels, levels: readonly GroundLevel[], waterLevel: number): Float32Array => {
  const { cols, rows, width, height } = area;
  const tiles = smoothSlopes(tileLevels(area, levels, waterLevel), cols, rows);
  const at = (col: number, row: number): number =>
    tiles[Math.min(rows - 1, Math.max(0, row)) * cols + Math.min(cols - 1, Math.max(0, col))] ?? 0;
  const out = new Float32Array(width * height);
  for (let y = 0; y < height; y += 1) {
    const v = (y + 0.5) / TILE_PX - 0.5, row = Math.floor(v), down = v - row;
    for (let x = 0; x < width; x += 1) {
      const u = (x + 0.5) / TILE_PX - 0.5, col = Math.floor(u), right = u - col;
      const above = at(col, row) * (1 - right) + at(col + 1, row) * right;
      const below = at(col, row + 1) * (1 - right) + at(col + 1, row + 1) * right;
      out[y * width + x] = above * (1 - down) + below * down;
    }
  }
  return blurHeights(out, width, height, SLOPE_BLUR_PX);
};

export { groundHeights };
