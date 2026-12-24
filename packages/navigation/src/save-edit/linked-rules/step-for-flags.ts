/* @layer bridge-wasm @kind logic */
import type { ByteChange } from './linked-rule.type';
import { NEW_FILE_STEP, RESCUED_STEP, UNCLE_MET, UNCLE_STEP, ZELDA_BROUGHT } from './story-state.constants';

const stepForFlags = (step: number, { before, after }: ByteChange): number => {
  const gained = after & ~before;
  const lost = before & ~after;
  if ((gained & ZELDA_BROUGHT) !== 0) return Math.max(step, RESCUED_STEP);
  if ((gained & UNCLE_MET) !== 0) return Math.max(step, UNCLE_STEP);
  return (lost & UNCLE_MET) !== 0 && step === UNCLE_STEP ? NEW_FILE_STEP : step;
};

export { stepForFlags };
