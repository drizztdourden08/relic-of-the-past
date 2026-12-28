/* @layer bridge-wasm @kind logic */
import type { CheckId } from '@rotp/game-data';
import { PRIZE_LOCATIONS } from '../../world/scope-tables';
import { capabilityVanillaItemOf } from '../capability-vanilla-item';
import type { ItemKey } from '../../world/item-ids';
import type { LocationKey } from '../../world/location-key';
import { isPossessionByte } from '../check-detection';
import type { CheckDetection } from '../check-detection';
import type { ScopeFlags } from '../scope-lock';
import type { PlanEntry, PlanError } from '../physical-plan.type';
import { recordedVanillaRow } from './recorded-vanilla-row';

const provesPossession = (detection: CheckDetection): boolean =>
  detection.mode === 'progress' && isPossessionByte(detection.bufferIndex);

const lockedVanillaRow = (
  location: LocationKey, item: ItemKey, flags: ScopeFlags,
  detected: { checkId: CheckId | undefined; detection: CheckDetection | null },
): PlanEntry | PlanError => {
  const { checkId, detection } = detected;
  const requiredVanilla = capabilityVanillaItemOf(location, flags);
  const placementPredatesLock = requiredVanilla !== undefined && item !== requiredVanilla;
  if (placementPredatesLock) {
    const reason = PRIZE_LOCATIONS.has(location)
      ? `this seed placed dungeon prizes, which are no longer shuffled. Recreate the profile (expected "${requiredVanilla}")`
      : 'no certified physical path but a shuffled item is placed here (stale placement, recreate the profile)';
    return { location, item, reason };
  }
  return recordedVanillaRow(location, item, checkId) ?? {
    location, item, planClass: 'vanilla-locked',
    ...(checkId !== undefined ? { checkId } : {}),
    ...(detection !== null && !provesPossession(detection) ? { detection } : {}),
  };
};

export { lockedVanillaRow };
