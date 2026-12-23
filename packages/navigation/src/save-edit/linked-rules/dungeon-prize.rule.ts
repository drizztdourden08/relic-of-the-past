/* @layer bridge-wasm @kind logic */
import { readField } from '@rotp/game-core';
import type { SaveWarning, WarnBlock } from '@rotp/game-core';
import { all } from '@rotp/game-data';
import type { CheckId, DungeonRecord } from '@rotp/game-data';
import { blockCompletedChecks } from '../writers/block-completed-checks';
import { prizeFieldOf } from '../writers/prize-field-of';
import type { LinkedRule } from './linked-rule.type';
import { PRIZE_WITHOUT_BOSS } from './linked-rules.constants';

const markOf = (block: Uint8Array, dungeon: DungeonRecord, done: () => ReadonlySet<CheckId>): SaveWarning[] => {
  const prize = prizeFieldOf(dungeon);
  const { bossCheckId } = dungeon;
  if (prize === null || bossCheckId === undefined || readField(block, prize) === 0 || done().has(bossCheckId)) return [];
  return [{ fieldId: prize.id, offset: prize.offset, code: PRIZE_WITHOUT_BOSS }];
};

/** A pendant or crystal held while its dungeon's boss still stands. The tracker is read only when a reward is held. */
const warn: WarnBlock = (block) => {
  let completed: ReadonlySet<CheckId> | null = null;
  const done = (): ReadonlySet<CheckId> => {
    completed ??= blockCompletedChecks(block);
    return completed;
  };
  return all('dungeon').flatMap((dungeon) => markOf(block, dungeon, done));
};

const dungeonPrizeRule: LinkedRule = { id: 'dungeon-prize', warn };

export { dungeonPrizeRule };
