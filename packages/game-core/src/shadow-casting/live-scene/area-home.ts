/* @layer bridge-wasm @kind logic */
import { AREA_GRID, AREA_PX } from './live-scene.constants';

const areaHome = (area: number): readonly [x: number, y: number] =>
  [(area % AREA_GRID) * AREA_PX, (Math.floor(area / AREA_GRID) % AREA_GRID) * AREA_PX];

export { areaHome };
