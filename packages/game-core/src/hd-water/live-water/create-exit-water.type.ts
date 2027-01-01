/* @layer bridge-wasm @kind types */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { Rect } from '../../shadow-casting/joined-land';
import type { WaterPlace } from '../water-ground';

interface ExitWaterCache {
  learn: (area: number, tiles: AreaTiles | null) => void;
  rest: () => void;
  known: (area: number) => boolean;
  window: () => Rect | null;
  over: (window: Rect, area: number) => WaterPlace | null;
}

export type { ExitWaterCache };
