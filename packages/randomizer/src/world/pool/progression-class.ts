/* @layer shared-game @kind logic */
import { capacityFamilyOfItemName } from '@rotp/game-data';
import { itemKeyName } from '../display-names/item-key-name';
import { familyOfDungeonItem } from '../dungeon-items/dungeon-item-modes';
import { WALLET } from '../capacity/capacity-family';
import { startTierOf } from '../capacity/family-plan';
import { asksHearts } from '../enemy-numbers';
import { MAX_PRICE } from '../rules/priced-entries';
import { walletRungFor } from '../state-helpers-capacity';
import { ITEM } from '../item-ids';
import { HEART_ITEMS, PROGRESSION_ITEMS } from './item-classes.constants';
import type { ItemKey } from '../item-ids';
import type { CapacityProfile } from '../capacity/capacity-profile.type';
import type { EnemyNumbers } from '../enemy-numbers';

const isProgressionUnder = (profile: CapacityProfile, enemyNumbers?: EnemyNumbers) => {
  const walletIsProgression = startTierOf(WALLET, profile.wallet) < walletRungFor(MAX_PRICE);
  const heartsAreProgression = asksHearts(enemyNumbers);
  return (item: ItemKey): boolean => {
    if (item === ITEM.triforcePiece || PROGRESSION_ITEMS.has(item)) return true;
    if (HEART_ITEMS.has(item)) return heartsAreProgression;
    const dungeonFamily = familyOfDungeonItem(item);
    if (dungeonFamily !== undefined) return dungeonFamily === 'smallKey' || dungeonFamily === 'bigKey';
    const family = capacityFamilyOfItemName(itemKeyName(item));
    return family === 'wallet' ? walletIsProgression : family !== undefined;
  };
};

export { isProgressionUnder };
