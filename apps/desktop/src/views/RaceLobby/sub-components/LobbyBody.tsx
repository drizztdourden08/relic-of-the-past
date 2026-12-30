/* @layer renderer-components @kind component */
import { isHostedRace } from '@rotp/race-lobby';
import type { HostToolsProps } from '../RaceLobby.type';
import { BEFORE_RACE } from '../RaceLobby.constants';
import { HostedRoom } from './HostedRoom';
import { HostTools } from './HostTools';
import { LobbyPlaces } from './LobbyPlaces';
import { LobbyPlayers } from './LobbyPlayers';
import { OwnTools } from './OwnTools';

const LobbyBody = ({ state, session, choices }: HostToolsProps) => {
  const { phase, status, isHost } = state;
  const isWaiting = BEFORE_RACE.includes(phase);
  const isJoined = status === 'joined';
  const People = isWaiting ? LobbyPlayers : LobbyPlaces;
  return (
    <>
      {isHostedRace(state) && <HostedRoom state={state} />}
      <People state={state} session={session} onRemove={(member) => { session.host.removeMember(member); }} />
      {isJoined && <OwnTools state={state} session={session} />}
      {isJoined && isHost && <HostTools state={state} session={session} choices={choices} />}
    </>
  );
};

export { LobbyBody };
