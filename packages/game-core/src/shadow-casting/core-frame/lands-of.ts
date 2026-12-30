/* @layer bridge-wasm @kind logic */
import type { LandPlace } from '../../land-end';
import { areaHome } from '../live-scene/area-home';
import { FIRST_SPECIAL_AREA, SCREEN_PX } from './core-frame.constants';
import type { HeaderReader } from './core-frame.type';

const landOf = (area: number, isBig: boolean): LandPlace => {
  const side = isBig ? SCREEN_PX * 2 : SCREEN_PX;
  return { home: areaHome(area), width: side, height: side };
};

const landsOf = (at: HeaderReader): LandPlace[] => {
  const area = at('area'), from = at('fromArea');
  if (area < 0) return [];
  const here = landOf(area, at('isBig') !== 0), isCrossing = from >= 0 && from !== area && from < FIRST_SPECIAL_AREA && area < FIRST_SPECIAL_AREA;
  return isCrossing ? [landOf(from, at('isFromBig') !== 0), here] : [here];
};

export { landsOf };
