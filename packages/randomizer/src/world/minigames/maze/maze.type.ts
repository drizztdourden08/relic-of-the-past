/* @layer shared-game @kind types */
type MazeLength = 'short' | 'normal' | 'long';

interface MazeSettings {
  length: MazeLength;
  loopPercent: number;
  bushPercent: number;
  finds: boolean;
  extraSeconds: number;
  fromWay: boolean;
  onlyInTime: boolean;
  again: boolean;
}

interface MazePlan {
  open: ReadonlySet<number>;
  way: readonly number[];
  ends: readonly number[];
}

type TileMap = Map<number, number>;

interface MazeEntry {
  tile: number;
  value: number;
}

interface MazeMove {
  type: number;
  from: readonly [column: number, row: number];
  to: readonly [column: number, row: number];
}

interface MazeOfSeed {
  tiles: readonly MazeEntry[];
  finds: readonly MazeEntry[];
  moves: readonly MazeMove[];
  wayCells: number;
  clockSteps: number;
  onlyInTime: boolean;
  again: boolean;
}

export type { MazeEntry, MazeLength, MazeMove, MazeOfSeed, MazePlan, MazeSettings, TileMap };
