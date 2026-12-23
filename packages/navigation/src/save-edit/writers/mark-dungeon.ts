/* @layer bridge-wasm @kind logic */
import { ROOM_FLAGS_BASE } from '@rotp/game-core';
import type { DungeonRecord } from '@rotp/game-data';
import { applyWrites } from './apply-writes';
import { dungeonChecks } from './dungeon-checks';
import { dungeonRoomIds } from './dungeon-room-ids';
import { markChecks } from './mark-checks';
import { prizeWrites } from './prize-writes';
import { WORD_WIDTH } from './writers.constants';
import type { DungeonPlanMode } from './write-plan.type';

const clearRooms = (scratch: Uint8Array, dungeon: DungeonRecord): void => {
  for (const roomId of dungeonRoomIds(dungeon)) {
    const offset = ROOM_FLAGS_BASE + roomId * WORD_WIDTH;
    scratch.fill(0, offset, offset + WORD_WIDTH);
  }
};

/**
 * Marks a working copy as the dungeon cleared, or as never entered. Complete sets what a
 * real clear leaves: every chest, key and event of the dungeon that can be written, the
 * boss, and the pendant or crystal. Reset clears the same set and the dungeon's room words.
 */
const markDungeon = (scratch: Uint8Array, dungeon: DungeonRecord, mode: DungeonPlanMode): void => {
  const done = mode === 'complete';
  const checks = dungeonChecks(dungeon);
  markChecks(scratch, done ? checks : [...checks].reverse(), done);
  applyWrites(scratch, prizeWrites(dungeon, scratch, done));
  if (!done) clearRooms(scratch, dungeon);
};

export { markDungeon };
