/* @layer bridge-wasm @kind logic */
import type { DungeonRecord } from '@rotp/game-data';
import { applyWrites, dungeonChecks, prizeWrites } from '../writers';
import { collectCheck } from './collect-check';
import { collectMetEvents } from './collect-met-events';
import type { PresetWork } from './preset.type';

/**
 * Leaves a dungeon as a real clear does: every chest, key and boss collected with its
 * items, the pendant or crystal held, and the dungeon's events whose needs are then met.
 * An event of the dungeon that waits on a later part of the story stays open.
 */
const clearDungeon = (work: PresetWork, dungeon: DungeonRecord): void => {
  const checks = dungeonChecks(dungeon);
  for (const check of checks) {
    if (check.kind !== 'event') collectCheck(work, check);
  }
  applyWrites(work.scratch, prizeWrites(dungeon, work.scratch, true));
  collectMetEvents(work, checks.filter(({ kind }) => kind === 'event'));
};

export { clearDungeon };
