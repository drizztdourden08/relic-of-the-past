/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { raceCode } from '@rotp/run-record';
import { copyRace } from '@app/game/race/copy-race';
import { isRoomRace } from '@app/game/race-room';
import { startRace } from '@app/game/run';
import { useRaceStore } from '@app/stores/race-store';
import { RaceLobby } from '@app/views/RaceLobby';
import { RaceRoom } from '@app/views/RaceRoom';
import { SceneBackdrop } from '@app/views/SceneBackdrop';
import { RaceCountdownCard } from './sub-components/RaceCountdownCard';
import { RaceReadyCard } from './sub-components/RaceReadyCard';
import './RaceStart.css';

const RaceStart = () => {
  const { phase, startsAt, mismatch } = useRaceStore();
  const profile = useProfilesStore((s) => s.active);
  const race = profile?.race;
  const code = useMemo(() => (race === undefined ? '' : raceCode(race)), [race]);
  const inLobby = profile?.raceLobby !== undefined && mismatch.length === 0;
  const inRoom = profile !== null && isRoomRace(profile) && mismatch.length === 0;
  if (profile === null || race === undefined || (phase !== 'ready' && phase !== 'countdown')) return null;

  return (
    <Box className="race-start">
      <SceneBackdrop className="race-start__scene" />
      <Box className="race-start__veil" />
      {phase === 'countdown' && startsAt !== null && <RaceCountdownCard name={race.name} code={code} startsAt={startsAt} />}
      {phase === 'ready' && (inLobby || inRoom
        ? <Box className="race-start__lobby"><RaceLobby /><RaceRoom /></Box>
        : <RaceReadyCard name={race.name} code={code} mismatch={mismatch} madeWith={race.app} pauseStops={race.allow.pause} onReady={startRace} onCopy={() => copyRace(race)} />)}
    </Box>
  );
};

export { RaceStart };
