/* @layer shared-game @kind constants */
import type { CheckId } from '@rotp/game-data';
import { START_REGION } from '../start-of-game/start-spots.constants';
import type { GateEvent } from './gate-events.type';

const PEDESTAL_CLAIMED: CheckId = 'check-312';

const EASTERN_CLEARED: CheckId = 'check-365';

const LIGHT_WORLD_CLEARS: readonly GateEvent[] = [
  { event: EASTERN_CLEARED, place: 'check-122', region: 'region-168' },
  { event: 'check-375', place: 'check-131', region: 'region-167' },
  { event: 'check-385', place: 'check-141', region: 'region-179' },
];

const ICE_CLEARED: CheckId = 'check-445';

const MIRE_CLEARED: CheckId = 'check-455';

const DARK_WORLD_CLEARS: readonly GateEvent[] = [
  { event: 'check-405', place: 'check-156', region: 'region-227' },
  { event: 'check-415', place: 'check-167', region: 'region-185' },
  { event: 'check-425', place: 'check-192', region: 'region-196' },
  { event: 'check-435', place: 'check-181', region: 'region-188' },
  { event: ICE_CLEARED, place: 'check-203', region: 'region-202' },
  { event: MIRE_CLEARED, place: 'check-216', region: 'region-207' },
  { event: 'check-465', place: 'check-232', region: 'region-219' },
];

const GATE_EVENTS: readonly GateEvent[] = [
  { event: PEDESTAL_CLAIMED, place: 'check-072', region: START_REGION }, ...LIGHT_WORLD_CLEARS, ...DARK_WORLD_CLEARS,
];

const eventsOf = (list: readonly GateEvent[]): readonly CheckId[] => list.map(({ event }) => event);

const LIGHT_WORLD_CLEARED = eventsOf(LIGHT_WORLD_CLEARS);

const DARK_WORLD_CLEARED = eventsOf(DARK_WORLD_CLEARS);

const GATE_EVENT_IDS = eventsOf(GATE_EVENTS);

export {
  DARK_WORLD_CLEARED, EASTERN_CLEARED, GATE_EVENTS, GATE_EVENT_IDS, ICE_CLEARED, LIGHT_WORLD_CLEARED, MIRE_CLEARED, PEDESTAL_CLAIMED,
};
