/* @layer renderer-components @kind logic */
import type { NewChange } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';
import { checkWritesOf } from '@rotp/navigation';
import { checkName } from '@app/game/record-text';

const DONE_KEY = 'save-studio-checks:change.done';

const NOT_DONE_KEY = 'save-studio-checks:change.not-done';

/** The change that marks one check or event done or not done; null when it is refused or already so. */
const toggleChange = (check: CheckRecord, block: Uint8Array, done: boolean): NewChange | null => {
  const plan = checkWritesOf(check, block, done);
  if ('refusal' in plan || plan.writes.length === 0) return null;
  return { cause: 'edit', labelKey: done ? DONE_KEY : NOT_DONE_KEY, labelArgs: { name: checkName(check) }, writes: plan.writes };
};

export { toggleChange };
