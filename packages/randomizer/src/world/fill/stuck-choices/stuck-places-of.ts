/* @layer shared-game @kind logic */
import { createAssumedState } from '@drizztdourden08/brock-randomizer/world';
import { createRng } from '../../../rng';
import { prizePlanOf } from '../../dungeon-prizes';
import { fillOptionsFromSnapshot } from '../fill-options-from-snapshot';
import { buildFillWorld } from '../fill-world';
import { placePrizes } from '../place-prizes';
import { PRIZE_DRAWS } from './stuck-choices.constants';
import type { LocationKey } from '../../location-key';
import type { GenerateRequest } from '../fill.type';

/** The places that stay out of reach with everything else in hand, when no order of the prizes left to the seed avoids it. */
const stuckPlacesOf = ({ seed, snapshot, deliverable = {} }: GenerateRequest): readonly LocationKey[] => {
  const plan = prizePlanOf(snapshot.values);
  if (plan.fixed.size === 0) return [];
  const fillWorld = buildFillWorld(fillOptionsFromSnapshot(snapshot, deliverable, {}, seed));
  const { world, pool, accessibility } = fillWorld;
  const held = [...pool.pool, ...[...pool.dungeonItems.values()].flat()];
  const rng = createRng(`${seed}:prize-check`);
  let stuck: readonly LocationKey[] = [];
  for (let draw = 0; draw < (plan.groups.length === 0 ? 1 : PRIZE_DRAWS); draw += 1) {
    placePrizes(fillWorld, plan, rng);
    const { state, collectedLocations } = createAssumedState(world, held);
    if (accessibility === 'minimal' && world.isBeaten(state)) return [];
    stuck = [...world.placedItems.keys()].filter((location) => !collectedLocations.has(location));
    if (stuck.length === 0) return [];
  }
  return stuck;
};

export { stuckPlacesOf };
