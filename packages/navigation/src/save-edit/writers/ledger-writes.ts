/* @layer bridge-wasm @kind logic */
import { SRM_EVENT_LEDGER, blockOffsetOf, mirror } from '@rotp/game-core';
import { BIT_INDEX_MASK, BIT_INDEX_SHIFT, BYTE_MASK } from './writers.constants';
import type { FactWriter } from './write-plan.type';

const ledgerWrites: FactWriter = ({ eventBit }, block, done) => {
  if (eventBit === undefined) return null;
  const index = eventBit >> BIT_INDEX_SHIFT;
  if (index >= mirror.SRM_EVENT_LEDGER_COUNT) return 'no-detection';
  const offset = blockOffsetOf(SRM_EVENT_LEDGER) + index;
  const bit = 1 << (eventBit & BIT_INDEX_MASK);
  const byte = block[offset] ?? 0;
  return [{ offset, after: (done ? byte | bit : byte & ~bit) & BYTE_MASK }];
};

export { ledgerWrites };
