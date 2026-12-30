/* @layer shared-game @kind logic */
import { FOUR_SWORD_PALACE_KEY } from './four-sword-palace.constants';
import type { PartialOptionValues } from '../options.type';

const fourSwordPalaceOf = (values: PartialOptionValues): boolean =>
  values[FOUR_SWORD_PALACE_KEY] === true;

export { fourSwordPalaceOf };
