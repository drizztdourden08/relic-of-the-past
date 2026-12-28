/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import { DUNGEON_NOTICE_RULES } from './dungeon-notice-rules.constants';
import type { DungeonNoticeSource } from './dungeon-notices.type';

const withDungeonNotices = (completed: Set<CheckId>, source: Omit<DungeonNoticeSource, 'completed'>): Set<CheckId> => {
  for (const { id, derivedDungeon } of all('check')) {
    if (derivedDungeon?.rule === undefined || completed.has(id)) continue;
    const isMet = DUNGEON_NOTICE_RULES[derivedDungeon.rule];
    if (isMet(derivedDungeon.dungeonId, { ...source, completed })) completed.add(id);
  }
  return completed;
};

export { withDungeonNotices };
