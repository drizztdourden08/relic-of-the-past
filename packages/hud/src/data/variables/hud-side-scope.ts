/* @layer shared-hud @kind logic */
import { SLOT_VARIABLE_LIMIT } from './slot-variables-table.constants';

const hudSideScope = (sides: readonly number[]): Record<string, number> => Object.fromEntries(
  Array.from({ length: SLOT_VARIABLE_LIMIT }, (_, at) => [`slot_${at + 1}_side`, sides.includes(at + 1) ? 1 : 0]),
);

export { hudSideScope };
