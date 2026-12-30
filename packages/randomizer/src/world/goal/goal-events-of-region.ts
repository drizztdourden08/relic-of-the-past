/* @layer shared-game @kind logic */
import type { RegionId } from '@rotp/game-data';
import { START_REGION } from '../start-of-game/start-spots.constants';
import { GOAL_REACHED, PRIZE_BOSSES } from './goal-events.constants';
import type { WorldEvent } from '../region.type';
import type { SeedGoal } from './goal.type';

const goalEventsOfRegion = (goal: SeedGoal | undefined, region: RegionId): WorldEvent[] => {
  if (goal === undefined) return [];
  const bosses = PRIZE_BOSSES.filter((boss) => boss.region === region).map(({ event }) => event);
  return [...bosses, ...(region === START_REGION ? [GOAL_REACHED] : [])].map((key) => ({ key, region }));
};

export { goalEventsOfRegion };
