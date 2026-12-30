/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame, CoreRoom } from '../../shadow-casting/core-frame';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { AREA_PX, NO_AREA, ROOM_GRID } from '../../shadow-casting/live-scene/live-scene.constants';
import { areaWords, kindsOf, outdoorGround, roomGrounds } from '../water-ground';
import { ROOM_KEYS } from './live-water.constants';
import type { PlaceNow } from './live-water.type';

const roomNow = ({ index, tiles }: CoreRoom): PlaceNow => ({
  key: ROOM_KEYS + index, isRoom: true, home: [(index % ROOM_GRID) * AREA_PX, Math.floor(index / ROOM_GRID) * AREA_PX],
  read: () => {
    const now = tiles(), words = now.words.slice(), kinds = kindsOf('room', now.cgram);
    return { words, classes: kinds.classes, grounds: () => roomGrounds(now, words, kinds) };
  },
});

const outsideNow = ({ area, tiles }: CoreLightFrame): PlaceNow => ({
  key: area, isRoom: false, home: areaHome(area),
  read: () => {
    const now = tiles();
    if (!now) return null;
    const kinds = kindsOf('outdoors', now.cgram);
    return { words: areaWords(now), classes: kinds.classes, grounds: () => [outdoorGround(now, kinds)].filter((ground) => ground !== null) };
  },
});

const placeNow = (core: CoreLightFrame): PlaceNow | null => {
  if (core.room) return roomNow(core.room);
  return core.area === NO_AREA ? null : outsideNow(core);
};

export { placeNow };
