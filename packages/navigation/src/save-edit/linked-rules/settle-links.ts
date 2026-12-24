/* @layer bridge-wasm @kind logic */
import type { ByteWrite, SettleLinks } from '@rotp/game-core';
import { applyWrites } from '../writers';
import { ALL_RULES } from './all-rules.constants';

const settleLinks: SettleLinks = (block, writes) => {
  const scratch = block.slice();
  const linked: ByteWrite[] = [];
  for (const { settle } of ALL_RULES) {
    const added = settle?.(scratch, [...writes, ...linked]) ?? [];
    applyWrites(scratch, added);
    linked.push(...added);
  }
  return [...new Set(linked.map(({ offset }) => offset))].flatMap((offset) => {
    const before = block[offset] ?? 0;
    const after = scratch[offset] ?? 0;
    return before === after ? [] : [{ offset, before, after }];
  });
};

export { settleLinks };
