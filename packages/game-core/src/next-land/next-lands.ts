/* @layer bridge-wasm @kind logic */
import { callPtr } from '../bridge/wasm-call';
import type { CoreLightFrame } from '../shadow-casting/core-frame';
import { areaHome } from '../shadow-casting/live-scene/area-home';
import { MOST_LANDS } from './next-land.constants';
import type { NextLand } from './next-land.type';

const nextLands = ({ nextTiles }: CoreLightFrame): readonly NextLand[] => callPtr<readonly NextLand[]>('WasmNextLands', ({ HEAPU8 }, pointer) => {
  const [count = 0, ...areas] = new Int32Array(HEAPU8.buffer, HEAPU8.byteOffset + pointer, 3 + MOST_LANDS);
  const x = areas[MOST_LANDS] ?? -1, y = areas[MOST_LANDS + 1] ?? -1;
  const exitCenter = x >= 0 && y >= 0 ? [x, y] as const : null;
  return areas.slice(0, count).map((area) => ({ area, exitCenter, home: areaHome(area), tiles: () => nextTiles(area) }));
}) ?? [];

export { nextLands };
