/* @layer bridge-wasm @kind types */
interface PotKind {
  below: number;
  aroundAt: readonly number[];
  hasPlate: boolean;
  hasPot: boolean;
}

interface Pot {
  cell: number;
  parts: Uint8Array;
}

export type { Pot, PotKind };
