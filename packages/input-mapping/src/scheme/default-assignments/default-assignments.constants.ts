/* @layer shared-input @kind constants */
import type { SnesButton } from '@rotp/game-data';
import type { DefaultRole } from './default-assignments.type';

const FIXED_ROLES: readonly DefaultRole[] = [
  { button: 'B', assignment: { kind: 'sword' } },
  { button: 'A', assignment: { kind: 'action' } },
];

const ITEM_BUTTON: SnesButton = 'Y';

export { FIXED_ROLES, ITEM_BUTTON };
