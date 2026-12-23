/* @layer renderer-components @kind logic */
import type { ChangeRequest } from '@rotp/game-core';
import { dungeonPlan } from '@rotp/navigation';
import type { DungeonPlanMode } from '@rotp/navigation';
import type { DungeonRowModel } from '../DungeonsTab.type';

const namedDungeonPlan = ({ dungeon, name }: DungeonRowModel, mode: DungeonPlanMode, block: Uint8Array): ChangeRequest | null => {
  const plan = dungeonPlan(dungeon, mode, block);
  return plan.writes.length === 0 ? null : { ...plan, labelArgs: { dungeon: name } };
};

export { namedDungeonPlan };
