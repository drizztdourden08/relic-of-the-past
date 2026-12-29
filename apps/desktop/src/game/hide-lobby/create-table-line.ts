/* @layer bridge-wasm @kind logic */
import { nextLobbyTable, rowsOfChange } from '@rotp/play-modes';
import type { HideTable, LobbyTable, NewRow } from '@rotp/play-modes';
import type { LobbySession } from '../play-lobby';
import { serverNow } from './server-now';

const createTableLine = (session: LobbySession) => {
  let told: LobbyTable | null = null;
  let taken = 0;
  let own: LobbyTable | null = null;
  let waiting: NewRow[] = [];
  let wasReady = false;

  const listen = (): void => {
    for (const row of session.state.table?.events ?? []) {
      if (row.number <= taken) continue;
      taken = row.number;
      told = nextLobbyTable(told, row);
    }
    if (own !== null && told?.table.id === own.table.id) own = { ...own, openedAt: told.openedAt };
  };

  const send = (): void => {
    const isReady = session.state.status === 'joined' && session.state.table?.ready === true;
    if (isReady && !wasReady && own !== null) waiting = rowsOfChange(told?.table ?? null, own.table);
    wasReady = isReady;
    while (isReady && waiting[0] !== undefined && session.table.append(waiting[0].kind, waiting[0].body as never)) waiting.shift();
  };

  const read = (): LobbyTable | null => (session.state.isHost ? own ?? told : told);

  return {
    read,
    write: (table: HideTable): void => {
      const before = read();
      waiting.push(...rowsOfChange(before?.table ?? null, table));
      own = { table, openedAt: before?.table.id === table.id ? before.openedAt : serverNow(session) };
    },
    tick: (): void => {
      listen();
      send();
    },
  };
};

export { createTableLine };
