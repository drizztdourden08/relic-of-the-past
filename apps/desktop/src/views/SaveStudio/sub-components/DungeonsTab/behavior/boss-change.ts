/* @layer renderer-components @kind logic */
import type { NewChange } from '@rotp/game-core';
import { checkWritesOf } from '@rotp/navigation';
import { BOSS_OFF_KEY, BOSS_ON_KEY } from '../DungeonsTab.constants';
import type { DungeonRowModel } from '../DungeonsTab.type';

/** The change that marks a dungeon's boss beaten or standing; null when the boss has no flag to write. */
const bossChange = ({ boss, name }: DungeonRowModel, block: Uint8Array, done: boolean): NewChange | null => {
  if (boss === null) return null;
  const plan = checkWritesOf(boss, block, done);
  if ('refusal' in plan || plan.writes.length === 0) return null;
  return { cause: 'edit', labelKey: done ? BOSS_ON_KEY : BOSS_OFF_KEY, labelArgs: { dungeon: name }, writes: plan.writes };
};

export { bossChange };
