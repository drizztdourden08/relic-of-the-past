/* @layer bridge-wasm @kind logic */
import type { AreaSize, CliffSides, LevelCell, SeenLevel } from './height-scene.type';
import { commonSides } from './common-sides';
import { CLIFF_LOOK, TILE_WAYS } from './height-scene.constants';
import { outerSides } from './outer-sides';

const cliffSides = ({ cols, rows, width, height }: AreaSize, tiles: readonly LevelCell[]): CliffSides => {
  const low = new Float32Array(tiles.length), high = new Float32Array(tiles.length), lone = new Map<number, SeenLevel>();
  const levelToward = (cell: number, [across, down]: readonly [number, number]): SeenLevel | null => {
    let col = cell % cols, row = Math.floor(cell / cols);
    for (let steps = 1; steps <= CLIFF_LOOK; steps += 1) {
      col += across;
      row += down;
      if (col < 0 || row < 0 || col >= cols || row >= rows) return null;
      const level = tiles[row * cols + col];
      if (typeof level === 'number') return { level, steps: steps * Math.hypot(across, down), across, down };
    }
    return null;
  };
  for (const [cell, tile] of tiles.entries()) {
    if (tile !== 'cliff') continue;
    const seen = TILE_WAYS.flatMap((way) => levelToward(cell, way) ?? []).sort((a, b) => a.steps - b.steps);
    const first = seen[0], near = first?.level ?? 0, others = seen.filter(({ level }) => level !== near);
    if (first && others.length === 0) lone.set(cell, first);
    const isOpposite = ({ across, down }: SeenLevel): boolean => across * (first?.across ?? 0) + down * (first?.down ?? 0) < 0;
    const other = (others.find(isOpposite) ?? others[0])?.level ?? near;
    low[cell] = Math.min(near, other);
    high[cell] = Math.max(near, other);
  }
  return commonSides({ cols, rows, width, height }, tiles, outerSides({ low, high }, lone, { cols, walls: Uint8Array.from(tiles, (tile) => (tile === 'cliff' ? 1 : 0)) }));
};

export { cliffSides };
