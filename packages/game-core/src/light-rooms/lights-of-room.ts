/* @layer bridge-wasm @kind logic */
import { roomLightsOf } from '@rotp/game-data/light-data';
import { lightRoomOf } from './light-room-of';
import { lightRooms } from './light-rooms';

const lightsOfRoom = (room: number): ReturnType<typeof roomLightsOf> => {
  const found = roomLightsOf(lightRoomOf(room));
  return found && lightRooms.added.get(room)?.isBare === true ? { ...found, lights: [], painted: null } : found;
};

export { lightsOfRoom };
