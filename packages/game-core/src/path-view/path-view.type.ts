/* @layer bridge-wasm @kind types */
interface PathCover {
  side: number;
  bytes: Uint8Array;
}

interface PathCameFrom {
  area: number;
  x: number;
  y: number;
}

export type { PathCameFrom, PathCover };
