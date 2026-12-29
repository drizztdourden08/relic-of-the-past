/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useState } from 'react';
import type { RunRecord } from '@rotp/run-record';
import { forfeitRace, storedRaceRun } from '@app/game/run';
import { useRunStore } from '@app/stores/run-store';
import { RACE_CLOCK_TICK_MS } from '../RaceMenuPage.constants';
import { raceClockOf } from './race-clock-of';

const useRaceRun = (profileId: string | null) => {
  const live = useRunStore((s) => (s.profileId === profileId && s.run?.setup.race !== undefined ? s.run : null));
  const [stored, setStored] = useState<RunRecord | null>(null);
  const [now, setNow] = useState(() => Date.now());

  const reload = useCallback(async () => {
    setStored(profileId === null ? null : await storedRaceRun.load(profileId));
  }, [profileId]);

  useEffect(() => { void reload(); }, [reload, live === null]);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), RACE_CLOCK_TICK_MS);
    return () => clearInterval(timer);
  }, []);

  const forfeit = useCallback(() => {
    if (profileId !== null) void forfeitRace(profileId).then(reload);
  }, [profileId, reload]);

  const run = live ?? stored;
  return { run, forfeit, ...raceClockOf(run, now) };
};

export { useRaceRun };
