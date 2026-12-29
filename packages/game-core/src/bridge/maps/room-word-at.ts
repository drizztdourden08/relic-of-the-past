/* @layer bridge-wasm @kind logic */
import { PALACE_FIRST_ROOM, PALACE_ROOM_COUNT, ROOM_COUNT } from './map-memory.constants';

const roomWordAt = (room: number): number | null => {
  if (room >= 0 && room < ROOM_COUNT) return room;
  const palace = room - PALACE_FIRST_ROOM;
  return palace >= 0 && palace < PALACE_ROOM_COUNT ? ROOM_COUNT + palace : null;
};

export { roomWordAt };
