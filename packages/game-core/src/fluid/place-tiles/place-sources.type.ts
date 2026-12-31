/* @layer bridge-wasm @kind types */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { SecondCore } from '../second-core';

interface PlaceSources {
  live: (area: number) => SecondCore | null;
  kept: (area: number) => AreaTiles | null;
  around: (by: number) => readonly number[];
  ahead: () => readonly number[];
  soon: () => readonly number[];
  view: () => { left: number; top: number; right: number; bottom: number } | null;
  isOpen: (from: number, to: number) => boolean;
}

export type { PlaceSources };
