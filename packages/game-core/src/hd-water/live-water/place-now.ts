/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame, CoreRoom } from '../../shadow-casting/core-frame';
import { AREA_PX, NO_AREA, ROOM_GRID } from '../../shadow-casting/live-scene/live-scene.constants';
import { kindsOf, roomGrounds } from '../water-ground';
import { ROOM_KEYS } from './live-water.constants';
import type { PlaceNow, ViewMiddle } from './live-water.type';
import { outsidePlace } from './outside-place';
import { sharedPlace } from './shared-place';

const roomNow = ({ index, tiles }: CoreRoom): PlaceNow => ({
  key: ROOM_KEYS + index, isRoom: true, home: [(index % ROOM_GRID) * AREA_PX, Math.floor(index / ROOM_GRID) * AREA_PX],
  read: () => {
    const now = tiles(), words = now.words.slice(), kinds = kindsOf('room', now.cgram);
    return { tiles: null, words, classes: kinds.classes, grounds: () => roomGrounds(now, words, kinds) };
  },
});

const placeNow = (core: CoreLightFrame, middle: ViewMiddle): PlaceNow | null => {
  if (core.room) return roomNow(core.room);
  return core.area === NO_AREA ? null : outsidePlace(core.area, core.tiles, sharedPlace(core.area, middle));
};

export { placeNow };
