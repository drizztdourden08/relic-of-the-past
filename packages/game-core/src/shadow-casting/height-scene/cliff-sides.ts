/* @layer bridge-wasm @kind logic */
import type { AreaSize, CliffSides, LevelCell } from './height-scene.type';
import { CLIFF_LOOK, TILE_WAYS } from './height-scene.constants';

const cliffSides = ({ cols, rows }: AreaSize, tiles: readonly LevelCell[]): CliffSides => {
  const low = new Float32Array(tiles.length), high = new Float32Array(tiles.length);
  const levelToward = (cell: number, [across, down]: readonly [number, number]): { level: number; steps: number } | null => {
    let col = cell % cols, row = Math.floor(cell / cols);
    for (let steps = 1; steps <= CLIFF_LOOK; steps += 1) {
      col += across;
      row += down;
      if (col < 0 || row < 0 || col >= cols || row >= rows) return null;
      const level = tiles[row * cols + col];
      if (typeof level === 'number') return { level, steps };
    }
    return null;
  };
  for (const [cell, tile] of tiles.entries()) {
    if (tile !== 'cliff') continue;
    const seen = TILE_WAYS.flatMap((way) => levelToward(cell, way) ?? []).sort((a, b) => a.steps - b.steps);
    const near = seen[0]?.level ?? 0, other = seen.find(({ level }) => level !== near)?.level ?? near;
    low[cell] = Math.min(near, other);
    high[cell] = Math.max(near, other);
  }
  return { low, high };
};

export { cliffSides };
