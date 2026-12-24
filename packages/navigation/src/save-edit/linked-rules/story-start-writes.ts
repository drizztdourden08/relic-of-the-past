/* @layer bridge-wasm @kind logic */
import type { ByteWrite } from '@rotp/game-core';
import type { ByteChange } from './linked-rule.type';
import { DARK_WORLD_OFFSET } from './linked-rules.constants';
import { linkedWrite } from './linked-write';
import {
  HOUSE_START, NEW_FILE_STEP, OLD_MAN_START, RESCUED_STEP, SANCTUARY_START, START_OFFSET, UNCLE_LEFT, UNCLE_START,
} from './story-state.constants';

const storyStartWrites = (block: Uint8Array, writes: readonly ByteWrite[], step: ByteChange, flags: number): ByteWrite[] => {
  if (step.after === NEW_FILE_STEP && (flags & UNCLE_LEFT) === 0) {
    return [...linkedWrite(block, writes, START_OFFSET, HOUSE_START), ...linkedWrite(block, writes, DARK_WORLD_OFFSET, 0)];
  }
  const rose = step.after > step.before && step.before < RESCUED_STEP;
  if (!rose || block[START_OFFSET] === OLD_MAN_START) return [];
  return linkedWrite(block, writes, START_OFFSET, step.after >= RESCUED_STEP ? SANCTUARY_START : UNCLE_START);
};

export { storyStartWrites };
