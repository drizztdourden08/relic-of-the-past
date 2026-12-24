/* @layer bridge-wasm @kind logic */
import type { ByteWrite } from '@rotp/game-core';
import { AGAHNIM_BEATEN_STEP, AGAHNIM_LEDGER_BIT, AGAHNIM_LEDGER_OFFSET, STORY_OFFSET } from './linked-rules.constants';

const turnAt = (writes: readonly ByteWrite[], at: number, isBeaten: (byte: number) => boolean): boolean | null => {
  const write = writes.find(({ offset }) => offset === at);
  if (write === undefined || isBeaten(write.before) === isBeaten(write.after)) return null;
  return isBeaten(write.after);
};

const agahnimTurn = (writes: readonly ByteWrite[]): boolean | null => (
  turnAt(writes, AGAHNIM_LEDGER_OFFSET, (byte) => (byte & AGAHNIM_LEDGER_BIT) !== 0)
    ?? turnAt(writes, STORY_OFFSET, (step) => step >= AGAHNIM_BEATEN_STEP)
);

export { agahnimTurn };
