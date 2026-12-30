/* @layer shared-game-data @kind types */
interface FurnitureShadeFile {
  version: number;
  tiles: Record<string, string | undefined>;
}

export type { FurnitureShadeFile };
