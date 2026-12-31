/* @layer shared-game @kind logic */
import type { CheckId } from '@rotp/game-data';
import type { CollectionState } from '../collection-state.type';
import { canReachEvent } from './event-sweep';
import { UNJUDGED_STEPS } from './steps-in-reach.constants';
import { GOAL_EVENT } from './story-events.constants';

const stepsInReach = (state: CollectionState): CheckId[] => [
  ...[...state.world.eventsByKey.keys()].filter((step) => step !== GOAL_EVENT && canReachEvent(state, step)),
  ...[...UNJUDGED_STEPS].filter(([, needs]) => needs(state)).map(([step]) => step),
].filter((step) => !state.has(step));

export { stepsInReach };
