/* @layer renderer-components @kind logic */
import type { ChangeRequest } from '@rotp/game-core';
import { checksPlan } from '@rotp/navigation';
import type { ChecksChangeParams } from './studio-tab.type';

const checksChange = ({ checks, done, block, labelKey, labelArgs }: ChecksChangeParams): ChangeRequest | null => {
  const { writes } = checksPlan(checks, done, block);
  return writes.length === 0 ? null : { cause: 'bulk', labelKey, labelArgs, writes };
};

export { checksChange };
