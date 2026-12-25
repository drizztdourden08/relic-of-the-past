/* @layer shared-game @kind logic */
import { DEFAULT_HINTS, HINTS_KEY } from './telepathic-hints.constants';
import type { RandomizerOptionsSnapshot } from '../options.type';
import type { HintsMode } from './telepathic-hints.type';

const hintsModeOfValues = (values: RandomizerOptionsSnapshot['values']): HintsMode => {
  const mode = values[HINTS_KEY];
  return mode === 'on' || mode === 'full' ? mode : DEFAULT_HINTS;
};

export { hintsModeOfValues };
