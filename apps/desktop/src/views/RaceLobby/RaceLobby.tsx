/* @layer renderer-components @kind component */
import { useProfilesStore, useT } from '@drizztdourden08/brock-react';
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import { Card, Stack } from '@drizztdourden08/tessera/primitives';
import { useRaceLobby } from './behavior/useRaceLobby';
import { HostTools } from './sub-components/HostTools';
import { LobbyNote } from './sub-components/LobbyNote';
import { LobbyPlaces } from './sub-components/LobbyPlaces';
import { LobbyPlayers } from './sub-components/LobbyPlayers';
import { OwnTools } from './sub-components/OwnTools';

const RaceLobby = () => {
  const t = useT();
  const profile = useProfilesStore((s) => s.active);
  const { state, session, isPlaying, isFull, again } = useRaceLobby(profile);
  const raceLobby = profile?.raceLobby;
  if (raceLobby === undefined) return null;
  const isWaiting = state?.phase === 'open' || state?.phase === 'countdown';

  return (
    <Card title={t('race-lobby:lobby.title')}>
      <Stack gap="md">
        <FactsPanel layout="rows" groups={[[
          { label: t('race-lobby:lobby.code'), value: raceLobby.code, mono: true, copyable: true },
          { label: t('race-lobby:server.label'), value: raceLobby.server },
        ]]} />
        <LobbyNote state={state} isPlaying={isPlaying} isFull={isFull} onAgain={again} />
        {state !== null && session !== null && state.members.length > 0 && (
          <>
            {isWaiting
              ? <LobbyPlayers state={state} session={session} onRemove={(member) => { session.host.removeMember(member); }} />
              : <LobbyPlaces state={state} session={session} onRemove={(member) => { session.host.removeMember(member); }} />}
            {state.status === 'joined' && <OwnTools state={state} session={session} />}
            {state.status === 'joined' && state.isHost && <HostTools state={state} session={session} choices={raceLobby.choices} />}
          </>
        )}
      </Stack>
    </Card>
  );
};

export { RaceLobby };
