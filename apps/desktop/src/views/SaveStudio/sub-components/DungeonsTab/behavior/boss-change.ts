/* @layer renderer-components @kind logic */
import type { ChangeRequest } from '@rotp/game-core';
import { checkWritesOf } from '@rotp/navigation';
import { BOSS_OFF_KEY, BOSS_ON_KEY } from '../DungeonsTab.constants';
import type { DungeonRowModel } from '../DungeonsTab.type';

const bossChange = ({ boss, name }: DungeonRowModel, block: Uint8Array, done: boolean): ChangeRequest | null => {
  if (boss === null) return null;
  const plan = checkWritesOf(boss, block, done);
  if ('refusal' in plan || plan.writes.length === 0) return null;
  return { cause: 'edit', labelKey: done ? BOSS_ON_KEY : BOSS_OFF_KEY, labelArgs: { dungeon: name }, writes: plan.writes };
};

export { bossChange };
