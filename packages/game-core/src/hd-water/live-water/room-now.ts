/* @layer bridge-wasm @kind logic */
import type { CoreRoom } from '../../shadow-casting/core-frame';
import { AREA_PX, ROOM_GRID } from '../../shadow-casting/live-scene/live-scene.constants';
import { kindsOf, roomGrounds } from '../water-ground';
import { ROOM_KEYS } from './live-water.constants';
import type { PlaceNow } from './live-water.type';

const roomNow = ({ index, tiles }: CoreRoom): PlaceNow => ({
  key: ROOM_KEYS + index, isRoom: true, home: [(index % ROOM_GRID) * AREA_PX, Math.floor(index / ROOM_GRID) * AREA_PX],
  read: () => {
    const now = tiles(), words = now.words.slice(), kinds = kindsOf('room', now.cgram);
    return { tiles: null, words, classes: kinds.classes, grounds: (previous) => roomGrounds(now, words, kinds, previous) };
  },
});

export { roomNow };
