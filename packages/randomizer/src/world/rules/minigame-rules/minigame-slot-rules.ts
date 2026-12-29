/* @layer shared-game @kind logic */
import { MINIGAME_PLACES } from '../../minigames/places';
import type { MinigamePlaces } from '../../minigames/places';
import type { LocationKey } from '../../location-key';
import type { Rule, World } from '../../world.type';
import { always, helperRule } from '../combinators';
import { compileRule } from '../rule-eval';
import { groveOpensNode } from './grove-opens-node';

const ruleOfPrize = (world: World, prize: LocationKey | undefined): Rule =>
  (prize === undefined ? undefined : world.locationRules.get(prize)) ?? always;

const ruleOfGame = (world: World, { id, locations }: MinigamePlaces): Rule => {
  if (id === 'archery') return helperRule('canShootArrows');
  if (id === 'grove-ball' || id === 'grove-pots') return compileRule(groveOpensNode(id));
  return ruleOfPrize(world, locations[0]);
};

/** Gives each added place the rule of its game, before the bunny rules and the prices join it. */
const registerMinigameSlots = (world: World): void => {
  for (const game of MINIGAME_PLACES) {
    const rule = ruleOfGame(world, game);
    for (const key of game.locations) {
      if (world.locationsByKey.has(key) && !world.locationRules.has(key)) world.locationRules.set(key, rule);
    }
  }
};

export { registerMinigameSlots };
