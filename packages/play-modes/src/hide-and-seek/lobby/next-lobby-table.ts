/* @layer package @kind logic */
import { readEvent } from '../wire/read-event';
import { readNames } from '../wire/read-names';
import { readTable } from '../wire/read-table';
import { isFields } from '../wire/guards';
import { ROW } from './lobby-row.constants';
import type { LobbyRow, LobbyTable } from './lobby-row.type';

const nextLobbyTable = (now: LobbyTable | null, { kind, body, at }: LobbyRow): LobbyTable | null => {
  if (kind === ROW.open) {
    const table = isFields(body) ? readTable({ ...body, events: [], ready: [] }) : null;
    return table === null ? now : { table, openedAt: at };
  }
  if (now === null) return null;
  const { table } = now;
  const event = kind === ROW.event ? readEvent(body) : null;
  if (event !== null) return { ...now, table: { ...table, events: [...table.events, event] } };
  const ready = kind === ROW.ready ? readNames(body) : null;
  return ready === null ? now : { ...now, table: { ...table, ready } };
};

export { nextLobbyTable };
