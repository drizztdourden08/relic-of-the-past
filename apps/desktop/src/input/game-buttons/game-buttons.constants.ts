/* @layer renderer-lib @kind constants */
import type { SlotAssignment, SnesButton } from '@rotp/game-data';
import type { CoreVerb } from '@rotp/input-mapping';

const ROLE_OF_BUTTON: readonly (readonly [SnesButton, SlotAssignment['kind']])[] = [
  ['A', 'action'], ['B', 'sword'], ['X', 'map'],
];

const VERB_OF_BUTTON: readonly (readonly [SnesButton, CoreVerb])[] = [
  ['Up', 'up'], ['Down', 'down'], ['Left', 'left'], ['Right', 'right'], ['Start', 'pause'],
];

export { ROLE_OF_BUTTON, VERB_OF_BUTTON };
