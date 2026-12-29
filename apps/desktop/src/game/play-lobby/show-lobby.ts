/* @layer renderer-lib @kind logic */
import type { PlaySession } from '@drizztdourden08/brock-randomizer/archipelago';
import { PLAY_LOBBY_AT_REST, usePlayLobbyStore } from '@app/stores/play-lobby-store';
import type { PlayLobbyStore } from '@app/stores/play-lobby-store';
import { failureText } from './failure-text';

const showLobby = {
  only: (part: Partial<PlayLobbyStore>): void => usePlayLobbyStore.setState({ ...PLAY_LOBBY_AT_REST, ...part }),
  session: ({ state: { status, members, isHost, failure } }: PlaySession): void => usePlayLobbyStore.setState({
    status: status === 'ended' ? 'off' : status,
    isHost,
    players: members.map(({ displayName }) => displayName),
    failure: failure === null ? null : failureText(failure),
  }),
};

export { showLobby };
