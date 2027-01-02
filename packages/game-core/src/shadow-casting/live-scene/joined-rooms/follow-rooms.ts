/* @layer bridge-wasm @kind logic */
import { DUNGEON_MODULE } from '../live-scene.constants';
import type { Arrival, LiveFrame } from '../live-scene.type';
import { createRoomKeeper } from './create-room-keeper';
import { KEPT_ROOMS } from './joined-rooms.constants';
import type { KeptRoom, RoomKeeper, SeenRoom } from './joined-rooms.type';

const keeperOf = (keepers: Map<number, RoomKeeper>, index: number, arrival: Arrival): RoomKeeper => {
  const keeper = keepers.get(index) ?? createRoomKeeper(index, arrival);
  keepers.delete(index);
  keepers.set(index, keeper);
  return keeper;
};

const followRooms = (keepers: Map<number, RoomKeeper>, frame: LiveFrame, seen: readonly SeenRoom[], arrival: Arrival): readonly KeptRoom[] => {
  const beside: LiveFrame = { ...frame, core: { ...frame.core, mainModule: DUNGEON_MODULE, submodule: 0 } }, now = { hasBuilt: false };
  const kept = seen.map((one): KeptRoom => {
    const { room, isPlayed } = one, keeper = keeperOf(keepers, room.index, arrival);
    if (isPlayed && !keeper.isPlayed && !keeper.state.scene) arrival.start();
    keeper.isPlayed = isPlayed;
    const isWaiting = !keeper.state.scene || keeper.state.coming !== null;
    if (isPlayed || !isWaiting || !now.hasBuilt) keeper.build(isPlayed ? frame : beside, room);
    now.hasBuilt ||= isWaiting;
    return { seen: one, keeper };
  });
  for (const old of [...keepers.keys()].slice(0, -Math.max(KEPT_ROOMS, seen.length))) keepers.delete(old);
  return kept;
};

export { followRooms };
