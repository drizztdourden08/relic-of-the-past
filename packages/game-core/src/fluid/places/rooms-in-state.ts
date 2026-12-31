/* @layer bridge-wasm @kind logic */
import type { TrueCore } from './places.type';
import type { BesideRoom, ShownRoom } from './room-sides.type';
import { sidesNow } from './sides-now';

const roomsInState = (core: TrueCore, beside: ReadonlyMap<number, BesideRoom>, wanted: number): readonly ShownRoom[] => sidesNow(core).flatMap(({ state, part, share }, side) => {
  const room = beside.get(side);
  return room && room.sleeper.place === room.place && state === wanted ? [{ ...room, part, share }] : [];
});

export { roomsInState };
