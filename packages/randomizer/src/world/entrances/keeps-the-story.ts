/* @layer shared-game @kind logic */
import { DARK_DOORS, PLACES_WITHOUT_A_PRIZE } from './entrance-story.constants';
import type { SeedEntrances } from './entrances.type';

const keepsTheStory = (entrances: SeedEntrances): boolean => entrances.every(({ door, leadsTo }) =>
  (door !== 'tower' || PLACES_WITHOUT_A_PRIZE.has(leadsTo)) && (leadsTo !== 'sanctuary' || !DARK_DOORS.has(door)));

export { keepsTheStory };
