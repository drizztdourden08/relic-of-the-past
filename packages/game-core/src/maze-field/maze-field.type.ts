/* @layer bridge-wasm @kind types */
interface MazeFieldEntry {
  tile: number;
  value: number;
}

interface MazeFieldMove {
  type: number;
  from: readonly [column: number, row: number];
  to: readonly [column: number, row: number];
}

interface MazeField {
  tiles: readonly MazeFieldEntry[];
  finds: readonly MazeFieldEntry[];
  moves: readonly MazeFieldMove[];
  clockSteps: number;
  onlyInTime: boolean;
  again: boolean;
}

export type { MazeField, MazeFieldEntry, MazeFieldMove };
