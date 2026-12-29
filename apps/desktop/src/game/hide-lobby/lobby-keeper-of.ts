/* @layer bridge-wasm @kind logic */
import { createKeeper } from '../hide-and-seek';
import type { HideLink } from '../hide-and-seek/hide-link.type';
import type { MakeKeeper, TableKeeper } from '../hide-and-seek/keeper.type';
import type { LobbySession } from '../play-lobby';
import { createAutoJoin } from './create-auto-join';
import { createLobbyJudge } from './create-lobby-judge';
import { createLobbyTables } from './create-lobby-tables';
import type { LobbyPeople } from './hide-lobby.type';

const lobbyKeeperOf = (session: LobbySession, link: HideLink, me: string, people: LobbyPeople): MakeKeeper => (events) => {
  const judge = createLobbyJudge(session, people.idOf);
  const tables: TableKeeper = createLobbyTables(session, me, people);
  const names = { meet: (): void => undefined, drop: people.nameOf, nameOf: people.nameOf, idOf: people.idOf };
  const keeper = createKeeper({ link, me, events, names, judge, tablesOf: () => tables });
  const autoJoin = createAutoJoin(me, tables, () => keeper.ask('join'));

  return {
    ...keeper,
    ask: (want, player) => {
      if (want === 'hidden') judge.finish();
      if (want === 'leave') autoJoin.leave();
      keeper.ask(want, player);
    },
    tick: () => {
      keeper.tick();
      autoJoin.tick();
    },
  };
};

export { lobbyKeeperOf };
