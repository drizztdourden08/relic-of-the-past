/* @layer bridge-wasm @kind logic */
import type { AreaSize, LevelCell } from './height-scene.type';

const nearSlopes = ({ cols, rows }: AreaSize, tiles: readonly LevelCell[]): Uint8Array => {
  const near = new Uint8Array(tiles.length);
  for (const [cell, tile] of tiles.entries()) {
    if (tile !== null && tile !== 'eased') continue;
    const col = cell % cols, row = Math.floor(cell / cols);
    for (let y = Math.max(0, row - 1); y <= Math.min(rows - 1, row + 1); y += 1) {
      for (let x = Math.max(0, col - 1); x <= Math.min(cols - 1, col + 1); x += 1) near[y * cols + x] = 1;
    }
  }
  return near;
};

export { nearSlopes };
