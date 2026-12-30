/* @layer shared-game @kind logic */
import type { CheckId } from '@rotp/game-data';
import { GOAL_EVENT } from '../events/story-events.constants';
import { GOAL_REACHED } from './goal-events.constants';
import type { SeedGoal } from './goal.type';

const goalEventOf = (goal: SeedGoal | undefined): CheckId => (goal === undefined ? GOAL_EVENT : GOAL_REACHED);

export { goalEventOf };
