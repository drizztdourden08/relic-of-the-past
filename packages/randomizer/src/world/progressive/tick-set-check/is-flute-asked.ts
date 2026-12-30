/* @layer shared-game @kind logic */
import { ACCESSIBILITY_KEY } from '../../accessibility/accessibility-from-snapshot';
import type { PartialOptionValues } from '../../options.type';

const START_FLUTE_KEY = 'gear_ocarina_from';

// Only the bird reaches Misery Mire, so a seed in which every place counts needs a flute, found or in hand from the start.
const isFluteAsked = (values: PartialOptionValues): boolean =>
  values[ACCESSIBILITY_KEY] !== 'minimal' && Number(values[START_FLUTE_KEY] ?? 0) === 0;

export { isFluteAsked };
