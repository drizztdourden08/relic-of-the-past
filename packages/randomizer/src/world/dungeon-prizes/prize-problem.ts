/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { PRIZE_ITEMS } from '../pool/prize-items.constants';
import { isLedOff, settingOfPlace } from '../setting-pattern';
import { fixedPrizesOf } from './fixed-prizes-of';
import { PRIZE_PLACES } from './prize-places.constants';
import { prizeGroupsOf } from './prize-groups-of';
import type { BlockSetting } from '../setting-pattern';

const prizeProblem = (setting: BlockSetting): Text | null => {
  if (isLedOff({ lead: 'shuffle' }, setting)) return null;
  const fixed = fixedPrizesOf(setting);
  if (PRIZE_PLACES.some(({ id, slot }) => settingOfPlace(setting, id).way === 'chosen' && !fixed.has(slot))) {
    return msg('randomizer-world:block.prizes.problem.twice');
  }
  const taken = new Set(fixed.values());
  const slots = PRIZE_PLACES.map(({ slot }) => slot).filter((slot) => !fixed.has(slot));
  const groups = prizeGroupsOf(slots, PRIZE_ITEMS.filter((item) => !taken.has(item)), true);
  return setting.common.alike === true && groups.length === 1 ? msg('randomizer-world:block.prizes.problem.alike') : null;
};

export { prizeProblem };
