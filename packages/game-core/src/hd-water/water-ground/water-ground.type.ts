/* @layer bridge-wasm @kind types */
type WaterPlane = 'ground' | 'veil';
type WaterColors = readonly (readonly [color: number, kind: 'dark' | 'deep' | 'foam' | 'shallow'])[];

interface WaterKinds {
  classes: Uint8Array;
  tones: readonly number[];
}

interface TileSource {
  vram: Uint16Array;
  tileBase: number;
  attributes: Uint8Array;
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

export type { TileSource, WaterColors, WaterGround, WaterKinds, WaterPlane };
