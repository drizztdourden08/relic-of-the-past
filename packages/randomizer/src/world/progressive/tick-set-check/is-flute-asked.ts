/* @layer shared-game @kind logic */
import { ACCESSIBILITY_KEY } from '../../accessibility/accessibility-from-snapshot';
import { START_FLUTE_KEY } from './is-flute-asked.constants';
import type { PartialOptionValues } from '../../options.type';

const isFluteAsked = (values: PartialOptionValues): boolean =>
  values[ACCESSIBILITY_KEY] !== 'minimal' && Number(values[START_FLUTE_KEY] ?? 0) === 0;

export { isFluteAsked };
