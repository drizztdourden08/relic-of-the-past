/* @layer shared-game @kind logic */
import { MINIGAME_PLACES } from '../../minigames/places';
import { PRICE_SLOTS } from '../../minigames/world-part';
import type { World } from '../../world.type';
import { allOf } from '../combinators';
import { compileRule } from '../rule-eval';
import { all } from '../rule-node-build';
import { seedKey, seededPriceNode } from '../seeded-price';

/** An item of a game needs everything the game can ever ask for, so no price can stop the player. */
const registerMinigamePrices = (world: World): void => {
  for (const { id, locations } of MINIGAME_PLACES) {
    const payable = compileRule(all(...PRICE_SLOTS.map((slot) => seededPriceNode(seedKey.minigamePrice(id, slot)))));
    for (const key of locations) {
      const existing = world.locationRules.get(key);
      if (existing !== undefined && world.locationsByKey.has(key)) world.locationRules.set(key, allOf(existing, payable));
    }
  }
};

export { registerMinigamePrices };
