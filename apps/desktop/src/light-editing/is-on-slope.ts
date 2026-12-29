/* @layer renderer-app @kind logic */
import type { AreaPixels, LightScene } from '@rotp/game-core';
import { LEVEL_EDGE, TILE } from './light-editing.constants';

const isOnSlope = ({ surface, width, height }: LightScene, { cols }: AreaPixels, cell: number): boolean => {
  const x = (cell % cols) * TILE + TILE / 2, y = Math.floor(cell / cols) * TILE + TILE / 2;
  const at = (px: number, py: number): number =>
    surface[(Math.min(height - 1, Math.max(0, py)) * width + Math.min(width - 1, Math.max(0, px))) * 4 + 1] ?? 0;
  return Math.abs(at(x + TILE, y) - at(x - TILE, y)) > LEVEL_EDGE || Math.abs(at(x, y + TILE) - at(x, y - TILE)) > LEVEL_EDGE;
};

export { isOnSlope };
