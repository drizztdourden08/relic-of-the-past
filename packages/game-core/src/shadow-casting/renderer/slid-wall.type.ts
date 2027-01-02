/* @layer bridge-wasm @kind types */
interface SlidWall {
  box: readonly [left: number, top: number, right: number, bottom: number];
  by: number;
}

export type { SlidWall };
