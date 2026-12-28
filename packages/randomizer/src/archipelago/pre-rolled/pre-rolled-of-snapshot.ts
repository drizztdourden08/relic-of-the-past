/* @layer shared-game @kind logic */
import { hintPlanOfSeed } from '../../world/telepathic-hints';
import { apItemUniverse } from '../ap-item-universe';
import { preRolledOfFillWorld } from './pre-rolled-of-fill-world';
import { profileFillWorld } from './profile-fill-world';
import type { DeliverableSets } from '../../world/fill/fill-options-from-snapshot';
import type { RandomizerOptionsSnapshot } from '../../world/options.type';
import type { PreRolled } from './pre-rolled.type';

const preRolledOfSnapshot = (
  seed: string, snapshot: RandomizerOptionsSnapshot, deliverable: DeliverableSets = {},
): PreRolled => {
  const fillWorld = profileFillWorld(seed, snapshot, deliverable);
  const hints = hintPlanOfSeed({ seed, snapshot, fillWorld, itemUniverse: apItemUniverse() });
  const preRolled = preRolledOfFillWorld(fillWorld, snapshot);
  return hints === undefined ? preRolled : { ...preRolled, hints };
};

export { preRolledOfSnapshot };
