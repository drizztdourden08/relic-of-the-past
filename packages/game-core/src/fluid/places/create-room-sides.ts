/* @layer bridge-wasm @kind logic */
import { areaRect } from './area-rect';
import type { Sleepers } from './create-sleepers.type';
import type { PictureNow, Sleeper, TrueCore } from './places.type';
import { SCREEN } from './places.constants';
import { SIDE_STATE, SIDE_STEPS } from './room-sides.constants';
import type { BesideRoom, RoomSides } from './room-sides.type';
import { sidesNow } from './sides-now';

const createRoomSides = (core: TrueCore, sleepers: Sleepers): RoomSides => {
  const beside = new Map<number, BesideRoom>();
  const held = (): readonly number[] => [...beside.values()].flatMap(({ sleeper }) => sleeper.place ?? []);
  const forget = (side: number): void => {
    const room = beside.get(side);
    if (room) room.sleeper.place = null;
    beside.delete(side);
  };

  const load = (side: number, picture: PictureNow, covering: number | null): boolean => {
    const [right = 0, down = 0] = SIDE_STEPS[side] ?? [], here = areaRect(picture.place);
    const sleeper = sleepers.copy(-1 - side, covering === null ? held() : [...held(), covering], picture.frame);
    if (sleeper === null) return false;
    const place = sleeper.core.call('WasmFluidSleepInRoom', side);
    sleeper.place = place < 0 ? null : place;
    if (place < 0) return false;
    const at = sleeper.core.call('WasmFluidSleepPart'), memory = sleeper.core.bytes(), room = areaRect(place);
    const [left = 0, top = 0, width = 0, height = 0] = new Int32Array(memory.buffer, memory.byteOffset + at, 4);
    const x = here.x + right * SCREEN - room.x, y = here.y + down * SCREEN - room.y;
    beside.set(side, { sleeper, x, y });
    core.call('WasmFluidUncover', side, left + x, top + y, width, height);
    return true;
  };

  const enter = (left: Sleeper | null, x: number, y: number): void => {
    [...beside].forEach(([side, room]) => { if (room.sleeper !== left) forget(side); });
    beside.clear();
    const side = sidesNow(core).findIndex(({ state }) => state === SIDE_STATE.shown);
    if (left && side >= 0) beside.set(side, { sleeper: left, x, y });
  };

  return {
    held,
    enter,
    leave: () => [...beside.keys()].forEach(forget),
    prepare: (picture, covering) => {
      const sides = sidesNow(core);
      sides.forEach(({ state }, side) => { if (state === SIDE_STATE.none) forget(side); });
      const wanted = sides.findIndex(({ state }, side) => state === SIDE_STATE.wanted && !beside.has(side));
      return !picture.isBusy && wanted >= 0 && load(wanted, picture, covering);
    },
    shown: () => sidesNow(core).flatMap(({ state, part }, side) => {
      const room = beside.get(side);
      return room && state === SIDE_STATE.shown ? [{ ...room, part }] : [];
    }),
  };
};

export { createRoomSides };
