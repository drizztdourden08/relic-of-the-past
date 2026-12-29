/* @layer renderer-components @kind component */
import type { HostToolsProps } from '../RaceLobby.type';
import { HostTools } from './HostTools';
import { LobbyPlaces } from './LobbyPlaces';
import { LobbyPlayers } from './LobbyPlayers';
import { OwnTools } from './OwnTools';

const LobbyBody = ({ state, session, choices }: HostToolsProps) => {
  const { phase, status, isHost } = state;
  const isWaiting = phase === 'open' || phase === 'countdown';
  const isJoined = status === 'joined';
  const People = isWaiting ? LobbyPlayers : LobbyPlaces;
  return (
    <>
      <People state={state} session={session} onRemove={(member) => { session.host.removeMember(member); }} />
      {isJoined && <OwnTools state={state} session={session} />}
      {isJoined && isHost && <HostTools state={state} session={session} choices={choices} />}
    </>
  );
};

export { LobbyBody };
