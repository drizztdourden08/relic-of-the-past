/* @layer shared-game @kind logic */
import { uncleWeaponUsableAtStart } from '../uncle-usability';
import { uncleWeaponCandidates } from './uncle-weapon-candidates';
import type { CapacityProfile } from '../../capacity/capacity-profile.type';
import type { StartGear } from '../../start-of-game';

const isArmedAtStart = (startGear: StartGear | undefined, capacity: CapacityProfile, retroShotsBought = false): boolean =>
  startGear !== undefined && uncleWeaponCandidates(startGear.items, uncleWeaponUsableAtStart(capacity, retroShotsBought)).length > 0;

export { isArmedAtStart };
