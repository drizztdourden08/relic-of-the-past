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

interface PathBird {
  fromLight: readonly number[];
  fromDark: readonly number[];
  hearsRabbit: boolean;
}

export type { PathBird, PathCameFrom, PathCover };
