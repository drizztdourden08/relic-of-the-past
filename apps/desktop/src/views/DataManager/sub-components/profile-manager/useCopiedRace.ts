/* @layer renderer-components @kind hook */
import { useCallback, useEffect } from 'react';
import type { RaceSetup } from '@rotp/run-record';
import { useRaceCopyStore } from '@app/stores/race-copy-store';

const useCopiedRace = (canCreate: boolean, start: () => void) => {
  const copiedRace: RaceSetup | null = useRaceCopyStore((s) => s.race);
  useEffect(() => {
    if (copiedRace !== null && canCreate) start();
  }, [copiedRace, canCreate, start]);
  const forgetCopied = useCallback(() => useRaceCopyStore.setState({ race: null }), []);
  return { copiedRace, forgetCopied };
};

export { useCopiedRace };
