/* @layer bridge-wasm @kind logic */
import type { Sleepers } from './create-sleepers.type';
import { loadBeside } from './load-beside';
import { overlap } from './overlap';
import type { PictureNow, Sleeper, TrueCore } from './places.type';
import { nextSide } from './next-side';
import { SIDE_STATE, SPARE_COPIES } from './room-sides.constants';
import type { BesideRoom, RoomSides, ShownRoom } from './room-sides.type';
import { sidesNow } from './sides-now';

const moved = ({ place, sleeper, x, y, part }: ShownRoom, right: number, down: number): ShownRoom => ({ place, sleeper, x: x + right, y: y + down, part: { ...part, x: part.x + right, y: part.y + down }, share: 1 });

const createRoomSides = (core: TrueCore, sleepers: Sleepers): RoomSides => {
  const beside = new Map<number, BesideRoom>(), refused = new Set<number>(), now: { further: readonly ShownRoom[]; seen: readonly ShownRoom[] } = { further: [], seen: [] };
  const isThere = ({ sleeper, place }: BesideRoom): boolean => sleeper.place === place;
  const free = (room: BesideRoom): void => { if (isThere(room)) room.sleeper.place = null; };
  const near = (): readonly number[] => [...beside.values()].filter(isThere).map(({ place }) => place);
  const held = (): readonly number[] => [...near(), ...now.further.filter(isThere).map(({ place }) => place)];

  const forget = (side: number): void => {
    const room = beside.get(side);
    if (room) free(room);
    beside.delete(side);
  };

  const shownBeside = (): readonly ShownRoom[] => sidesNow(core).flatMap(({ state, part, share }, side) => {
    const room = beside.get(side);
    return room && isThere(room) && state === SIDE_STATE.shown ? [{ ...room, part, share }] : [];
  });

  const load = (side: number, picture: PictureNow, covering: number | null): boolean => {
    const needed = covering === null ? held() : [...held(), covering], sleeper = sleepers.copy(-1 - side, needed, picture.frame);
    if (sleeper === null) {
      now.further.forEach(free);
      now.further = [];
      return false;
    }
    const room = loadBeside(core, sleeper, side, picture);
    if (room) beside.set(side, room);
    else refused.add(side);
    return room !== null;
  };

  const enter = (left: Sleeper | null, x: number, y: number): void => {
    const side = sidesNow(core).findIndex(({ state }) => state === SIDE_STATE.shown);
    beside.clear();
    refused.clear();
    now.further = now.seen.filter((room) => room.sleeper !== left && isThere(room)).map((room) => moved(room, x, y));
    if (left?.place && side >= 0) beside.set(side, { place: left.place, sleeper: left, x, y });
  };

  return {
    held,
    near,
    enter,
    leave: () => {
      refused.clear();
      [...beside.keys()].forEach(forget);
      now.further.forEach(free);
      now.further = now.seen = [];
    },
    prepare: (picture, covering) => {
      const sides = sidesNow(core);
      now.further.filter(({ part }) => overlap(picture.rect, part) === null).forEach(free);
      now.further = now.further.filter(isThere);
      sides.forEach(({ state }, side) => { if (state === SIDE_STATE.none) forget(side); });
      const next = nextSide(sides, { has: (side) => beside.has(side), isRefused: (side) => refused.has(side), mayLoadAhead: sleepers.count >= SPARE_COPIES });
      if (picture.isBusy || next < 0) return false;
      forget(next);
      return load(next, picture, covering);
    },
    covered: () => sidesNow(core).flatMap(({ state }, side) => {
      const room = beside.get(side);
      return room && isThere(room) && state === SIDE_STATE.held ? [room] : [];
    }),
    shown: () => {
      now.seen = [...now.further, ...shownBeside()];
      return now.seen;
    },
  };
};

export { createRoomSides };
