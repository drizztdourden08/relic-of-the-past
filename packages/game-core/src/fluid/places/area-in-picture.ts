/* @layer bridge-wasm @kind logic */
import { areaRect } from './area-rect';
import { ROOM_PLACES, ROW_ABOVE } from './places.constants';
import type { Rect } from './places.type';

const areaInPicture = (place: number): Rect => {
  const rect = areaRect(place);
  return place >= ROOM_PLACES ? rect : { ...rect, y: rect.y - ROW_ABOVE };
};

export { areaInPicture };
