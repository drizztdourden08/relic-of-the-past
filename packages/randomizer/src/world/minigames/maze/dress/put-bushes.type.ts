/* @layer shared-game @kind types */
import type { MazePlan, TileMap } from '../maze.type';

interface BushRow {
  map: TileMap;
  cells: ReadonlySet<number>;
  plan: MazePlan;
  kept: ReadonlySet<number>;
  end: number;
  length: number;
}

export type { BushRow };
