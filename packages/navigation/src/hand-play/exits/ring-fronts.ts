/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import { RING_REACH } from './exits.constants';

const ringFronts = ({ row, col }: GridPos): GridPos[] => {
  const line = Array.from({ length: RING_REACH * 2 + 1 }, (_unused, at) => at - RING_REACH);
  return line
    .flatMap((down) => line.map((right) => ({ row: row + down, col: col + right, gap: Math.abs(down) + Math.abs(right) })))
    .sort((one, other) => one.gap - other.gap)
    .map((tile) => ({ row: tile.row, col: tile.col }));
};

export { ringFronts };
