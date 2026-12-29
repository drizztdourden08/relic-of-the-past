/* @layer package @kind logic */
import type { HideTable } from './hide-table.type';

const noteAway = (table: HideTable, player: string, at: number): HideTable => ({
  ...table, events: [...table.events, { kind: 'lost', at, player }],
});

export { noteAway };
