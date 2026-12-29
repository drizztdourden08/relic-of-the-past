/* @layer shared-game @kind types */
type Clearing = readonly [fromColumn: number, toColumn: number, fromRow: number, toRow: number];

type TileRun = readonly [column: number, row: number, tiles: readonly number[]];

export type { Clearing, TileRun };
