/* @layer bridge-wasm @kind logic */
import type { ChangeRequest } from '@rotp/game-core';
import type { DungeonRecord } from '@rotp/game-data';
import { dungeonsPlan } from './dungeons-plan';
import { DUNGEON_LABEL_KEY } from './writers.constants';
import type { DungeonPlanMode } from './write-plan.type';

const dungeonPlan = (dungeon: DungeonRecord, mode: DungeonPlanMode, block: Uint8Array): ChangeRequest => ({
  ...dungeonsPlan([dungeon], mode, block, DUNGEON_LABEL_KEY[mode]),
  labelArgs: { dungeon: dungeon.name },
});

export { dungeonPlan };
