/* @layer bridge-wasm @kind logic */
import type { DungeonRecord } from '@rotp/game-data';
import { applyWrites, dungeonChecks, prizeWrites } from '../writers';
import { collectCheck } from './collect-check';
import type { PresetWork } from './preset.type';

const clearDungeon = (work: PresetWork, dungeon: DungeonRecord): void => {
  const checks = dungeonChecks(dungeon);
  const isEvent = ({ kind }: (typeof checks)[number]): boolean => kind === 'event';
  for (const check of checks.filter((record) => !isEvent(record))) collectCheck(work, check);
  applyWrites(work.scratch, prizeWrites(dungeon, work.scratch, true));
  for (const event of checks.filter(isEvent)) collectCheck(work, event);
};

export { clearDungeon };
