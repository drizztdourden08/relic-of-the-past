/* @layer shared-features @kind types */
interface SmallTile {
  x: number;
  y: number;
}

interface DrawnTile extends SmallTile {
  step: number;
  look: number;
}

interface Drawing {
  width: number;
  height: number;
  tiles: readonly SmallTile[];
  has: (x: number, y: number) => boolean;
}

type SweepRank = (tile: SmallTile, drawing: Drawing) => number;

export type { DrawnTile, Drawing, SmallTile, SweepRank };
