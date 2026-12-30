/* @layer bridge-wasm @kind types */
type WaterPlane = 'ground' | 'veil';

interface WaterLooks {
  colors: readonly (readonly [color: number, kind: 'dark' | 'deep' | 'foam' | 'shallow'])[];
  tones: readonly number[];
}

interface WaterKinds {
  classes: Uint8Array;
  tones: readonly number[];
}

interface WaterGround {
  cols: number;
  rows: number;
  words: Uint16Array;
  atlas: Uint8Array;
  natures: Uint8Array;
  open: Uint8Array;
  kinds: WaterKinds;
  plane: WaterPlane;
  flow: readonly [x: number, y: number];
}

export type { WaterGround, WaterKinds, WaterLooks, WaterPlane };
