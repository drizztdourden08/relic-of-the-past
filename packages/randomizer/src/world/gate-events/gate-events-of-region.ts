/* @layer shared-game @kind logic */
import type { RegionId } from '@rotp/game-data';
import { GATE_EVENTS } from './gate-events.constants';
import { gatesAskEvents } from './gates-ask-events';
import type { WorldEvent } from '../region.type';
import type { StoryGateSetting } from '../story-gates/story-gate.type';

const gateEventsOfRegion = (gates: StoryGateSetting | undefined, at: RegionId): WorldEvent[] =>
  (gatesAskEvents(gates) ? GATE_EVENTS.filter(({ region }) => region === at).map(({ event, region }) => ({ key: event, region })) : []);

export { gateEventsOfRegion };
