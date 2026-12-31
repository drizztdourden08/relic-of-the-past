/* @layer renderer-app @kind store */
import { NOTHING_GIVEN } from './give-rooms.constants';
import type { HeldTables } from './give-rooms.type';

const heldTables: HeldTables = { module: null, given: NOTHING_GIVEN, indexes: [], entrances: {} };

export { heldTables };
