/* @layer shared-game @kind types */
interface DigTileRow {
  row: number;
  runs: readonly (readonly [first: number, last: number])[];
}

interface GroveBand {
  name: string;
  from: number;
}

export type { DigTileRow, GroveBand };
