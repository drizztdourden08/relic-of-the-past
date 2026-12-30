/* @layer bridge-wasm @kind types */
interface WaterKinds {
  classes: Uint8Array;
  falls: ReadonlySet<number>;
}

interface WaterGround {
  cols: number;
  rows: number;
  words: Uint16Array;
  atlas: Uint8Array;
  falls: Uint8Array;
  open: Uint8Array;
  kinds: WaterKinds;
}

export type { WaterGround, WaterKinds };
