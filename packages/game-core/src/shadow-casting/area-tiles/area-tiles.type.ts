/* @layer bridge-wasm @kind types */
interface CorrectedTiles {
  places: Uint16Array;
  drawn: Uint8Array;
  bare: Uint8Array;
}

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
  corrected: CorrectedTiles | null;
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
  behind: Uint8Array | null;
}

interface GroundCells {
  cols: number;
  rows: number;
  isGround: (cell: number) => boolean;
  pictureOf: (cell: number) => number;
  likeness: (cell: number) => number;
}

interface LaidCell {
  cell: number;
  from: number;
}

interface LaidPixels {
  pixels: readonly number[];
  toSource: number;
}

interface GroundBeside {
  cells: readonly number[];
  sourceOf: (cell: number) => number | null;
  lay: (laid: LaidCell) => LaidPixels;
}

interface KnownTile {
  pixels: Uint8Array;
  hash: number;
}

export type { AreaPixels, AreaTiles, CorrectedTiles, GroundBeside, GroundCells, KnownTile, LaidCell, LaidPixels };
