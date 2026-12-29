/* @layer bridge-wasm @kind logic */
import { ORIGINAL_QUIRKS_MASTER } from '@rotp/features';
import type { GameSettings, Trick } from '@rotp/features';
import { effectiveFeatureIds } from '../live-settings-gate';
import type { TrickStanding } from './trick-standing.type';

const switchedOn = (trick: Trick, effective: ReadonlySet<string>): boolean => {
  const { requires } = trick;
  if (requires === null || effective.has(requires)) return true;
  return requires !== 'oppositeDirections' && effective.has(ORIGINAL_QUIRKS_MASTER);
};

const trickStanding = (settings: GameSettings) => {
  const effective = effectiveFeatureIds(settings);
  return (trick: Trick): TrickStanding => {
    if (!switchedOn(trick, effective)) {
      return settings.vanillaSafe ? { state: 'removed', decidedBy: 'vanillaSafe' } : { state: 'needs', decidedBy: trick.requires };
    }
    const fix = trick.removedBy.find((id) => effective.has(id));
    return fix === undefined ? { state: 'possible', decidedBy: null } : { state: 'removed', decidedBy: fix };
  };
};

export { trickStanding };
