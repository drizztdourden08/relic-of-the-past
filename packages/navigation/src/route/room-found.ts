/* @layer bridge-wasm @kind logic */
import type { AtlasPlace } from '../atlas';
import { ROOM_STATE } from './room-state.constants';

const roomFound = (place: AtlasPlace | undefined, layout: string | null | undefined): number =>
  (!place?.layout || !layout || place.layout === layout ? ROOM_STATE.untouched : ROOM_STATE.found);

export { roomFound };
