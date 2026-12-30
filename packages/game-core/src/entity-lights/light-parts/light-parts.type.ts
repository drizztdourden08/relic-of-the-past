/* @layer bridge-wasm @kind types */
interface LightPart {
  x: number;
  y: number;
  tile: number;
  cell: number;
  cast: number;
  size: number;
  row: number;
  isMirroredX: boolean;
  isMirroredY: boolean;
}

interface LightParts {
  parts: readonly LightPart[];
  memory: Uint8Array;
  vram: Uint16Array;
  picture: Uint8Array;
  pitch: number;
  left: number;
  top: number;
  hasCalmFlashes: boolean;
}

export type { LightPart, LightParts };
