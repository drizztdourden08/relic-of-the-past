/* @layer bridge-wasm @kind logic */
import type { CoreRoom } from '../../shadow-casting/core-frame';
import { seenRooms } from '../../shadow-casting/live-scene/joined-rooms';
import type { WaterGround, WaterPlace } from '../water-ground';
import { KEPT_ROOM_WATERS, LOOK_EVERY } from './live-water.constants';
import type { KnownPlace, RoomWaters } from './live-water.type';
import { roomNow } from './room-now';
import { sameList } from './same-list';

const createRoomWaters = (): RoomWaters => {
  const known = new Map<number, KnownPlace>(), now = { turn: 0 };

  const look = (room: CoreRoom): void => {
    const { key, isRoom, home, read } = roomNow(room), here = known.get(key), found = read();
    if (!found || (here && sameList(here.words, found.words) && sameList(here.classes, found.classes))) return;
    known.set(key, { key, isRoom, home, words: found.words, classes: found.classes, grounds: found.grounds(here?.grounds), hasHeights: false });
  };

  return {
    rest: () => { known.clear(); },
    follow: (played) => {
      const rooms = seenRooms(played), keys = rooms.map(({ room }) => roomNow(room).key), missing = rooms.find((_, at) => !known.has(keys[at] ?? -1));
      now.turn += 1;
      const next = missing ?? (now.turn % LOOK_EVERY === 0 ? rooms[(now.turn / LOOK_EVERY) % rooms.length] : undefined);
      if (next) look(next.room);
      for (const key of [...known.keys()].filter((one) => !keys.includes(one)).slice(0, -KEPT_ROOM_WATERS)) known.delete(key);
      const ahead: WaterGround[] = [];
      const places = rooms.flatMap(({ home, part }, at): WaterPlace[] => {
        const grounds = known.get(keys[at] ?? -1)?.grounds ?? [];
        if (part.right > part.left && part.bottom > part.top) return grounds.map((ground) => ({ ground, home, isRoom: true }));
        ahead.push(...grounds);
        return [];
      });
      return { places, ahead, shores: [] };
    },
  };
};

export { createRoomWaters };
