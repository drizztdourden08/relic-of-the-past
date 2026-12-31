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
}

interface GroundMoveFile {
  version: number;
  areas: Record<string, GroundLevelEntry<number> | undefined>;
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
  GroundCell, GroundLevelEntry, GroundLevelFile, GroundLevels, GroundMoveFile, RoomGroundCell, RoomGroundFile, RoomGroundLevels,
};
