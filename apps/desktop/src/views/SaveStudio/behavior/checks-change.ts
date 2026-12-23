/* @layer renderer-components @kind logic */
import type { LabelArgs, NewChange } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';
import { checksPlan } from '@rotp/navigation';

interface ChecksChangeParams {
  checks: readonly CheckRecord[];
  done: boolean;
  block: Uint8Array;
  labelKey: string;
  labelArgs?: LabelArgs;
}

/** One change that marks a list of checks and events in order, the refused ones left out; null when nothing moves. */
const checksChange = ({ checks, done, block, labelKey, labelArgs }: ChecksChangeParams): NewChange | null => {
  const { writes } = checksPlan(checks, done, block);
  return writes.length === 0 ? null : { cause: 'bulk', labelKey, labelArgs, writes };
};

export { checksChange };
