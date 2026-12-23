/* @layer bridge-wasm @kind logic */
import { OW_EVENT_BASE, PROGRESS_OFFSETS, ROOM_FLAGS_BASE, SRM_EVENT_LEDGER, blockOffsetOf } from '@rotp/game-core';
import type { ProgressReaders } from '../../tracker/completed-checks-core.type';
import { blockInventory } from './block-inventory';
import { BYTE_BITS, WORD_WIDTH } from './writers.constants';

/** The tracker's readers over one save block, items included, so a draft is judged as the saved file would be. */
const blockReaders = (block: Uint8Array): ProgressReaders => {
  const at = (offset: number): number => block[offset] ?? 0;
  return {
    readRoomWord: (roomId) => at(ROOM_FLAGS_BASE + roomId * WORD_WIDTH) | (at(ROOM_FLAGS_BASE + roomId * WORD_WIDTH + 1) << BYTE_BITS),
    readOwByte: (owScreen) => at(OW_EVENT_BASE + owScreen),
    readProgByte: (bufferIndex) => {
      const offset = PROGRESS_OFFSETS[bufferIndex] ?? null;
      return offset === null ? 0 : at(offset);
    },
    readEventByte: (byteIndex) => at(blockOffsetOf(SRM_EVENT_LEDGER) + byteIndex),
    inventory: blockInventory(block),
  };
};

export { blockReaders };
