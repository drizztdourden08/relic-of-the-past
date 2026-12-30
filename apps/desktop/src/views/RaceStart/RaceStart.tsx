/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { raceCode } from '@rotp/run-record';
import { useRaceStore } from '@app/stores/race-store';
import { GameCover } from '@app/views/GameCover';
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
    <GameCover hasScene>
      {phase === 'countdown' && startsAt !== null && <RaceCountdownCard name={race.name} code={code} startsAt={startsAt} />}
      {phase === 'ready' && <RaceWaiting race={race} code={code} mismatch={mismatch} withOthers={racesWithOthers(profile)} />}
    </GameCover>
  );
};

export { RaceStart };
