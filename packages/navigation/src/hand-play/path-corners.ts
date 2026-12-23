/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';

const turnsAt = (before: GridPos, at: GridPos, after: GridPos): boolean =>
  at.row - before.row !== after.row - at.row || at.col - before.col !== after.col - at.col;

const pathCorners = (path: readonly GridPos[]): GridPos[] =>
  path.filter((tile, index) => {
    const before = path[index - 1];
    const after = path[index + 1];
    return index > 0 && (!before || !after || turnsAt(before, tile, after));
  });

export { pathCorners };
