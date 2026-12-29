/* @layer bridge-wasm @kind logic */
import { applyRunEvent, isLocked, recoverRun } from '@rotp/run-record';
import type { RunRecord } from '@rotp/run-record';
import { runData } from '../../storage/run-data';
import { useRunStore } from '../../stores/run-store';

const raceRunOfProfile = async (profileId: string, at: number): Promise<RunRecord | null> => {
  const known = useRunStore.getState().index.runs.find(({ race }) => race !== undefined);
  const stored = known === undefined ? null : await runData.load(profileId, known.id);
  if (stored === null || isLocked(stored)) return stored;
  const startedAt = stored.sittings[0]?.from ?? at;
  return applyRunEvent(recoverRun(stored), { kind: 'resumed', at: Math.max(at, startedAt) });
};

export { raceRunOfProfile };
