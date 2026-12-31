/* @layer bridge-wasm @kind types */
interface AreaTiles {
  cols: number;
  rows: number;
  stride: number;
  words: Uint16Array;
  vram: Uint16Array;
  cgram: Uint16Array;
  attributes: Uint8Array;
  tileBase: number;
  withoutShadows: Uint16Array | null;
}

interface AreaPixels {
  cols: number;
  rows: number;
  width: number;
  height: number;
  entries: Uint8Array;
  isInk: Uint8Array;
  palette: Uint16Array;
  hashes: Uint32Array;
  attributes: Uint8Array;
  laid: Uint8Array;
}

interface GroundCells {
  cols: number;
  rows: number;
  isGround: (cell: number) => boolean;
  pictureOf: (cell: number) => number;
  likeness: (cell: number) => number;
}

interface KnownTile {
  pixels: Uint8Array;
  hash: number;
}

export type { AreaPixels, AreaTiles, GroundCells, KnownTile };
