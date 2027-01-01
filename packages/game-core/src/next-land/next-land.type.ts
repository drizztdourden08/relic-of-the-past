/* @layer bridge-wasm @kind types */
import type { AreaTiles } from '../shadow-casting/area-tiles';

interface NextLand {
  area: number;
  exitCenter?: readonly [x: number, y: number] | null;
  home: readonly [x: number, y: number];
  tiles: () => AreaTiles | null;
}

export type { NextLand };
