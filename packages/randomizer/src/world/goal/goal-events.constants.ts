/* @layer shared-game @kind constants */
import type { CheckId, RegionId } from '@rotp/game-data';
import type { GoalBoss } from './goal.type';

const GOAL_REACHED: CheckId = 'check-352';

const SAGE_REGION: RegionId = 'region-088';

const PEDESTAL: CheckId = 'check-072';

const PRIZE_BOSSES: readonly GoalBoss[] = [
  { event: 'check-363', prize: 'check-122', region: 'region-168', world: 'light' },
  { event: 'check-373', prize: 'check-131', region: 'region-167', world: 'light' },
  { event: 'check-383', prize: 'check-141', region: 'region-179', world: 'light' },
  { event: 'check-403', prize: 'check-156', region: 'region-227', world: 'dark' },
  { event: 'check-413', prize: 'check-167', region: 'region-185', world: 'dark' },
  { event: 'check-423', prize: 'check-192', region: 'region-196', world: 'dark' },
  { event: 'check-433', prize: 'check-181', region: 'region-188', world: 'dark' },
  { event: 'check-443', prize: 'check-203', region: 'region-202', world: 'dark' },
  { event: 'check-453', prize: 'check-216', region: 'region-207', world: 'dark' },
  { event: 'check-463', prize: 'check-232', region: 'region-219', world: 'dark' },
];

const LIGHT_BOSS_EVENTS: readonly CheckId[] = [
  ...PRIZE_BOSSES.filter(({ world }) => world === 'light').map(({ event }) => event), 'check-329',
];

const DARK_BOSS_EVENTS: readonly CheckId[] = [
  ...PRIZE_BOSSES.filter(({ world }) => world === 'dark').map(({ event }) => event), 'check-349',
];

const GOAL_EVENT_IDS: readonly CheckId[] = [GOAL_REACHED, ...PRIZE_BOSSES.map(({ event }) => event)];

export { DARK_BOSS_EVENTS, GOAL_EVENT_IDS, GOAL_REACHED, LIGHT_BOSS_EVENTS, PEDESTAL, PRIZE_BOSSES, SAGE_REGION };
