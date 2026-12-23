/* @layer renderer-components @kind logic */
import type { ChangeRequest } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';
import { checkWritesOf } from '@rotp/navigation';
import { checkName } from '@app/game/record-text';

const DONE_KEY = 'save-studio-checks:change.done';

const NOT_DONE_KEY = 'save-studio-checks:change.not-done';

const toggleChange = (check: CheckRecord, block: Uint8Array, done: boolean): ChangeRequest | null => {
  const plan = checkWritesOf(check, block, done);
  if ('refusal' in plan || plan.writes.length === 0) return null;
  return { cause: 'edit', labelKey: done ? DONE_KEY : NOT_DONE_KEY, labelArgs: { name: checkName(check) }, writes: plan.writes };
};

export { toggleChange };
