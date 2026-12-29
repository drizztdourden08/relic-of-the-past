/* @layer renderer-components @kind component */
import { useNetworkStatus, useOnlineConnection } from '@drizztdourden08/brock-randomizer/renderer';
import { useProfilesStore, useT } from '@drizztdourden08/brock-react';
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import { Card, Stack } from '@drizztdourden08/tessera/primitives';
import { RaceStandings } from '@app/compounds/RaceStandings';
import { isRoomRace } from '@app/game/race-room';
import { startRace } from '@app/game/run';
import { useRaceRoomStore } from '@app/stores/race-room-store';
import { useRaceStore } from '@app/stores/race-store';
import { RoomAddress } from './sub-components/RoomAddress';
import { RoomFiles } from './sub-components/RoomFiles';
import { RoomRulesNote } from './sub-components/RoomRulesNote';
import { RoomStart } from './sub-components/RoomStart';

const RaceRoom = () => {
  const t = useT();
  const profile = useProfilesStore((s) => s.active);
  const { connection } = useOnlineConnection();
  const status = useNetworkStatus();
  const { rules, places } = useRaceRoomStore();
  const phase = useRaceStore((s) => s.phase);
  if (profile === null || !isRoomRace(profile)) return null;
  const isConnected = status?.connection === 'connected';

  return (
    <Card title={t('race-lobby:room.title')}>
      <Stack gap="md">
        <FactsPanel layout="rows" groups={[[
          { label: t('race-lobby:room.address'), value: connection.serverUrl ?? t('race-lobby:room.no-address') },
          { label: t('race-lobby:room.slot'), value: connection.slotName ?? '' },
          { label: t('race-lobby:room.connection'), value: t(isConnected ? 'race-lobby:room.connected' : 'race-lobby:room.not-connected') },
        ]]} />
        {isConnected && <RoomRulesNote rules={rules} />}
        {places.length > 1 && <RaceStandings label={t('race-lobby:standings.title')} places={places} />}
        {phase === 'ready' && isConnected && <RoomStart onAlone={startRace} />}
        {!isConnected && <RoomAddress />}
        {profile.raceRoom !== undefined && (phase === 'ready' || !isConnected) && <RoomFiles profile={profile} />}
      </Stack>
    </Card>
  );
};

export { RaceRoom };
