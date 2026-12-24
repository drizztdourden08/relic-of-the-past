/* @layer bridge-wasm @kind logic */
import { ROOM_FLAGS_BASE } from '@rotp/game-core';
import type { DungeonRecord } from '@rotp/game-data';
import { applyWrites } from './apply-writes';
import { clearableChecks } from './clearable-checks';
import { dungeonChecks } from './dungeon-checks';
import { dungeonRoomIds } from './dungeon-room-ids';
import { markChecks } from './mark-checks';
import { markDungeonParts } from './mark-dungeon-parts';
import { prizeWrites } from './prize-writes';
import { WORD_WIDTH } from './writers.constants';
import type { DungeonPlanMode } from './write-plan.type';

const clearRooms = (scratch: Uint8Array, dungeon: DungeonRecord): void => {
  for (const roomId of dungeonRoomIds(dungeon)) {
    const offset = ROOM_FLAGS_BASE + roomId * WORD_WIDTH;
    scratch.fill(0, offset, offset + WORD_WIDTH);
  }
};

const markDungeon = (scratch: Uint8Array, dungeon: DungeonRecord, mode: DungeonPlanMode): void => {
  const done = mode === 'complete';
  markDungeonParts(scratch, dungeon, done);
  markChecks(scratch, done ? clearableChecks(dungeon, scratch) : dungeonChecks(dungeon).reverse(), done);
  applyWrites(scratch, prizeWrites(dungeon, scratch, done));
  if (!done) clearRooms(scratch, dungeon);
};

export { markDungeon };
