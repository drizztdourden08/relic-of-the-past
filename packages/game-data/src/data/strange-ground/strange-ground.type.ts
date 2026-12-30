/* @layer shared-game-data @kind types */
interface StrangeGroundFile {
  version: number;
  tiles: Record<string, string | undefined>;
}

export type { StrangeGroundFile };
