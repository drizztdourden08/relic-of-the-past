/* @layer shared-game-data @kind logic */
import { readRoomLight } from './read-room-light';
import { ROOM_LIGHT_FILES } from './room-lights.constants';
import type { RoomLights } from './room-lights.type';

const roomLightsOf = (room: number): RoomLights | null => {
  const file = Object.values(ROOM_LIGHT_FILES)[0];
  const entry = file?.rooms[room];
  if (!file || !entry) return null;
  const { place, isDark = false, painted = null, lights } = entry;
  return { place, isDark, painted, lights: lights.flatMap((row) => readRoomLight(file.drawings, row)) };
};

export { roomLightsOf };
