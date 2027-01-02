/* @layer bridge-wasm @kind types */
import type { WaterKinds } from '../water-ground';

interface WaterArea {
  area: number;
  home: readonly [x: number, y: number];
  cols: number;
  rows: number;
  words: Uint16Array;
  pictures: Uint16Array;
  moving: Uint16Array | null;
  atlas: Uint8Array;
  attributes: Uint8Array;
  palette: Uint16Array;
  kinds: WaterKinds;
  hasWater: boolean;
}

interface JoinedTiles {
  words: Uint16Array;
  atlas: Uint8Array;
}

export type { JoinedTiles, WaterArea };
