/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { raceCode } from '@rotp/run-record';
import { copyRace } from '@app/game/race/copy-race';
import { startRace } from '@app/game/run';
import { useRaceStore } from '@app/stores/race-store';
import { SceneBackdrop } from '@app/views/SceneBackdrop';
import { RaceCountdownCard } from './sub-components/RaceCountdownCard';
import { RaceReadyCard } from './sub-components/RaceReadyCard';
import './RaceStart.css';

const RaceStart = () => {
  const { phase, startsAt, mismatch } = useRaceStore();
  const profile = useProfilesStore((s) => s.active);
  const race = profile?.race;
  const code = useMemo(() => (race === undefined ? '' : raceCode(race)), [race]);
  if (profile === null || race === undefined || (phase !== 'ready' && phase !== 'countdown')) return null;

  return (
    <Box className="race-start">
      <SceneBackdrop className="race-start__scene" />
      <Box className="race-start__veil" />
      {phase === 'countdown' && startsAt !== null
        ? <RaceCountdownCard name={race.name} code={code} startsAt={startsAt} />
        : <RaceReadyCard name={race.name} code={code} mismatch={mismatch} madeWith={race.app} pauseStops={race.allow.pause} onReady={startRace} onCopy={() => copyRace(race)} />}
    </Box>
  );
};

export { RaceStart };
