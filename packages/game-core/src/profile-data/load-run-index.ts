/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { RunIndex } from '@rotp/run-record';
import { readJson } from '@drizztdourden08/brock-core';
import { EMPTY_RUN_INDEX } from '@rotp/run-record';
import { profileDataPath } from './profile-data-path';

const loadRunIndex = async (files: FileStore, p: string): Promise<RunIndex> => {
  const kept = await readJson<Partial<RunIndex> | null>(files, profileDataPath(p, 'runs'), null);
  return { slots: kept?.slots ?? EMPTY_RUN_INDEX.slots, runs: kept?.runs ?? EMPTY_RUN_INDEX.runs };
};

export { loadRunIndex };
