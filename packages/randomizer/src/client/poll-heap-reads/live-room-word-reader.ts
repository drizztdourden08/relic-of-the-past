/* @layer bridge-wasm @kind logic */
import { PALACE_FIRST_ROOM } from './poll-heap-reads.constants';
import type { RoomWordSource } from './poll-heap-reads.type';

const liveRoomWordReader = ({ heap, roomPtr, livePtr, palacePtr }: RoomWordSource): ((roomId: number) => number) => {
  const wordAt = (offset: number): number => (heap[offset] ?? 0) | ((heap[offset + 1] ?? 0) << 8);
  const liveRoomId = livePtr ? wordAt(livePtr) : -1;
  const liveFlags = livePtr ? wordAt(livePtr + 2) : 0;
  const savedWord = (roomId: number): number => {
    if (roomId < PALACE_FIRST_ROOM) return wordAt(roomPtr + roomId * 2);
    return palacePtr ? wordAt(palacePtr + (roomId - PALACE_FIRST_ROOM) * 2) : 0;
  };
  return (roomId) => (roomId === liveRoomId ? savedWord(roomId) | liveFlags : savedWord(roomId));
};

export { liveRoomWordReader };
