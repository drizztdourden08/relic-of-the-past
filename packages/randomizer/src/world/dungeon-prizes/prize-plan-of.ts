/* @layer shared-game @kind logic */
import { PRIZE_ITEMS } from '../pool/prize-items.constants';
import { PRIZE_LOCATIONS, VANILLA_PRIZES } from '../scope-tables';
import { isLedOff, settingOfValues } from '../setting-pattern';
import { fixedPrizesOf } from './fixed-prizes-of';
import { PRIZE_BLOCK } from './prize-block.constants';
import { prizeGroupsOf } from './prize-groups-of';
import type { PartialOptionValues } from '../options.type';
import type { PrizePlan } from './dungeon-prizes.type';

const prizePlanOf = (values: PartialOptionValues): PrizePlan => {
  const setting = settingOfValues(PRIZE_BLOCK, values);
  if (isLedOff(PRIZE_BLOCK, setting)) return { fixed: VANILLA_PRIZES, groups: [] };
  const fixed = fixedPrizesOf(setting);
  const taken = new Set(fixed.values());
  const slots = [...PRIZE_LOCATIONS].filter((slot) => !fixed.has(slot));
  return { fixed, groups: prizeGroupsOf(slots, PRIZE_ITEMS.filter((item) => !taken.has(item)), setting.common.alike) };
};

export { prizePlanOf };
