/* @layer bridge-wasm @kind logic */
import { ROWS_PER_PAGE } from './tellers.constants';
import type { TellerEntry, TellerVisit } from './tellers.type';

const entryAt = ({ entries, page }: TellerVisit, row: number): TellerEntry | undefined =>
  (row < ROWS_PER_PAGE ? entries[page * ROWS_PER_PAGE + row] : undefined);

export { entryAt };
