/* @layer shared-game @kind logic */
import { gatesAskEvents } from '../../gate-events';
import { GATE_EVENTS } from '../../gate-events/gate-events.constants';
import { canCollect } from '../combinators';
import type { World } from '../../world.type';
import type { RuleEntry } from '../rule-entry.type';

const gateEventRulesOf = ({ options }: World): readonly RuleEntry[] => (gatesAskEvents(options.storyGates)
  ? GATE_EVENTS.map(({ event, place }): RuleEntry => ({ kind: 'event', target: event, mode: 'set', rule: canCollect(place) }))
  : []);

export { gateEventRulesOf };
