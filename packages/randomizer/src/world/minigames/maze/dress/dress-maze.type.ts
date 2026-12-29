/* @layer shared-game @kind types */
import type { Rng } from '../../../../rng';
import type { MazePlan, MazeSettings, TileMap } from '../maze.type';

type DressSettings = Pick<MazeSettings, 'bushPercent' | 'finds'>;

interface MazeToDress {
  field: TileMap;
  cells: ReadonlySet<number>;
  plan: MazePlan;
  rng: Rng;
  settings: DressSettings;
}

interface EndsToDress extends Omit<MazeToDress, 'field'> {
  map: TileMap;
  walls: ReadonlySet<number>;
}

export type { EndsToDress, MazeToDress };
