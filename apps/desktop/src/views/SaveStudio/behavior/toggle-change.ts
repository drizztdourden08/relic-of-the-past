/* @layer renderer-components @kind logic */
import type { ChangeRequest } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';
import { checkWritesOf } from '@rotp/navigation';
import { checkName } from '@app/game/record-text';
import { CHECK_DONE_KEY, CHECK_NOT_DONE_KEY } from '../SaveStudio.constants';

const toggleChange = (check: CheckRecord, block: Uint8Array, done: boolean): ChangeRequest | null => {
  const plan = checkWritesOf(check, block, done);
  if ('refusal' in plan || plan.writes.length === 0) return null;
  return { cause: 'edit', labelKey: done ? CHECK_DONE_KEY : CHECK_NOT_DONE_KEY, labelArgs: { name: checkName(check) }, writes: plan.writes };
};

export { toggleChange };
