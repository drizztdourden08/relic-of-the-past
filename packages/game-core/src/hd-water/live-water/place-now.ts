/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { NO_AREA } from '../../shadow-casting/live-scene/live-scene.constants';
import type { PlaceNow, ViewMiddle } from './live-water.type';
import { outsidePlace } from './outside-place';
import { roomNow } from './room-now';
import { sharedPlace } from './shared-place';

const placeNow = (core: CoreLightFrame, middle: ViewMiddle): PlaceNow | null => {
  if (core.room) return roomNow(core.room);
  return core.area === NO_AREA ? null : outsidePlace(core.area, core.tiles, sharedPlace(core.area, middle));
};

export { placeNow };
