/* @layer shared-game @kind logic */
import { isTough } from '../../enemy-numbers';
import { uncleWeaponUsableAtStart } from '../uncle-usability';
import { UNCLE_LOCATION } from '../standard-escape';
import { isArmedAtStart, strikesToughFoes, takeUncleWeapon, uncleWeaponCandidates } from '../uncle-weapon';
import type { ItemKey } from '../../item-ids';
import type { WeaponFilter } from '../pool.type';
import type { UncleInput } from './build-item-pool.type';

const takeUncleForPool = (pool: ItemKey[], input: UncleInput): ItemKey | undefined => {
  const { pickWeapon, lockedScope, capacity, retro, startGear, enemyNumbers } = input;
  if (pickWeapon === undefined || lockedScope.has(UNCLE_LOCATION)) return undefined;
  const areShotsBought = retro?.enabled === true;
  const isUsable = uncleWeaponUsableAtStart(capacity, areShotsBought);
  const isArmed = isArmedAtStart(startGear, capacity, areShotsBought);
  if (isArmed && uncleWeaponCandidates(pool, isUsable).length === 0) return undefined;
  const strikes: WeaponFilter = (item) => isUsable(item) && strikesToughFoes(item);
  const mustStrike = isTough(enemyNumbers) && uncleWeaponCandidates(pool, strikes).length > 0;
  return takeUncleWeapon(pool, pickWeapon, mustStrike ? strikes : isUsable);
};

export { takeUncleForPool };
