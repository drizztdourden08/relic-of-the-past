/* @layer bridge-wasm @kind logic */
import { answerAsk, gameOfTable } from '@rotp/play-modes';
import type { TableKeeper } from '../hide-and-seek/keeper.type';
import type { LobbySession } from '../play-lobby';
import { createLobbyRounds } from './create-lobby-rounds';
import { createTableLine } from './create-table-line';
import type { LobbyPeople } from './hide-lobby.type';
import { noteFinds } from './note-finds';
import { notePresence } from './note-presence';
import { serverNow } from './server-now';

const createLobbyTables = (session: LobbySession, me: string, people: LobbyPeople): TableKeeper => {
  const line = createTableLine(session);
  const rounds = createLobbyRounds(session, people);

  const isHost = (): boolean => session.state.isHost;
  const openedAt = (): number => line.read()?.openedAt ?? 0;
  const now = (): number => Math.max(0, Math.round(serverNow(session) - openedAt()));

  const keep = (): void => {
    const table = line.read()?.table;
    if (table === undefined || !isHost()) return;
    const { round } = gameOfTable(table, now());
    const finds = rounds.finds(table.id, round.number).map(({ seeker, at }) => ({ seeker, at: at - openedAt() }));
    const next = noteFinds(notePresence(table, now(), (name) => name === me || people.isHere(name)), now(), finds);
    if (next !== table) line.write(next);
    rounds.keep(next.id, gameOfTable(next, now()));
  };

  return {
    now,
    table: () => {
      const table = line.read()?.table ?? null;
      const { status, members } = session.state;
      const isHostGone = table !== null && status === 'joined' && table.host !== me && members.length > 0 && people.idOf(table.host) === undefined;
      return isHostGone ? null : table;
    },
    isHost,
    open: (rules) => line.write({ id: crypto.randomUUID(), host: me, setup: { rules, players: [me], seed: crypto.randomUUID() }, events: [], ready: [] }),
    answer: ({ from, want, player }) => {
      const table = line.read()?.table;
      if (table === undefined || !isHost()) return;
      const next = answerAsk(table, { from, want, at: now(), ...(player === undefined ? {} : { player }) });
      if (next !== table) line.write(next);
    },
    hear: () => undefined,
    away: () => undefined,
    tick: () => {
      keep();
      line.tick();
    },
  };
};

export { createLobbyTables };
