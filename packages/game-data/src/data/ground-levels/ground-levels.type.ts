/* @layer shared-game-data @kind types */
type GroundCell = number | null | 'cliff' | 'sky';

type RoomGroundCell = number | null | 'wall' | 'open';

interface GroundLevels<Cell = GroundCell> {
  size: number;
  base: number;
  cells: Cell[];
}

interface GroundLevelEntry<Cell = GroundCell> {
  size: number;
  base: number;
  levels: Cell[];
  cells: string;
}

interface GroundLevelFile {
  version: number;
  areas: Record<string, GroundLevelEntry | undefined>;
  changed: Record<string, GroundLevelEntry | undefined>;
}

interface BorderCells {
  open?: readonly number[];
  cliff?: readonly number[];
}

interface BorderCellFile {
  version: number;
  areas: Record<string, BorderCells | undefined>;
}

interface RoomGroundLevels {
  upper: GroundLevels<RoomGroundCell>;
  lower: GroundLevels<RoomGroundCell> | null;
}

interface RoomGroundEntry {
  upper: GroundLevelEntry<RoomGroundCell>;
  lower?: GroundLevelEntry<RoomGroundCell>;
}

interface RoomGroundFile {
  version: number;
  rooms: Record<string, RoomGroundEntry | undefined>;
}

export type {
  BorderCellFile, BorderCells, GroundCell, GroundLevelEntry, GroundLevelFile, GroundLevels, RoomGroundCell, RoomGroundFile, RoomGroundLevels,
};
