/* @layer renderer-components @kind component */
import { useProfilesStore, useT } from '@drizztdourden08/brock-react';
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import { Card, Stack } from '@drizztdourden08/tessera/primitives';
import { useRaceLobby } from './behavior/useRaceLobby';
import { LobbyBody } from './sub-components/LobbyBody';
import { LobbyNote } from './sub-components/LobbyNote';

const RaceLobby = () => {
  const t = useT();
  const profile = useProfilesStore((s) => s.active);
  const { state, session, isPlaying, isFull, again } = useRaceLobby(profile);
  const raceLobby = profile?.raceLobby;
  if (raceLobby === undefined) return null;

  return (
    <Card title={t('race-lobby:lobby.title')}>
      <Stack gap="md">
        <FactsPanel layout="rows" groups={[[
          ...(raceLobby.code === '' ? [] : [{ label: t('race-lobby:lobby.code'), value: raceLobby.code, mono: true, copyable: true }]),
          { label: t('race-lobby:server.label'), value: raceLobby.server },
        ]]} />
        <LobbyNote state={state} isPlaying={isPlaying} isFull={isFull} onAgain={again} />
        {state !== null && session !== null && state.members.length > 0 && <LobbyBody state={state} session={session} choices={raceLobby.choices} />}
      </Stack>
    </Card>
  );
};

export { RaceLobby };
