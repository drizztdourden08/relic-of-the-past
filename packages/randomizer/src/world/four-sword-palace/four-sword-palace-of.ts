/* @layer shared-game @kind logic */
import { FOUR_SWORD_PALACE_KEY } from './four-sword-palace.constants';
import type { RandomizerOptionsSnapshot } from '../options.type';

const fourSwordPalaceOf = (values: RandomizerOptionsSnapshot['values']): boolean =>
  values[FOUR_SWORD_PALACE_KEY] === true;

export { fourSwordPalaceOf };
