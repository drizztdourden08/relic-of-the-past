/* @layer bridge-wasm @kind logic */
import type { CheckGameId } from '@rotp/game-data';
import type { CheckDetection } from '../client/check-detection';
import { CHEST_MASK_BASE } from '../client/check-detection/check-detection.constants';
import type { RoomSlot } from './cheat-check-mark.type';
import { ROOM_SLOT_COUNT } from './cheat-check-mark.constants';

const slotOfMask = (mask: number): number | undefined =>
  Array.from({ length: ROOM_SLOT_COUNT }, (_, slot) => slot).find((slot) => CHEST_MASK_BASE << slot === mask);

const roomSlotOf = (gameId: CheckGameId, detection: CheckDetection): RoomSlot | null => {
  const { roomFlag } = gameId;
  if (roomFlag !== undefined) return roomFlag;
  if (detection.mode !== 'room-mask') return null;
  const chestIndex = slotOfMask(detection.mask);
  return chestIndex === undefined ? null : { roomId: detection.roomId, chestIndex };
};

export { roomSlotOf };
