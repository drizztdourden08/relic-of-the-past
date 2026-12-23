/* @layer renderer-components @kind logic */
import { fieldsAtOffset, OW_EVENT_BASE, PROGRESS_OFFSETS, ROOM_FLAGS_BASE } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';

const ROOM_WORD_BYTES = 2;

const offsetOf = ({ gameId }: CheckRecord): number | null => {
  const { roomId, roomFlag, owScreen, bufferIndex } = gameId;
  const room = roomFlag?.roomId ?? roomId;
  if (room !== undefined) return ROOM_FLAGS_BASE + room * ROOM_WORD_BYTES;
  if (owScreen !== undefined) return OW_EVENT_BASE + owScreen;
  return bufferIndex === undefined ? null : PROGRESS_OFFSETS[bufferIndex] ?? null;
};

/** The field of the byte a check's record reads, for a jump to it; null when the record names no byte of the file or no field sits there. */
const rawFieldOf = (check: CheckRecord): string | null => {
  const offset = offsetOf(check);
  if (offset === null) return null;
  const [field] = fieldsAtOffset(offset);
  return field?.id ?? null;
};

export { rawFieldOf };
