/* @layer renderer-components @kind logic */
import type { SettleLinks } from '@rotp/game-core';

const settleAll = (list: readonly SettleLinks[]): SettleLinks => (block, writes) => {
  const scratch = block.slice();
  return list.flatMap((settle) => {
    const linked = settle(scratch, writes);
    linked.forEach(({ offset, after }) => { scratch[offset] = after; });
    return linked;
  });
};

export { settleAll };
