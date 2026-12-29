/* @layer shared-game @kind logic */
import { MINIGAME_PLACES } from '../../minigames/places';
import type { LocationKey } from '../../location-key';
import type { Rule, World } from '../../world.type';
import { always, helperRule } from '../combinators';

const ruleOfPrize = (world: World, prize: LocationKey | undefined): Rule =>
  (prize === undefined ? undefined : world.locationRules.get(prize)) ?? always;

/** Gives each added place the rule of its game, before the bunny rules and the prices join it. */
const registerMinigameSlots = (world: World): void => {
  for (const { id, locations } of MINIGAME_PLACES) {
    const rule = id === 'archery' ? helperRule('canShootArrows') : ruleOfPrize(world, locations[0]);
    for (const key of locations) {
      if (world.locationsByKey.has(key) && !world.locationRules.has(key)) world.locationRules.set(key, rule);
    }
  }
};

export { registerMinigameSlots };
