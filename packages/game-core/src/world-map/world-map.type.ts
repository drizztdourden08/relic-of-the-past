/* @layer bridge-wasm @kind types */
type WorldMapSide = 'light' | 'dark';

interface WorldMapPicture {
  size: number;
  colours: Uint8ClampedArray<ArrayBuffer>;
  water: Uint8Array;
}

interface WorldMapSource { graphics: Uint8Array; light: Uint8Array; dark: Uint8Array; palette: Uint8Array }

export type { WorldMapPicture, WorldMapSide, WorldMapSource };
