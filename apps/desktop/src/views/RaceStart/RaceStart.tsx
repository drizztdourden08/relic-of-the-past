/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { raceCode } from '@rotp/run-record';
import { useRaceStore } from '@app/stores/race-store';
import { SceneBackdrop } from '@app/views/SceneBackdrop';
import { racesWithOthers } from './behavior/races-with-others';
import { RaceCountdownCard } from './sub-components/RaceCountdownCard';
import { RaceWaiting } from './sub-components/RaceWaiting';
import './RaceStart.css';

const RaceStart = () => {
  const { phase, startsAt, mismatch } = useRaceStore();
  const profile = useProfilesStore((s) => s.active);
  const race = profile?.race;
  const code = useMemo(() => (race === undefined ? '' : raceCode(race)), [race]);
  if (race === undefined || (phase !== 'ready' && phase !== 'countdown')) return null;

  return (
    <Box className="race-start">
      <SceneBackdrop className="race-start__scene" />
      <Box className="race-start__veil" />
      {phase === 'countdown' && startsAt !== null && <RaceCountdownCard name={race.name} code={code} startsAt={startsAt} />}
      {phase === 'ready' && <RaceWaiting race={race} code={code} mismatch={mismatch} withOthers={racesWithOthers(profile)} />}
    </Box>
  );
};

export { RaceStart };
