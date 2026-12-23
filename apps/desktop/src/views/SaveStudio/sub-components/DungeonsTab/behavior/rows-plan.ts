/* @layer renderer-components @kind logic */
import type { LabelArgs, NewChange } from '@rotp/game-core';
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

/** Complete or Reset of several dungeons as one change; null when the file already matches. */
const rowsPlan = ({ rows, mode, block, labelKey, labelArgs }: RowsPlanParams): NewChange | null => {
  const plan = dungeonsPlan(rows.map(({ dungeon }) => dungeon), mode, block, labelKey);
  return plan.writes.length === 0 ? null : { ...plan, labelArgs };
};

export { rowsPlan };
