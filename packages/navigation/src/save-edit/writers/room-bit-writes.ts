/* @layer bridge-wasm @kind logic */
import { ROOM_FLAGS_BASE } from '@rotp/game-core';
import type { CheckGameId } from '@rotp/game-data';
import { CHEST_OPEN_MASKS } from '../../tracker/check-facts/check-facts.constants';
import { BLOCK_ROOM_COUNT, BYTE_BITS, BYTE_MASK, WORD_WIDTH } from './writers.constants';
import type { FactWriter } from './write-plan.type';

const roomTarget = ({ roomId, chestIndex, mask, roomFlag }: CheckGameId): { roomId: number; mask: number } | null => {
  if (roomFlag !== undefined) return { roomId: roomFlag.roomId, mask: CHEST_OPEN_MASKS[roomFlag.chestIndex] ?? 0 };
  if (roomId === undefined) return null;
  if (chestIndex !== undefined) return { roomId, mask: CHEST_OPEN_MASKS[chestIndex] ?? 0 };
  return mask === undefined ? null : { roomId, mask };
};

/** The room word of a check, with the bits the tracker reads set or cleared. */
const roomBitWrites: FactWriter = (gameId, block, done) => {
  const target = roomTarget(gameId);
  if (target === null) return null;
  if (target.roomId >= BLOCK_ROOM_COUNT) return 'second-bank';
  if (target.mask === 0) return 'no-detection';
  const offset = ROOM_FLAGS_BASE + target.roomId * WORD_WIDTH;
  const word = (block[offset] ?? 0) | ((block[offset + 1] ?? 0) << BYTE_BITS);
  const after = done ? word | target.mask : word & ~target.mask;
  return [{ offset, after: after & BYTE_MASK }, { offset: offset + 1, after: (after >> BYTE_BITS) & BYTE_MASK }];
};

export { roomBitWrites };
