/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { BrowsedEntry } from '@drizztdourden08/brock-randomizer/renderer';
import type { LobbyRow } from '@app/compounds/LobbySetup';

const lobbyRowsOf = (entries: readonly BrowsedEntry[], versions: readonly string[], t: I18n['t']): LobbyRow[] =>
  entries.map(({ server, lobby }) => ({
    id: lobby.joinToken,
    name: lobby.name,
    address: server,
    ap: lobby.engine.ap,
    supported: versions.includes(lobby.engine.ap),
    open: lobby.joinable,
    seats: t('data-manager:lobby.seats-free', { free: lobby.seats.free, total: lobby.seats.total }),
  }));

export { lobbyRowsOf };
