/* @layer renderer-app @kind logic */
import type { AreaPixels } from '@rotp/game-core';
import { GROUND_SHARE, TILE } from './light-editing.constants';

const isGroundTile = (area: AreaPixels, ground: ReadonlySet<number>, col: number, row: number): boolean => {
  let count = 0;
  for (let y = row * TILE; y < (row + 1) * TILE; y += 1) {
    for (let x = col * TILE; x < (col + 1) * TILE; x += 1) if (ground.has(area.entries[y * area.width + x] ?? 0)) count += 1;
  }
  return count >= TILE * TILE * GROUND_SHARE;
};

export { isGroundTile };
