/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { copyRace } from '@app/game/race/copy-race';
import { startRace } from '@app/game/run';
import { RaceLobby } from '@app/views/RaceLobby';
import { RaceRoom } from '@app/views/RaceRoom';
import type { RaceWaitingProps } from '../RaceStart.type';
import { RaceReadyCard } from './RaceReadyCard';

const RaceWaiting = ({ race, code, mismatch, withOthers }: RaceWaitingProps) => {
  if (withOthers && mismatch.length === 0) return <Box className="race-start__lobby"><RaceLobby /><RaceRoom /></Box>;
  return (
    <RaceReadyCard
      name={race.name}
      code={code}
      mismatch={mismatch}
      madeWith={race.app}
      pauseStops={race.allow.pause}
      onReady={startRace}
      onCopy={() => copyRace(race)}
    />
  );
};

export { RaceWaiting };
