/* @layer shared-game @kind logic */
import { STARTING_HEARTS } from '../difficulty/difficulty';
import { ORIGINAL_PERCENT } from './enemy-groups.constants';
import { USUAL_HIT } from './hearts-asked.constants';
import type { EnemyGroupId, EnemyNumbers, HeartsAsked } from './enemy-numbers.type';

const heartsAskedOf = (harm: EnemyNumbers['harm'], most: number | undefined, room: number): HeartsAsked => {
  const askedBy = (id: EnemyGroupId): number => {
    const { hearts, survived } = USUAL_HIT[id];
    if (harm[id] <= ORIGINAL_PERCENT) return STARTING_HEARTS;
    const hit = Math.min(hearts * harm[id] / ORIGINAL_PERCENT, most ?? Infinity);
    return Math.min(room, Math.max(STARTING_HEARTS, Math.floor(survived * hit) + 1));
  };
  const light = Math.max(askedBy('small'), askedBy('soldiers'));
  return { light, dark: Math.max(light, askedBy('large')), bosses: askedBy('bosses') };
};

export { heartsAskedOf };
