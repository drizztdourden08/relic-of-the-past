/* @layer renderer-components @kind logic */
import type { ShipRow } from './ship-list.type';

const rowsLeft = (rows: readonly ShipRow[]): number => rows.filter(({ state }) => state !== 'pass').length;

export { rowsLeft };
