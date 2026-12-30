/* @layer shared-game @kind logic */
import { ProgressiveTierError } from './progressive-tier-error';
import { unrollableTickSetReasons } from './unrollable-tick-set-reasons';
import type { PartialOptionValues } from '../../options.type';
import type { ProgressiveSetting } from '../progressive.type';

const assertRollableTickSet = (setting: ProgressiveSetting, values: PartialOptionValues): void => {
  const reasons = unrollableTickSetReasons(setting, values);
  if (reasons.length > 0) throw new ProgressiveTierError(reasons);
};

export { assertRollableTickSet };
