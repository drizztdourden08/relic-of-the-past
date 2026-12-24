/* @layer shared-game @kind types */
interface DigTileRow {
  row: number;
  runs: readonly (readonly [first: number, last: number])[];
}

export type { DigTileRow };
