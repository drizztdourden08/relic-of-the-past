/* @layer bridge-wasm @kind logic */
import type { AtlasPlace } from '../atlas';
import { HOLES_TURNED, ONLY_STARS, ROOM_STATE } from './room-state.constants';

const roomFound = (place: AtlasPlace | undefined, layout: string | null | undefined): number => {
  if (!place?.layout || !layout || place.layout === layout) return ROOM_STATE.untouched;
  if (place.layout !== ONLY_STARS) return ROOM_STATE.found;
  return layout.endsWith(HOLES_TURNED) ? ROOM_STATE.touched : ROOM_STATE.untouched;
};

export { roomFound };
