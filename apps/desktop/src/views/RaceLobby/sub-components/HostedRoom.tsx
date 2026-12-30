/* @layer renderer-views @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { useNetworkStatus } from '@drizztdourden08/brock-randomizer/renderer';
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import { ProgressBar } from '@drizztdourden08/tessera/primitives';
import type { HostedRoomProps } from '../RaceLobby.type';

const HostedRoom = ({ state: { phase, progress, started } }: HostedRoomProps) => {
  const t = useT();
  const isConnected = useNetworkStatus()?.connection === 'connected';
  if (phase === 'generating') return <ProgressBar label={t('race-lobby:hosted.making')} value={progress?.fraction ?? 0} max={1} indeterminate={!progress?.fraction} />;
  if (started === null) return null;
  return (
    <FactsPanel layout="rows" groups={[[
      { label: t('race-lobby:room.title'), value: started.room.address },
      { label: t('race-lobby:room.slot'), value: started.slots[0]?.name ?? '' },
      { label: t('race-lobby:room.connection'), value: t(isConnected ? 'race-lobby:room.connected' : 'race-lobby:room.not-connected') },
    ]]} />
  );
};

export { HostedRoom };
