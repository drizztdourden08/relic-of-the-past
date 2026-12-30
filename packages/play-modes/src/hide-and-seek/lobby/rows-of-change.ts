/* @layer package @kind logic */
import type { HideTable } from '../table/hide-table.type';
import { ROW } from './lobby-row.constants';
import type { UnsentRow } from './lobby-row.type';

const rowsOfChange = (before: HideTable | null, { id, host, setup, events, ready }: HideTable): UnsentRow[] => {
  const known = before?.id === id ? before : null;
  const opened: UnsentRow[] = known === null ? [{ kind: ROW.open, body: { id, host, setup } }] : [];
  const told = events.slice(known?.events.length ?? 0).map((body): UnsentRow => ({ kind: ROW.event, body }));
  const isReadyNew = JSON.stringify(known?.ready ?? []) !== JSON.stringify(ready);
  return [...opened, ...told, ...(isReadyNew ? [{ kind: ROW.ready, body: ready }] : [])];
};

export { rowsOfChange };
