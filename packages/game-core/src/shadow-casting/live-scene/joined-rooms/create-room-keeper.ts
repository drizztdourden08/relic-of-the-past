/* @layer bridge-wasm @kind logic */
import type { Arrival } from '../live-scene.type';
import { EMPTY_ROOM } from '../live-scene.constants';
import { roomBuilder } from '../room-builder';
import type { RoomKeeper } from './joined-rooms.type';

const createRoomKeeper = (index: number, arrival: Arrival): RoomKeeper => {
  const keeper: RoomKeeper = { state: { ...EMPTY_ROOM, index }, build: () => undefined, shown: { from: null, mark: '', fires: [] }, isPlayed: false, opened: { from: null, mark: '', scene: null } };
  keeper.build = roomBuilder(keeper.state, { setScenes: () => undefined }, { ...arrival, isComing: () => keeper.isPlayed && arrival.isComing() });
  return keeper;
};

export { createRoomKeeper };
