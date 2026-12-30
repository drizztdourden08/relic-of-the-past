/* @layer bridge-wasm @kind types */
import type { AreaTiles } from '../shadow-casting/area-tiles';

interface NextLand {
  area: number;
  home: readonly [x: number, y: number];
  tiles: () => AreaTiles | null;
}

export type { NextLand };
