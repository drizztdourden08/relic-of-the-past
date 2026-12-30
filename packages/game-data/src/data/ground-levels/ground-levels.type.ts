/* @layer shared-game-data @kind types */
type GroundCell = number | null | 'cliff' | 'sky';

interface GroundLevels {
  size: number;
  base: number;
  cells: GroundCell[];
}

interface GroundLevelEntry {
  size: number;
  base: number;
  levels: GroundCell[];
  cells: string;
}

interface GroundLevelFile {
  version: number;
  areas: Record<string, GroundLevelEntry | undefined>;
}

export type { GroundCell, GroundLevelEntry, GroundLevelFile, GroundLevels };
