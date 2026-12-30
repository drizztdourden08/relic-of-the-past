/* @layer shared-game @kind logic */
import type { ItemId } from '@rotp/game-data';
import { settingOfPlace } from '../setting-pattern';
import { PRIZE_BY_CHOICE } from './prize-choices.constants';
import { PRIZE_PLACES } from './prize-places.constants';
import type { LocationKey } from '../location-key';
import type { BlockSetting } from '../setting-pattern';
import type { PrizePlace } from './dungeon-prizes.type';

const askedOf = (setting: BlockSetting, { id }: PrizePlace): ItemId | undefined => {
  const { way, which } = settingOfPlace(setting, id);
  return way === 'chosen' && typeof which === 'string' ? PRIZE_BY_CHOICE[which] : undefined;
};

const fixedPrizesOf = (setting: BlockSetting): ReadonlyMap<LocationKey, ItemId> => {
  const kept = PRIZE_PLACES.filter(({ id }) => settingOfPlace(setting, id).way === 'original');
  const fixed = new Map<LocationKey, ItemId>(kept.map(({ slot, original }) => [slot, original]));
  for (const place of PRIZE_PLACES) {
    const asked = askedOf(setting, place);
    if (asked !== undefined && ![...fixed.values()].includes(asked)) fixed.set(place.slot, asked);
  }
  return fixed;
};

export { fixedPrizesOf };
