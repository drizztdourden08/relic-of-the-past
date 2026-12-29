/* @layer bridge-wasm @kind types */
type WorldMapSide = 'light' | 'dark';

/** The world map of the player's own cartridge, read from the asset file of the running core. */
interface WorldMapPicture {
  /** Width and height in pixels. */
  size: number;
  /** One colour per pixel, four bytes each. */
  colours: Uint8ClampedArray<ArrayBuffer>;
  /** 1 where the picture shows water. The hook for a water effect: nothing here moves it. */
  water: Uint8Array;
}

interface WorldMapSource { graphics: Uint8Array; light: Uint8Array; dark: Uint8Array; palette: Uint8Array }

export type { WorldMapPicture, WorldMapSide, WorldMapSource };
