/* @layer shared-game @kind logic */
import type { ItemId } from '@rotp/game-data';
import { PENDANTS } from './prize-choices.constants';
import { PRIZE_PLACES } from './prize-places.constants';
import type { LocationKey } from '../location-key';
import type { PrizeGroup } from './dungeon-prizes.type';

const PENDANT_SLOTS: ReadonlySet<LocationKey> = new Set(PRIZE_PLACES.filter(({ original }) => PENDANTS.has(original)).map(({ slot }) => slot));

const prizeGroupsOf = (slots: readonly LocationKey[], items: readonly ItemId[], alike: boolean): readonly PrizeGroup[] => {
  const pendants: PrizeGroup = { slots: slots.filter((slot) => PENDANT_SLOTS.has(slot)), items: items.filter((item) => PENDANTS.has(item)) };
  if (!alike || pendants.slots.length !== pendants.items.length) return [{ slots, items }];
  return [pendants, { slots: slots.filter((slot) => !PENDANT_SLOTS.has(slot)), items: items.filter((item) => !PENDANTS.has(item)) }];
};

export { prizeGroupsOf };
