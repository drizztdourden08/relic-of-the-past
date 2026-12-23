/* @layer renderer-components @kind logic */
import type { LabelArgs, ChangeRequest } from '@rotp/game-core';
import { dungeonsPlan } from '@rotp/navigation';
import type { DungeonPlanMode } from '@rotp/navigation';
import type { DungeonRowModel } from '../DungeonsTab.type';

interface RowsPlanParams {
  rows: readonly DungeonRowModel[];
  mode: DungeonPlanMode;
  block: Uint8Array;
  labelKey: string;
  labelArgs?: LabelArgs;
}

const rowsPlan = ({ rows, mode, block, labelKey, labelArgs }: RowsPlanParams): ChangeRequest | null => {
  const plan = dungeonsPlan(rows.map(({ dungeon }) => dungeon), mode, block, labelKey);
  return plan.writes.length === 0 ? null : { ...plan, labelArgs };
};

export { rowsPlan };
