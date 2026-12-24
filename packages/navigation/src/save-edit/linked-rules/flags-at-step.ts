/* @layer bridge-wasm @kind logic */
import { NEW_FILE_STEP, RESCUED_STEP, UNCLE_LEFT, UNCLE_MET, ZELDA_BROUGHT } from './story-state.constants';

const flagsAtStep = (step: number, flags: number): number => {
  if (step === NEW_FILE_STEP) return flags & ~(UNCLE_MET | ZELDA_BROUGHT);
  const met = flags | UNCLE_LEFT | UNCLE_MET;
  return step < RESCUED_STEP ? met & ~ZELDA_BROUGHT : met | ZELDA_BROUGHT;
};

export { flagsAtStep };
