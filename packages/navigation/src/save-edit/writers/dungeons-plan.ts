/* @layer bridge-wasm @kind logic */
import type { NewChange } from '@rotp/game-core';
import type { DungeonRecord } from '@rotp/game-data';
import { diffWrites } from './diff-writes';
import { guardWrites } from './guard-writes';
import { markDungeon } from './mark-dungeon';
import type { DungeonPlanMode } from './write-plan.type';

/** One change that completes or resets each dungeon of the list, in order. */
const dungeonsPlan = (dungeons: readonly DungeonRecord[], mode: DungeonPlanMode, block: Uint8Array, labelKey: string): NewChange => {
  const scratch = block.slice();
  for (const dungeon of dungeons) markDungeon(scratch, dungeon, mode);
  return { cause: 'bulk', labelKey, writes: guardWrites(diffWrites(block, scratch)) };
};

export { dungeonsPlan };
