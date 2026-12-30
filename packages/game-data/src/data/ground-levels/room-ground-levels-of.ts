/* @layer shared-game-data @kind logic */
import { ROOM_GROUND_FILES } from './ground-levels.constants';
import type { RoomGroundCell, RoomGroundLevels } from './ground-levels.type';
import { readGroundLevels } from './read-ground-levels';

const roomGroundLevelsOf = (room: number): RoomGroundLevels | null => {
  const entry = Object.values(ROOM_GROUND_FILES)[0]?.rooms[room];
  if (!entry) return null;
  const { upper, lower } = entry;
  return {
    upper: readGroundLevels<RoomGroundCell>(upper),
    lower: lower ? readGroundLevels<RoomGroundCell>(lower) : null,
  };
};

export { roomGroundLevelsOf };
