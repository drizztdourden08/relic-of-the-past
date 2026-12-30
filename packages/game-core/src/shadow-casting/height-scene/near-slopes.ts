/* @layer bridge-wasm @kind logic */
import { SLOPE_ENDS } from './height-scene.constants';
import type { AreaSize, LevelCell } from './height-scene.type';

const nearSlopes = ({ cols, rows }: AreaSize, tiles: readonly LevelCell[]): Uint8Array => {
  const near = new Uint8Array(tiles.length);
  for (const [cell, tile] of tiles.entries()) {
    if (tile !== null && tile !== 'eased') continue;
    const col = cell % cols, row = Math.floor(cell / cols);
    for (let y = Math.max(0, row - SLOPE_ENDS); y <= Math.min(rows - 1, row + SLOPE_ENDS); y += 1) {
      for (let x = Math.max(0, col - SLOPE_ENDS); x <= Math.min(cols - 1, col + SLOPE_ENDS); x += 1) near[y * cols + x] = 1;
    }
  }
  return near;
};

export { nearSlopes };
