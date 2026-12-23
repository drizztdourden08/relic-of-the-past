/* @layer renderer-components @kind logic */
import type { NewChange } from '@rotp/game-core';
import { dungeonPlan } from '@rotp/navigation';
import type { DungeonPlanMode } from '@rotp/navigation';
import type { DungeonRowModel } from '../DungeonsTab.type';

/** Complete or Reset of one dungeon as one change, named in the reader's language; null when the file already matches. */
const namedDungeonPlan = ({ dungeon, name }: DungeonRowModel, mode: DungeonPlanMode, block: Uint8Array): NewChange | null => {
  const plan = dungeonPlan(dungeon, mode, block);
  return plan.writes.length === 0 ? null : { ...plan, labelArgs: { dungeon: name } };
};

export { namedDungeonPlan };
