/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { setRandomizerStreamerMode } from '@drizztdourden08/brock-randomizer/renderer';
import { useProfilesStore } from '@drizztdourden08/brock-react';

const useRaceSecrecy = (): void => {
  const isRace = useProfilesStore((s) => s.active?.race !== undefined);
  useEffect(() => { setRandomizerStreamerMode(isRace); }, [isRace]);
};

export { useRaceSecrecy };
