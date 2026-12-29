/* @layer shared-game @kind logic */
import { uncleWeaponUsableAtStart } from '../uncle-usability';
import { UNCLE_LOCATION } from '../standard-escape';
import { isArmedAtStart, takeUncleWeapon, uncleWeaponCandidates } from '../uncle-weapon';
import type { ItemKey } from '../../item-ids';
import type { UncleInput } from './build-item-pool.type';

const takeUncleForPool = (pool: ItemKey[], input: UncleInput): ItemKey | undefined => {
  const { pickWeapon, lockedScope, capacity, retro, startGear } = input;
  if (pickWeapon === undefined || lockedScope.has(UNCLE_LOCATION)) return undefined;
  const areShotsBought = retro?.enabled === true;
  const isUsable = uncleWeaponUsableAtStart(capacity, areShotsBought);
  const isArmed = isArmedAtStart(startGear, capacity, areShotsBought);
  if (isArmed && uncleWeaponCandidates(pool, isUsable).length === 0) return undefined;
  return takeUncleWeapon(pool, pickWeapon, isUsable);
};

export { takeUncleForPool };
