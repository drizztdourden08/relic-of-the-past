/* @layer bridge-wasm @kind logic */
import { windowOver } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import { ROOMS_PX, seenRooms } from '../../shadow-casting/live-scene/joined-rooms';
import type { SeenRoom } from '../../shadow-casting/live-scene/joined-rooms';
import type { JoinedGround } from '../joined-ground';
import { createGroundStore } from './create-ground-store';
import { KEPT_ROOM_GROUNDS, LOOK_EVERY_TURNS, ROOM_KEYS } from './live-ground.constants';
import type { JoinedRoomGrounds } from './live-ground.type';

const createJoinedRoomGround = (): JoinedRoomGrounds => {
  const store = createGroundStore(), palettes = new Map<number, Uint16Array>(), now: { window: Rect | null; turn: number; recent: readonly number[] } = { window: null, turn: 0, recent: [] };
  const keyOf = ({ room: { index } }: SeenRoom): number => ROOM_KEYS + index;

  const look = (seen: SeenRoom): void => {
    const { room, home } = seen, key = keyOf(seen), known = store.find(key), tiles = room.tiles(), land = { key, isRoom: true, home, tiles };
    palettes.set(key, tiles.cgram.slice());
    if (known) store.compare(known, land);
    else store.build(land);
  };

  const step = (rooms: readonly SeenRoom[]): void => {
    if (store.isBuilding()) {
      store.goOn();
      return;
    }
    now.turn += 1;
    const [played, ...beside] = rooms, missing = rooms.find((seen) => !store.find(keyOf(seen))), next = missing ?? (now.turn % LOOK_EVERY_TURNS === 0 ? beside[Math.floor(now.turn / LOOK_EVERY_TURNS) % Math.max(1, beside.length)] : null) ?? played;
    if (next) look(next);
  };

  return {
    rest: () => {
      store.clear();
      palettes.clear();
      Object.assign(now, { window: null, recent: [] });
    },
    follow: ({ core: { room, mask }, colors, parts, left, top }) => {
      const rooms = room ? seenRooms(room) : [], keys = rooms.map(keyOf);
      now.recent = [...keys, ...now.recent.filter((key) => !keys.includes(key))].slice(0, Math.max(keys.length, KEPT_ROOM_GROUNDS));
      store.take(parts);
      store.keep(now.recent);
      step(rooms);
      const seen: Rect = { left, top, right: left + mask.width, bottom: top + mask.height }, window = now.window = windowOver(seen, 'ground', now.window, ROOMS_PX);
      const joined: JoinedGround = {
        window, seen, isRoom: true,
        parts: rooms.flatMap((seen) => {
          const place = store.places().find(({ key }) => key === keyOf(seen)), palette = seen.isPlayed ? colors.palette : palettes.get(keyOf(seen));
          return place && palette && !seen.isInWay ? [{ ...place, home: seen.home, palette, uncovered: seen.part }] : [];
        }),
      };
      return joined;
    },
  };
};

export { createJoinedRoomGround };
