/* @layer renderer-components @kind logic */
import type { SettleLinks } from '@rotp/game-core';

/** One settle step out of a list: each one sees the block as the ones before it left it. */
const settleAll = (list: readonly SettleLinks[]): SettleLinks => (block, writes) => {
  const scratch = block.slice();
  return list.flatMap((settle) => {
    const linked = settle(scratch, writes);
    linked.forEach(({ offset, after }) => { scratch[offset] = after; });
    return linked;
  });
};

export { settleAll };
