/* @layer renderer-components @kind logic */
import type { ChangeRequest } from '@rotp/game-core';
import { dungeonsPlan } from '@rotp/navigation';
import type { RowsPlanParams } from '../DungeonsTab.type';

const rowsPlan = ({ rows, mode, block, labelKey, labelArgs }: RowsPlanParams): ChangeRequest | null => {
  const plan = dungeonsPlan(rows.map(({ dungeon }) => dungeon), mode, block, labelKey);
  return plan.writes.length === 0 ? null : { ...plan, labelArgs };
};

export { rowsPlan };
