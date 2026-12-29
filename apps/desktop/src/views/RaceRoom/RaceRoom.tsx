/* @layer renderer-components @kind component */
import { useProfilesStore, useT } from '@drizztdourden08/brock-react';
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import { Card, Stack } from '@drizztdourden08/tessera/primitives';
import { isRoomRace } from '@app/game/race-room';
import { useRaceRoom } from './behavior/useRaceRoom';
import { RoomAddress } from './sub-components/RoomAddress';
import { RoomFiles } from './sub-components/RoomFiles';
import { RoomPeople } from './sub-components/RoomPeople';

const RaceRoom = () => {
  const t = useT();
  const profile = useProfilesStore((s) => s.active);
  const { serverUrl, slotName, rules, places, isReady, isConnected } = useRaceRoom();
  if (profile === null || !isRoomRace(profile)) return null;

  return (
    <Card title={t('race-lobby:room.title')}>
      <Stack gap="md">
        <FactsPanel layout="rows" groups={[[
          { label: t('race-lobby:room.address'), value: serverUrl ?? t('race-lobby:room.no-address') },
          { label: t('race-lobby:room.slot'), value: slotName },
          { label: t('race-lobby:room.connection'), value: t(isConnected ? 'race-lobby:room.connected' : 'race-lobby:room.not-connected') },
        ]]} />
        {isConnected ? <RoomPeople rules={rules} places={places} isReady={isReady} /> : <RoomAddress />}
        {(isReady || !isConnected) && <RoomFiles profile={profile} />}
      </Stack>
    </Card>
  );
};

export { RaceRoom };
