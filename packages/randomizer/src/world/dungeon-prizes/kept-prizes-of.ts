/* @layer shared-game @kind logic */
import { isLedOff, settingOfPlace, settingOfValues } from '../setting-pattern';
import { PRIZE_BLOCK } from './prize-block.constants';
import { PRIZE_PLACES } from './prize-places.constants';
import type { LocationKey } from '../location-key';
import type { PartialOptionValues } from '../options.type';

const keptPrizesOf = (values: PartialOptionValues): readonly LocationKey[] => {
  const setting = settingOfValues(PRIZE_BLOCK, values);
  if (isLedOff(PRIZE_BLOCK, setting)) return [];
  return PRIZE_PLACES.filter(({ id }) => settingOfPlace(setting, id).way === 'original').map(({ slot }) => slot);
};

export { keptPrizesOf };
