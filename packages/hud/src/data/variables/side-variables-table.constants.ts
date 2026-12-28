/* @layer shared-hud @kind constants */
import { SLOT_VARIABLE_LIMIT } from './slot-variables-table.constants';
import type { HudVariableDef } from './variables.type';

const SIDE_VARIABLES: readonly HudVariableDef[] = Array.from({ length: SLOT_VARIABLE_LIMIT }, (_, at) => (
  { name: `slot_${at + 1}_side`, note: { key: 'hud:variable.slot-side.note' } as const }
));

export { SIDE_VARIABLES };
